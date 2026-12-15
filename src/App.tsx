import { useCallback, useEffect, useMemo, useState } from "react";
import { MeetingDrawer } from "./components/MeetingDrawer";
import { MeetingList } from "./components/MeetingList";
import { RateChart, type PlotPoint } from "./components/RateChart";
import { decisionLabel, formatBp, formatLevel, formatNumber, kindLabel } from "./lib/format";
import { loadJson } from "./lib/load";
import { addYears } from "./lib/time";
import { buildSearch, parseView } from "./lib/urlState";
import type {
  Bundle,
  EventMode,
  IndicatorSeries,
  Meeting,
  MeetingDocument,
  PolicyEvent,
  ViewState,
} from "./types";

const DEFAULT_LAYERS = ["effr", "target", "band", "recession"];
const DEFAULT_METRICS = ["pce_core_yoy", "unrate", "payems_diff"];

export function App() {
  const [bundle, setBundle] = useState<Bundle | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState<ViewState | null>(null);
  const [series, setSeries] = useState<Record<string, IndicatorSeries | { error: string }>>({});
  const [doc, setDoc] = useState<MeetingDocument | null>(null);
  const [docState, setDocState] = useState<"idle" | "loading" | "error" | "ready">("idle");
  const [copied, setCopied] = useState(false);
  const [cluster, setCluster] = useState<PlotPoint[] | null>(null);
  const [docTry, setDocTry] = useState(0);

  const reload = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const base = import.meta.env.BASE_URL;
      const [meta, dff, target, events, meetings, recessions, chairs, catalog] = await Promise.all([
        loadJson<Bundle["meta"]>(`${base}data/meta.json`),
        loadJson<{ points: Bundle["dff"] }>(`${base}data/dff.json`),
        loadJson<Bundle["target"]>(`${base}data/target.json`),
        loadJson<Bundle["events"]>(`${base}data/events.json`),
        loadJson<Bundle["meetings"]>(`${base}data/meetings.json`),
        loadJson<Bundle["recessions"]>(`${base}data/recessions.json`),
        loadJson<Bundle["chairs"]>(`${base}data/chairs.json`),
        loadJson<Bundle["catalog"]>(`${base}data/indicators.json`),
      ]);
      const next: Bundle = {
        meta, dff: dff.points, target, events, meetings, recessions, chairs, catalog,
      };
      setBundle(next);
      const fallback: ViewState = {
        from: meta.coverage.dff_start,
        to: meta.coverage.dff_end,
        events: "turns",
        layers: DEFAULT_LAYERS,
        metrics: DEFAULT_METRICS.filter((id) => catalog.some((item) => item.id === id)),
        collapsed: [],
        meeting: null,
        event: null,
      };
      setView(parseView(window.location.search, fallback));
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "数据读取失败");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void reload();
  }, [reload]);

  useEffect(() => {
    const onPop = () => {
      if (!bundle || !view) return;
      const fallback: ViewState = { ...view, from: bundle.meta.coverage.dff_start, to: bundle.meta.coverage.dff_end };
      setView(parseView(window.location.search, fallback));
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, [bundle, view]);

  useEffect(() => {
    if (!bundle || !view) return;
    const missing = view.metrics.filter((id) => !series[id]);
    if (!missing.length) return;
    const base = import.meta.env.BASE_URL;
    for (const id of missing) {
      const config = bundle.catalog.find((item) => item.id === id);
      if (!config) continue;
      loadJson<IndicatorSeries>(`${base}data/indicators/${id}.json`)
        .then((payload) => setSeries((current) => ({ ...current, [id]: { ...config, ...payload } })))
        .catch(() => setSeries((current) => ({ ...current, [id]: { error: "加载失败" } })));
    }
  }, [bundle, view, series]);

  const commit = useCallback((next: ViewState, mode: "push" | "replace" = "push") => {
    const url = `${window.location.pathname}?${buildSearch(next)}`;
    if (mode === "push") window.history.pushState(null, "", url);
    else window.history.replaceState(null, "", url);
    setView(next);
  }, []);

  const meetingById = useMemo(() => {
    const map = new Map<string, Meeting>();
    bundle?.meetings.forEach((meeting) => map.set(meeting.id, meeting));
    return map;
  }, [bundle]);

  useEffect(() => {
    if (!view?.meeting) {
      setDoc(null);
      setDocState("idle");
      return;
    }
    let cancelled = false;
    setDocState("loading");
    loadJson<MeetingDocument>(`${import.meta.env.BASE_URL}data/docs/${view.meeting}.json`)
      .then((payload) => {
        if (!cancelled) {
          setDoc(payload);
          setDocState("ready");
        }
      })
      .catch(() => {
        if (!cancelled) {
          setDoc({ id: view.meeting || "", summary: null, texts: {} });
          setDocState("ready");
        }
      });
    return () => {
      cancelled = true;
    };
  }, [view?.meeting, docTry]);

  const openMeeting = (id: string) => {
    if (!view) return;
    commit({ ...view, meeting: id, event: null });
  };

  if (loading) return <p className="status">正在读取本地数据…</p>;
  if (error || !bundle || !view) {
    return (
      <p className="status">
        主图数据加载失败。{error}
        <button type="button" onClick={() => void reload()}>重试</button>
      </p>
    );
  }

  const fullFrom = bundle.meta.coverage.dff_start;
  const fullTo = bundle.meta.coverage.dff_end;
  const indicators = view.metrics
    .map((id) => series[id])
    .filter((item): item is IndicatorSeries => Boolean(item) && !("error" in item));
  const failed = view.metrics.filter((id) => series[id] && "error" in series[id]);
  const selectedMeeting = view.meeting ? meetingById.get(view.meeting) || null : null;
  const selectedEvent = view.event ? bundle.events.find((item) => item.id === view.event) || null : null;
  const selectedDate = selectedMeeting?.end || selectedEvent?.date || null;
  const plot = plotPoints(bundle.events, bundle.meetings, view.events);
  const visibleMeetings = bundle.meetings.filter((meeting) => meeting.end >= view.from && meeting.end <= view.to);

  const shiftMeeting = (step: number) => {
    const list = visibleMeetings.length ? visibleMeetings : bundle.meetings;
    const current = view.meeting;
    const index = Math.max(0, list.findIndex((meeting) => meeting.id === current));
    const next = list[Math.min(list.length - 1, Math.max(0, index + step))];
    if (next) void openMeeting(next.id);
  };

  return (
    <div className={view.meeting || view.event ? "app with-drawer" : "app"}>
      <header className="top">
        <div>
          <h1>Fed Policy Explorer</h1>
          <p>美联储政策研究 · 有效利率截至 {bundle.meta.as_of} · 数据生成 {bundle.meta.generated_at.slice(0, 10)}</p>
        </div>
        <div className="top-actions">
          <a href="#method">口径说明</a>
          <button type="button" onClick={() => void copyLink(view, setCopied)} data-testid="copy-link">
            {copied ? "已复制" : "复制当前视图"}
          </button>
        </div>
      </header>
      <section className="stats" data-testid="stats">
        <Stat label="有效利率" item={bundle.meta.latest.dff} digits={2} unit="%" />
        <StatRange lower={bundle.meta.latest.target_lower} upper={bundle.meta.latest.target_upper} />
        <Stat label="核心 PCE 同比" item={bundle.meta.latest.pce_core_yoy} digits={2} unit="%" />
        <Stat label="失业率" item={bundle.meta.latest.unrate} digits={1} unit="%" />
        <Stat label="新增非农" item={bundle.meta.latest.payems_diff} digits={0} unit="千人" />
      </section>
      <div className="toolbar">
        <div className="group" role="group" aria-label="时间范围">
          {[1, 3, 5, 10, 20].map((years) => (
            <button key={years} type="button" onClick={() => commit({ ...view, from: addYears(fullTo, -years), to: fullTo })}>
              近 {years} 年
            </button>
          ))}
          <button type="button" onClick={() => commit({ ...view, from: fullFrom, to: fullTo })}>全部</button>
        </div>
        <label>自
          <input data-testid="range-from" type="date" value={view.from} min={fullFrom} max={view.to} onChange={(event) => commit({ ...view, from: event.target.value })} />
        </label>
        <label>至
          <input data-testid="range-to" type="date" value={view.to} min={view.from} max={fullTo} onChange={(event) => commit({ ...view, to: event.target.value })} />
        </label>
        <button type="button" onClick={() => commit({ ...view, from: fullFrom, to: fullTo })}>重置</button>
        <div className="group" role="group" aria-label="事件层">
          {([
            ["turns", "仅拐点"],
            ["actions", "全部调息"],
            ["meetings", "全部会议"],
            ["off", "隐藏"],
          ] as Array<[EventMode, string]>).map(([id, label]) => (
            <button key={id} type="button" aria-pressed={view.events === id} data-testid={`mode-${id}`} onClick={() => commit({ ...view, events: id })}>
              {label}
            </button>
          ))}
        </div>
        <div className="group" role="group" aria-label="图层">
          {[
            ["effr", "有效利率"],
            ["target", "目标"],
            ["band", "区间"],
            ["mid", "中点"],
            ["recession", "衰退"],
          ].map(([id, label]) => (
            <button key={id} type="button" aria-pressed={view.layers.includes(id)} onClick={() => commit({ ...view, layers: toggle(view.layers, id) })}>
              {label}
            </button>
          ))}
        </div>
      </div>
      <div className="metric-bar">
        {view.metrics.map((id, index) => {
          const name = bundle.catalog.find((item) => item.id === id)?.name || id;
          return (
            <span key={id} className="chip">
              <button type="button" onClick={() => moveMetric(view, index, -1, commit)} aria-label={`上移${name}`}>↑</button>
              <button type="button" onClick={() => moveMetric(view, index, 1, commit)} aria-label={`下移${name}`}>↓</button>
              {name}
              <button type="button" onClick={() => commit({ ...view, metrics: view.metrics.filter((item) => item !== id) })} aria-label={`移除${name}`}>移除</button>
            </span>
          );
        })}
        <label>添加指标
          <select
            value=""
            aria-label="添加指标"
            onChange={(event) => {
              const id = event.target.value;
              if (id && !view.metrics.includes(id)) commit({ ...view, metrics: [...view.metrics, id] });
            }}
          >
            <option value="">选择</option>
            {bundle.catalog.filter((item) => !view.metrics.includes(item.id)).map((item) => (
              <option key={item.id} value={item.id}>{item.name}</option>
            ))}
          </select>
        </label>
      </div>
      {failed.map((id) => (
        <p key={id} className="status">
          {bundle.catalog.find((item) => item.id === id)?.name} 加载失败，主图仍可使用。
          <button type="button" onClick={() => setSeries((current) => {
            const next = { ...current };
            delete next[id];
            return next;
          })}>重试</button>
        </p>
      ))}
      <RateChart
        dff={bundle.dff}
        target={bundle.target}
        recessions={bundle.recessions}
        chairs={bundle.chairs}
        events={plot}
        indicators={indicators}
        collapsed={view.collapsed}
        from={view.from}
        to={view.to}
        fullFrom={fullFrom}
        fullTo={fullTo}
        layers={view.layers}
        selectedDate={selectedDate}
        onRange={(from, to) => commit({ ...view, from, to })}
        onPick={(point) => {
          if (point.meetingId) void openMeeting(point.meetingId);
          else commit({ ...view, meeting: null, event: point.eventId });
        }}
        onCluster={setCluster}
        onToggleCollapse={(id) => commit({ ...view, collapsed: toggle(view.collapsed, id) })}
      />
      {cluster && (
        <div className="cluster-pop" role="dialog" aria-label="重叠事件">
          <p>同一位置有 {cluster.length} 个事件</p>
          {cluster.map((item) => (
            <button key={item.id} type="button" onClick={() => {
              setCluster(null);
              if (item.meetingId) void openMeeting(item.meetingId);
              else commit({ ...view, meeting: null, event: item.eventId });
            }}>{item.date} {item.title}</button>
          ))}
          <button type="button" onClick={() => setCluster(null)}>关闭</button>
        </div>
      )}
      <MeetingList meetings={bundle.meetings} from={view.from} to={view.to} selected={view.meeting} onOpen={(id) => void openMeeting(id)} />
      <section id="method" className="method">
        <h2>方法与口径</h2>
        <p>{bundle.meta.method}</p>
        <p>有效利率是市场利率，来自理事会 H.15 营业日序列 RIFSPFF_N.B，也就是 FRED DFF 的官方来源。本次没有使用 FRED 网站 CSV，因为构建时该站没有返回数据。非交易日留空，不前填。</p>
        <p>目标利率 1982-09-27 至 2008-12-15 用 DFEDTAR。1994-02-04 以前为历史重建，图中用虚线。2008-12-16 起用目标区间上下限。区间中点只是可选参考，不当作官方降息幅度。</p>
        <p>连续同向的已核实动作为一轮，中间的维持不切断。第一次反向动作把上一轮最后一个同向动作标为末次，并开启新一轮。样本末尾还没有反向动作时只标最近一次。序列开头方向未知的动作标为首个可见动作。</p>
        <p>会议 {bundle.meta.coverage.meeting_count} 场，调息匹配 {bundle.meta.coverage.matched_actions}，未匹配会议的动作 {bundle.meta.coverage.unmatched_actions}，声明全文 {bundle.meta.coverage.statement_text}，纪要全文 {bundle.meta.coverage.minutes_text}，中文总结 {bundle.meta.coverage.summaries}。</p>
        {bundle.meta.notes.map((note) => <p key={note}>{note}</p>)}
        <p>主席任期取自<a href="https://www.federalreserve.gov/aboutthefed/bios/board/boardmembership.htm">理事会成员表</a>，空档不填补。同日交接的那一天画给继任者，悬停仍显示官方起止日。</p>
      </section>
      {(selectedMeeting || selectedEvent) && (
        <MeetingDrawer
          meeting={selectedMeeting}
          event={selectedEvent}
          document={doc}
          docState={docState}
          onClose={() => commit({ ...view, meeting: null, event: null })}
          onPrev={() => shiftMeeting(-1)}
          onNext={() => shiftMeeting(1)}
          onRetry={() => setDocTry((value) => value + 1)}
        />
      )}
    </div>
  );
}

function Stat({ label, item, digits, unit }: { label: string; item: { date: string; value: number } | null; digits: number; unit: string }) {
  return (
    <div>
      <span>{label}</span>
      <strong>{item ? `${formatNumber(item.value, digits)}${unit}` : "暂无数据"}</strong>
      <small>{item ? item.date : ""}</small>
    </div>
  );
}

function StatRange({ lower, upper }: { lower: { date: string; value: number } | null; upper: { date: string; value: number } | null }) {
  const text = lower && upper ? `${formatNumber(lower.value, 2)}%–${formatNumber(upper.value, 2)}%` : "暂无数据";
  return (
    <div>
      <span>目标区间</span>
      <strong>{text}</strong>
      <small>{upper?.date || lower?.date || ""}</small>
    </div>
  );
}

function toggle(list: string[], id: string): string[] {
  return list.includes(id) ? list.filter((item) => item !== id) : [...list, id];
}

function moveMetric(view: ViewState, index: number, step: number, commit: (view: ViewState) => void) {
  const next = [...view.metrics];
  const target = index + step;
  if (target < 0 || target >= next.length) return;
  const [item] = next.splice(index, 1);
  next.splice(target, 0, item);
  commit({ ...view, metrics: next });
}

async function copyLink(view: ViewState, setCopied: (value: boolean) => void) {
  const url = `${window.location.origin}${window.location.pathname}?${buildSearch(view)}`;
  window.history.replaceState(null, "", `${window.location.pathname}?${buildSearch(view)}`);
  await navigator.clipboard.writeText(url);
  setCopied(true);
  window.setTimeout(() => setCopied(false), 1500);
}

function plotPoints(events: PolicyEvent[], meetings: Meeting[], mode: EventMode): PlotPoint[] {
  if (mode === "off") return [];
  if (mode === "meetings") {
    return meetings.filter((meeting) => meeting.kind !== "cancelled").map((meeting) => ({
      date: meeting.end,
      direction: meeting.decision,
      tags: meeting.cycle_tags.map((tag) => tag.id),
      tagLabel: meeting.kind === "unscheduled" ? "临" : tagText(meeting.cycle_tags.map((tag) => tag.id)),
      unscheduled: meeting.kind === "unscheduled",
      id: meeting.id,
      meetingId: meeting.id,
      eventId: meeting.event_id || null,
      delta: meeting.delta_bp ?? null,
      beforeText: formatLevel(meeting.before),
      afterText: formatLevel(meeting.after),
      note: meeting.decision_status === "unverified" ? "未核实" : kindLabel(meeting.kind),
      title: `${decisionLabel(meeting.decision, meeting.decision_status)} ${formatBp(meeting.delta_bp)}`,
    }));
  }
  return events
    .filter((event) => event.kind === "action" && (mode === "actions" || event.cycle_tags.length > 0))
    .map((event) => ({
      date: event.date,
      direction: event.direction,
      tags: event.cycle_tags.map((tag) => tag.id),
      tagLabel: tagText(event.cycle_tags.map((tag) => tag.id)),
      unscheduled: event.unscheduled,
      id: event.id,
      meetingId: event.meeting_id,
      eventId: event.id,
      delta: event.delta_bp,
      beforeText: formatLevel(event.before),
      afterText: formatLevel(event.after),
      note: event.note,
      title: `${decisionLabel(event.direction)} ${formatBp(event.delta_bp)}`,
    }));
}

function tagText(tags: string[]): string {
  const first = tags.includes("cycle_first");
  const last = tags.includes("cycle_last");
  if (first && last) return "首末";
  if (first) return "首";
  if (last) return "末";
  if (tags.includes("latest")) return "近";
  if (tags.includes("first_visible")) return "可见";
  return "";
}
