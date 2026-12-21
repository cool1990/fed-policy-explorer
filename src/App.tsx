import localCatalog from "../data/config/indicators.json";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { ECharts } from "echarts";
import { LatestMeeting } from "./components/LatestMeeting";
import { MeetingDrawer, type MacroRow } from "./components/MeetingDrawer";
import { MeetingList } from "./components/MeetingList";
import { RateChart, type PlotPoint } from "./components/RateChart";
import { decisionSentence, formatNumber } from "./lib/format";
import { loadJson } from "./lib/load";
import { addMonthsIso, addYears } from "./lib/time";
import { buildSearch, formatMetricToken, parseMetricToken, parseView } from "./lib/urlState";
import { freshness, indexPoints, levelOn, monthReading, onOrBefore } from "./lib/lookup";
import { buildPlotLayers, formatEventFlags, parseEventFlags } from "./lib/eventFlags";
import { briefMarkdown, buildBrief } from "./lib/brief";
import { presentedSummary, styledSummaryMarkdown, type SourceHighlight } from "./lib/styledSummary";
import { previousPolicyMeeting, latestPolicyMeeting, type FomcCalendar } from "./lib/latestMeeting";
import { buildMacroComparisons } from "./lib/macroComparison";
import { CyclePanel } from "./components/CyclePanel";
import { buildCycles, buildPolicyStages, cycleWindow, type PolicyStage } from "./lib/cycles";
import { measureSpan } from "./lib/measure";
import { allowedTransforms, levelChange, percentChange, trailingMean, transformLabel } from "./lib/transforms";
import { observationsInWindow, toCsv } from "./lib/exportData";
import { isIsoDate } from "./lib/urlState";
import { PRESET_TEMPLATES, applyTemplate, loadTemplates, type ResearchTemplate } from "./lib/templates";
import type {
  Bundle,
  DocTab,
  FedFundsFile,
  IndicatorSeries,
  Meeting,
  MeetingDocument,
  MetricAxis,
  RateFreq,
  TargetPayload,
  ViewState,
} from "./types";

const EXTRA_KEYS = ["events", "meetings", "recessions", "chairs"] as const;
const EXTRA_NAMES = { events: "政策事件", meetings: "会议", recessions: "衰退区间", chairs: "主席任期" };
const DEFAULT_LAYERS = ["effr", "target", "band", "recession"];
const MENU_METRICS = [
  ["pce_core_yoy", "核心 PCE 同比"], ["cpi_core_yoy", "核心 CPI 同比"],
  ["payems_diff", "新增非农人数"], ["unrate", "失业率"], ["dgs10", "10 年期美债"],
  ["dgs2", "2 年期美债"], ["nfci", "NFCI（1971 年起）"], ["sp500", "标普 500"],
] as const;
const DEFAULT_METRICS = ["pce_core_yoy", "cpi_core_yoy", "payems_diff"];
const LAYER_IDS = ["effr", "target", "band", "mid", "recession"];
const MACRO_IDS = ["pce_core_yoy", "unrate", "payems_diff", "payems_ma3", "t10y2y"];

export function App() {
  const [bundle, setBundle] = useState<Bundle | null>(null);
  const [fed, setFed] = useState<FedFundsFile | null>(null);
  const [fedError, setFedError] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState<ViewState | null>(null);
  const [series, setSeries] = useState<Record<string, IndicatorSeries | { error: string }>>({});
  const [raw, setRaw] = useState<Record<string, [string, number | null][]>>({});
  const [doc, setDoc] = useState<MeetingDocument | null>(null);
  const [previousDoc, setPreviousDoc] = useState<MeetingDocument | null>(null);
  const [latestDoc, setLatestDoc] = useState<MeetingDocument | null>(null);
  const [latestPreviousDoc, setLatestPreviousDoc] = useState<MeetingDocument | null>(null);
  const [calendar, setCalendar] = useState<FomcCalendar | null>(null);
  const [docState, setDocState] = useState<"idle" | "loading" | "error" | "ready">("idle");
  const [copied, setCopied] = useState(false);
  const [cluster, setCluster] = useState<PlotPoint[] | null>(null);
  const [docTry, setDocTry] = useState(0);
  const [notice, setNotice] = useState<string | null>(null);
  const [fullscreen, setFullscreen] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);
  const [measuring, setMeasuring] = useState(false);
  const [measureEnds, setMeasureEnds] = useState<string[]>([]);
  const [templates, setTemplates] = useState<ResearchTemplate[]>([]);
  const [highlight, setHighlight] = useState<SourceHighlight | null>(null);
  const [cycleId, setCycleId] = useState<string | null>(null);
  const [cycleOpen, setCycleOpen] = useState(false);
  const [rangeOpen, setRangeOpen] = useState(false);
  const [chart, setChart] = useState<ECharts | null>(null);
  const fallbackRef = useRef<ViewState | null>(null);
  const viewRef = useRef<ViewState | null>(null);
  const homeRef = useRef<{ from: string; to: string } | null>(null);
  const dragRef = useRef({ active: false, timer: 0 });
  viewRef.current = view;

  const [catalogFallback, setCatalogFallback] = useState(false);
  const [extras, setExtras] = useState<Record<string, string>>({});
  const loadExtra = useCallback((key: "chairs" | "events" | "meetings" | "recessions") => {
    setExtras(old => ({ ...old, [key]: "加载中" }));
    void loadJson<Bundle[typeof key]>(`${import.meta.env.BASE_URL}data/${key}.json`).then(data => {
      if (!Array.isArray(data)) throw new Error("格式异常");
      setBundle(old => old && ({ ...old, [key]: data }));
      setExtras(old => ({ ...old, [key]: "" }));
    }).catch(() => setExtras(old => ({ ...old, [key]: "加载失败" })));
  }, []);

  const reload = useCallback(async () => {
    setLoading(true);
    setCatalogFallback(false);
    setError(null);
    try {
      const base = import.meta.env.BASE_URL;
      const [meta, dff, target, catalog] = await Promise.all([
        loadJson<Bundle["meta"]>(`${base}data/meta.json?v=history2`),
        loadJson<{ points: Bundle["dff"] }>(`${base}data/dff.json`),
        loadJson<Bundle["target"]>(`${base}data/target.json`),
        loadJson<Bundle["catalog"]>(`${base}data/indicators.json?v=history2`)
          .catch(() => {
            setCatalogFallback(true);
            return localCatalog as Bundle["catalog"];
          }),
      ]);
      const next: Bundle = { meta, dff: dff.points, target, events: [], meetings: [], recessions: [], chairs: [], catalog };
      setBundle(next);
      void loadJson<FomcCalendar>(`${base}data/fomc-calendar.json`).then(setCalendar).catch(() => setCalendar(null));
      const domain = domainOf(next, null);
      const fallback: ViewState = {
        from: domain.from,
        to: domain.to,
        events: "both",
        layers: DEFAULT_LAYERS,
        metrics: DEFAULT_METRICS.filter((id) => catalog.some((item) => item.id === id)),
        collapsed: [],
        meeting: null,
        event: null,
        rateFreq: "monthly",
        tab: "summary",
        chairs: true,
        yZero: false,
      };
      fallbackRef.current = fallback;
      setView(sanitize(parseView(window.location.search, fallback), catalog));
      void loadFed(base, setFed, setFedError);
      for (const key of EXTRA_KEYS) loadExtra(key);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "数据读取失败");
    } finally {
      setLoading(false);
    }
  }, [loadExtra]);

  useEffect(() => { void reload(); }, [reload]);
  useEffect(() => { setTemplates(loadTemplates()); }, []);
  useEffect(() => {
    if (view && !homeRef.current) homeRef.current = { from: view.from, to: view.to };
  }, [view]);

  useEffect(() => {
    const onPop = () => {
      if (!bundle || !fallbackRef.current) return;
      setView(sanitize(parseView(window.location.search, fallbackRef.current), bundle.catalog));
      setHighlight(null);
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, [bundle]);

  const wantedIds = useMemo(() => {
    const ids = new Set<string>(view?.meeting ? MACRO_IDS : []);
    for (const token of view?.metrics || []) ids.add(parseMetricToken(token).id);
    return [...ids];
  }, [view?.metrics, view?.meeting]);

  useEffect(() => {
    if (!bundle) return;
    const missing = wantedIds.filter((id) => !series[id]);
    if (!missing.length) return;
    const base = import.meta.env.BASE_URL;
    for (const id of missing) {
      const config = bundle.catalog.find((item) => item.id === id);
      if (!config || config.available === false) continue;
      loadJson<IndicatorSeries>(`${base}data/indicators/${id}.json?v=history2`)
        .then((payload) => setSeries((current) => ({ ...current, [id]: { ...config, ...payload } })))
        .catch(() => setSeries((current) => ({ ...current, [id]: { error: "加载失败" } })));
    }
  }, [bundle?.catalog, wantedIds, series]);

  const commit = useCallback((next: ViewState, mode: "push" | "replace" = "push") => {
    const previous = viewRef.current;
    if (!previous || previous.from !== next.from || previous.to !== next.to) {
      homeRef.current = { from: next.from, to: next.to };
    }
    const url = `${window.location.pathname}?${buildSearch(next)}`;
    if (mode === "push") window.history.pushState(null, "", url);
    else window.history.replaceState(null, "", url);
    setView(next);
  }, []);

  const onRange = useCallback((from: string, to: string) => {
    const current = viewRef.current;
    if (!current || !isIsoDate(from) || !isIsoDate(to) || from > to) return;
    if (current.from === from && current.to === to) return;
    const next = { ...current, from, to };
    const mode = dragRef.current.active ? "replace" : "push";
    dragRef.current.active = true;
    window.clearTimeout(dragRef.current.timer);
    dragRef.current.timer = window.setTimeout(() => { dragRef.current.active = false; }, 500);
    const url = `${window.location.pathname}?${buildSearch(next)}`;
    if (mode === "push") window.history.pushState(null, "", url);
    else window.history.replaceState(null, "", url);
    setView(next);
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const typing = target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.tagName === "SELECT" || target.isContentEditable);
      if (event.key !== "Escape" || typing) return;
      if (cluster) {
        setCluster(null);
        return;
      }
      if (view?.meeting || view?.event) {
        commit({ ...view, meeting: null, event: null });
        return;
      }
      if (measuring || measureEnds.length) {
        setMeasuring(false);
        setMeasureEnds([]);
        return;
      }
      if (fullscreen) setFullscreen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [cluster, view, measuring, measureEnds.length, fullscreen, commit]);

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
    setDoc(null);
    setDocState("loading");
    setHighlight(null);
    const meetingId = view.meeting;
    loadJson<MeetingDocument>(`${import.meta.env.BASE_URL}data/docs/${meetingId}.json`)
      .then((payload) => {
        if (cancelled) return;
        setDoc(payload);
        setDocState("ready");
      })
      .catch((reason) => {
        if (cancelled) return;
        const message = reason instanceof Error ? reason.message : "";
        if (message.includes("404")) {
          setDoc({ id: meetingId, summary: null, texts: {} });
          setDocState("ready");
        } else {
          setDoc(null);
          setDocState("error");
        }
      });
    return () => { cancelled = true; };
  }, [view?.meeting, docTry]);

  useEffect(() => {
    if (!bundle) return;
    const latest = latestPolicyMeeting(bundle.meetings);
    const previous = latest ? previousPolicyMeeting(bundle.meetings, latest) : null;
    let cancelled = false;
    if (latest) {
      loadJson<MeetingDocument>(`${import.meta.env.BASE_URL}data/docs/${latest.id}.json`)
        .then((payload) => { if (!cancelled) setLatestDoc(payload); })
        .catch(() => { if (!cancelled) setLatestDoc(null); });
    }
    if (previous) {
      loadJson<MeetingDocument>(`${import.meta.env.BASE_URL}data/docs/${previous.id}.json`)
        .then((payload) => { if (!cancelled) setLatestPreviousDoc(payload); })
        .catch(() => { if (!cancelled) setLatestPreviousDoc(null); });
    }
    return () => { cancelled = true; };
  }, [bundle?.meetings]);

  useEffect(() => {
    if (!bundle || !view?.meeting) {
      setPreviousDoc(null);
      return;
    }
    const current = bundle.meetings.find((meeting) => meeting.id === view.meeting);
    const previous = current ? previousPolicyMeeting(bundle.meetings, current) : null;
    if (!previous) {
      setPreviousDoc(null);
      return;
    }
    let cancelled = false;
    loadJson<MeetingDocument>(`${import.meta.env.BASE_URL}data/docs/${previous.id}.json`)
      .then((payload) => { if (!cancelled) setPreviousDoc(payload); })
      .catch(() => { if (!cancelled) setPreviousDoc(null); });
    return () => { cancelled = true; };
  }, [view?.meeting, docTry]);

  const openMeeting = (id: string) => {
    if (!view) return;
    commit({ ...view, meeting: id, event: null });
  };

  const [rawErrors, setRawErrors] = useState<string[]>([]);
  useEffect(() => {
    let cancelled = false;
    const needed = new Set<string>();
    for (const token of view?.metrics || []) {
      const ref = parseMetricToken(token);
      const config = bundle?.catalog.find(item => item.id === ref.id);
      if (config && ref.transform && needsRaw(ref.transform, config.transform)
          && !raw[config.series] && !rawErrors.includes(config.series)) needed.add(config.series);
    }
    for (const id of needed) {
      loadJson<{ points: [string, number | null][] }>(`${import.meta.env.BASE_URL}data/raw/${id}.json`)
        .then(({ points }) => {
          if (!points?.length) throw new Error("原始序列为空");
          if (!cancelled) setRaw(current => ({ ...current, [id]: points }));
        })
        .catch(() => { if (!cancelled) setRawErrors(current => [...current, id]); });
    }
    return () => { cancelled = true; };
  }, [bundle, view?.metrics, raw, rawErrors]);

  const indicators = useMemo(() => (view?.metrics || []).flatMap((token) => {
    const ref = parseMetricToken(token);
    const item = series[ref.id];
    if (!item || "error" in item) return [];
    const transform = ref.transform || item.transform;
    if (needsRaw(transform, item.transform) && !raw[item.series]) return [];
    const unit = transform === "bp" ? "bp" : transform === "pp" ? "百分点" : item.unit;
    const name = transform === item.transform ? item.name : item.series + " · " + transformLabel(transform);
    return [{ ...item, name, transform, unit, axis: ref.axis, points: applyTransform(item, transform, raw), unitLabel: unit }];
  }), [view?.metrics, series, raw]);
  const plot = useMemo(() => buildPlotLayers(bundle?.events || [], bundle?.meetings || [],
    parseEventFlags(view?.events || "off", "both")), [bundle?.events, bundle?.meetings, view?.events]);

  if (loading) return <p className="status">正在读取本地数据…</p>;
  if (error || !bundle || !view) {
    return (
      <p className="status">主图数据加载失败。{error}<button type="button" onClick={() => void reload()}>重试</button></p>
    );
  }

  const domain = domainOf(bundle, fed);
  const monthlyReady = Boolean(fed && fed.points.some((point) => point[1] !== null));
  const showMonthly = view.rateFreq === "monthly" && monthlyReady;
  const effr = showMonthly && fed ? fed.points : bundle.dff;
  const monthlyEnd = fed?.observation_end ? fed.observation_end.slice(0, 7) : null;
  const exportReady = indicators.length === view.metrics.length &&
    (view.rateFreq === "daily" || monthlyReady || Boolean(fedError));
  const failed = view.metrics.filter((token) => {
    const item = series[parseMetricToken(token).id];
    const { transform } = parseMetricToken(token);
    return item && ("error" in item || (transform && needsRaw(transform, item.transform) && rawErrors.includes(item.series)));
  });
  const selectedMeeting = view.meeting ? meetingById.get(view.meeting) || null : null;
  const selectedEvent = view.event ? bundle.events.find((item) => item.id === view.event) || null : null;
  const selectedDate = selectedMeeting?.end || selectedEvent?.date || null;
  const flags = parseEventFlags(view.events, "both");

  const listedMeetings = bundle.meetings.map((meeting) => fillHold(meeting, bundle.target));
  const visibleMeetings = bundle.meetings.filter((meeting) => meeting.end >= view.from && meeting.start <= view.to && meeting.kind !== "cancelled");
  const meetingIndex = visibleMeetings.findIndex((meeting) => meeting.id === view.meeting);
  const cycles = buildCycles(bundle.events);
  const stages = buildPolicyStages(bundle.events, domain.to);
  const fedIndex = indexPoints(fed?.points || []);
  const measure = measureEnds.length === 2
    ? measureSpan(bundle.events, measureEnds[0], measureEnds[1], showMonthly ? fedIndex : indexPoints(bundle.dff), showMonthly ? "monthly" : "daily", bundle.dff)
    : null;
  const macro = selectedMeeting ? macroRows(selectedMeeting, bundle.meetings, series) : [];
  const brief = selectedMeeting ? buildBrief(fillHold(selectedMeeting, bundle.target), doc, {
    updated: "2026-12-16",
    monthRate: fed ? `会议所在月有效利率月均 ${monthText(fedIndex, selectedMeeting.end)}。这是全月平均值，含会后数据，不能作为会前依据。` : null,
    minutesUnpublished: selectedMeeting.minutes_status === "unpublished",
  }) : null;
  const turnDates = bundle.events
    .filter((event) => event.kind === "action" && event.cycle_tags.some((tag) => tag.id === "cycle_first" || tag.id === "cycle_last" || tag.id === "latest"))
    .map((event) => event.meeting_id || event.id);
  const turnIndex = selectedMeeting ? turnDates.indexOf(selectedMeeting.id) : -1;
  const linkedMinutes = selectedMeeting?.minutes_note
    ? bundle.meetings.find((item) => item.id !== selectedMeeting.id && selectedMeeting.minutes_note?.includes(String(Number(item.end.slice(8, 10)))) && item.end.slice(0, 7) === selectedMeeting.end.slice(0, 7) && item.has_minutes_text)?.id || null
    : null;

  const setFreq = (rateFreq: RateFreq) => commit({ ...view, rateFreq });
  const restore = () => commit({
    ...view,
    rateFreq: "monthly",
    layers: DEFAULT_LAYERS,
    metrics: DEFAULT_METRICS.filter((id) => bundle.catalog.some((item) => item.id === id)),
    collapsed: [],
    meeting: null,
    event: null,
    tab: "summary",
    chairs: true,
  });
  const resetCycle = () => setCycleId(null);

  return (
    <div className={`${view.meeting || view.event ? "app with-drawer" : "app"}${fullscreen ? " is-fullscreen" : ""}${toolsOpen ? " tools-open" : ""}`}>
      <header className="top">
        <div>
          <h1>Fed Policy Explorer</h1>
          <p>有效利率日度截至 {bundle.meta.as_of} · 月均截至 {monthlyEnd || "暂无"}</p>
        </div>
        <div className="top-actions">
          <DataStatus meta={bundle.meta} />
          <a href="#method">方法与口径</a>
          <button type="button" onClick={() => void copyLink(view, setCopied)} data-testid="copy-link">{copied ? "已复制" : "分享"}</button>
        </div>
      </header>
      {catalogFallback && <p className="status">指标目录加载失败，已使用内置目录。</p>}
      {EXTRA_KEYS.map(key => extras[key] && (
        <span className="status" key={key}>{EXTRA_NAMES[key]}{extras[key]}
          {extras[key] === "加载失败" && <button type="button" onClick={() => loadExtra(key)}>重试</button>}
        </span>
      ))}
      {view.rateFreq === "monthly" && !monthlyReady && !fedError && <p className="status">正在加载月均数据…</p>}
      {view.rateFreq === "monthly" && !monthlyReady && fedError && (
        <p className="status" data-testid="fed-fallback">
          月均暂不可用，当前显示日度。{fedError || ""}
          <button type="button" onClick={() => void loadFed(import.meta.env.BASE_URL, setFed, setFedError)}>重试</button>
        </p>
      )}
      <LatestMeeting
        meetings={bundle.meetings}
        chairs={bundle.chairs}
        calendar={calendar}
        currentDocument={latestDoc}
        previousDocument={latestPreviousDoc}
        onOpenMeeting={openMeeting}
      />
      {selectedMeeting && (
        <section className="history-read" data-testid="history-read">
          <strong>{selectedMeeting.end} 历史读数</strong>
          <span>月均 {monthText(fedIndex, selectedMeeting.end)} · 全月统计，含会后数据</span>
          <span>日度 {dailyText(bundle.dff, selectedMeeting.announcement_date || selectedMeeting.end)}</span>
          <span>{decisionSentence(fillHold(selectedMeeting, bundle.target).decision, selectedMeeting.delta_bp, fillHold(selectedMeeting, bundle.target).before, fillHold(selectedMeeting, bundle.target).after, selectedMeeting.decision_status)} · 生效 {selectedMeeting.effective_date || "暂无"}</span>
        </section>
      )}
      <div className="chart-title">
        <h2>联邦基金有效利率</h2>
        <button type="button" className="mobile-only" onClick={() => setToolsOpen((value) => !value)}>{toolsOpen ? "收起菜单" : "更多"}</button>
        <button type="button" onClick={() => setFullscreen((value) => !value)}>{fullscreen ? "退出全屏" : "全屏"}</button>
      </div>
      <div className="time-bar" data-testid="time-bar">
        <span className="control-label">时间</span>
        <div className="group" role="group" aria-label="时间范围">
          {[1, 3, 5, 10].map((years) => (
            <button key={years} type="button" onClick={() => commit({ ...view, from: addYears(domain.to, -years), to: domain.to })}>{years} 年</button>
          ))}
          <button type="button" onClick={() => commit({ ...view, from: domain.from, to: domain.to })}>全部</button>
        </div>
        <div className="cycle-anchor">
          <button type="button" aria-expanded={cycleOpen} data-testid="cycle-toggle" onClick={() => setCycleOpen((value) => !value)}>历史周期</button>
          {cycleOpen && (
            <CyclePanel
              stages={stages}
              selectedId={cycleId}
              onClose={() => setCycleOpen(false)}
              onSelect={(stage: PolicyStage) => {
                setCycleId(stage.id);
                const cycle = cycles.find((item) => item.id === stage.id);
                const nextWindow = cycle
                  ? cycleWindow(cycle, domain.from, domain.to)
                  : paddedWindow(stage.start, stage.open ? domain.to : stage.end, domain.from, domain.to);
                commit({ ...view, ...nextWindow });
                setCycleOpen(false);
              }}
            />
          )}
        </div>
        <button type="button" className="range-chip" onClick={() => setRangeOpen((value) => !value)}>
          {dotRange(view.from)} – {dotRange(view.to)}
        </button>
        {rangeOpen && (
          <span className="range-inputs">
            <label>自<input data-testid="range-from" type="date" value={view.from} min={domain.from} max={view.to} onChange={(event) => commit({ ...view, from: event.target.value })} /></label>
            <label>至<input data-testid="range-to" type="date" value={view.to} min={view.from} max={domain.to} onChange={(event) => commit({ ...view, to: event.target.value })} /></label>
          </span>
        )}
        <button type="button" onClick={() => { resetCycle(); restore(); setCycleOpen(false); }}>恢复默认</button>
        <div className="group time-freq" role="group" aria-label="有效利率频率" onKeyDown={(event) => {
          if (event.key === "ArrowLeft") setFreq("monthly");
          if (event.key === "ArrowRight") setFreq("daily");
        }}>
          <button type="button" aria-pressed={view.rateFreq === "daily"} data-testid="freq-daily" onClick={() => setFreq("daily")}>日度</button>
          <button type="button" aria-pressed={view.rateFreq === "monthly"} data-testid="freq-monthly" onClick={() => setFreq("monthly")}>月均</button>
        </div>
      </div>
      <div className="chart-controls secondary-tools">
        <div className="control-row">
          <span className="control-label">标记</span>
          <div className="group" role="group" aria-label="事件层">
            {([
              ["turns", "周期拐点", "mode-turns"],
              ["meetings", "议息会议", "mode-meetings"],
              ["actions", "全部调息", "mode-actions"],
              ["notation", "书面表决", "mode-notation"],
              ["other", "非利率公告", "mode-other"],
            ] as Array<[keyof typeof flags, string, string]>).map(([id, label, testId]) => (
              <button key={id} type="button" aria-pressed={flags[id]} data-testid={testId} onClick={() => commit({ ...view, events: formatEventFlags({ ...flags, [id]: !flags[id] }) })}>{label}</button>
            ))}
          </div>
        </div>
        <div className="control-row">
          <span className="control-label">曲线</span>
          <div className="group" role="group" aria-label="图层">
            {[
              ["effr", "有效利率"],
              ["target", "目标"],
              ["band", "区间"],
              ["mid", "中点"],
              ["recession", "衰退"],
            ].map(([id, label]) => (
              <button key={id} type="button" aria-pressed={view.layers.includes(id)} onClick={() => commit({ ...view, layers: toggle(view.layers, id) })}>{label}</button>
            ))}
            <button type="button" aria-pressed={view.chairs} onClick={() => commit({ ...view, chairs: !view.chairs })}>主席</button>
          </div>
          <button type="button" aria-pressed={measuring} data-testid="measure-toggle" onClick={() => { setMeasuring((value) => !value); if (measuring) return; setMeasureEnds([]); }}>{measuring ? "结束测量" : "测量"}</button>
          <button type="button" disabled={!chart || !exportReady || Object.values(extras).includes("加载中")} onClick={() => downloadPng(chart, { ...view, rateFreq: showMonthly ? "monthly" : "daily" }, monthlyEnd, bundle.meta.as_of)}>导出 PNG</button>
          <button type="button" disabled={!exportReady} onClick={() => downloadText("view.csv", csvFor(view, effr, showMonthly, indicators))}>导出 CSV</button>
          <button type="button" onClick={() => {
            if (!selectedMeeting) return;
            const presented = brief ? presentedSummary(selectedMeeting, brief) : null;
            const text = presented ? styledSummaryMarkdown(selectedMeeting, presented) : brief ? briefMarkdown(selectedMeeting, brief) : "";
            if (text) downloadText(`${selectedMeeting.id}.md`, text);
          }}>导出总结</button>
        </div>
        <div className="control-row metric-bar">
          <span className="control-label">对照</span>
          {view.metrics.map((token, index) => {
            const ref = parseMetricToken(token);
            const config = bundle.catalog.find((item) => item.id === ref.id);
            const name = config?.name || ref.id;
            const indicator = indicators.find(item => item.id === ref.id);
            return (
              <span key={token} className="chip">
                <button type="button" onClick={() => moveMetric(view, index, -1, commit)} aria-label={`上移${name}`}>↑</button>
                <button type="button" onClick={() => moveMetric(view, index, 1, commit)} aria-label={`下移${name}`}>↓</button>
                {name}
                {indicator && <small title="最新非空观测期。日、周、月度数据分别超过 7、21、95 天未更新时提示可能滞后">
                  {freshness(indicator.points, indicator.frequency, new Date().toISOString().slice(0, 10))}
                </small>}
                <select aria-label={`${name}位置`} value={ref.axis} onChange={(event) => placeMetric(view, index, event.target.value as MetricAxis, bundle, commit, setNotice)}>
                  <option value="sub">副图</option>
                  <option value="main">主图同轴</option>
                  <option value="right">主图右轴</option>
                </select>
                <select aria-label={`${name}变换`} value={ref.transform || config?.transform || "level"} onChange={(event) => {
                  const transform = event.target.value;
                  const next = [...view.metrics];
                  next[index] = formatMetricToken(ref.id, ref.axis, transform === config?.transform ? "" : transform);
                  commit({ ...view, metrics: next });
                }}>
                  {allowedTransforms(config?.series || "", config?.transform || "level").map((id) => (
                    <option key={id} value={id}>{transformLabel(id)}</option>
                  ))}
                </select>
                <button type="button" className="chip-remove" onClick={() => commit({ ...view, metrics: view.metrics.filter((item) => item !== token), collapsed: view.collapsed.filter((id) => id !== ref.id) })} aria-label={`移除${name}`}>×</button>
              </span>
            );
          })}
          <AddMetric view={view} bundle={bundle} commit={commit} setNotice={setNotice} templates={templates} />
        </div>
      </div>
      {notice && <p className="status">{notice}</p>}
      {measure && (
        <p className="cycle-line" data-testid="measure">
          当前选区 {measure.from} 至 {measure.to} · {measure.days} 天 · 加息 {measure.hikes} 次 · 降息 {measure.cuts} 次
          {measure.totalBp === null ? ` · ${measure.gapNote}` : ` · 累计 ${measure.totalBp} bp`}
          · {measure.rateNote}
          <button type="button" onClick={() => setMeasureEnds([])}>清除测量</button>
        </p>
      )}
      {failed.map((token) => (
        <p key={token} className="status">
          {bundle.catalog.find((item) => item.id === parseMetricToken(token).id)?.name} 加载失败，主图仍可使用。
          <button type="button" onClick={() => { setRawErrors([]); setSeries((current) => { const next = { ...current }; delete next[parseMetricToken(token).id]; return next; }); }}>重试</button>
        </p>
      ))}
      <RateChart
        effr={effr}
        daily={bundle.dff}
        rateFreq={showMonthly ? "monthly" : "daily"}
        monthlyEnd={monthlyEnd}
        target={bundle.target}
        recessions={bundle.recessions}
        chairs={bundle.chairs}
        showChairs={view.chairs}
        turns={plot.turns}
        meetings={plot.meetings}
        actions={plot.actions}
        indicators={indicators}
        collapsed={view.collapsed}
        from={view.from}
        to={view.to}
        fullFrom={domain.from}
        fullTo={domain.to}
        layers={view.layers}
        selectedDate={selectedDate}
        measuring={measuring}
        yZero={view.yZero}
        onRange={onRange}
        onReset={() => {
          const home = homeRef.current;
          if (!home) return;
          commit({ ...view, from: home.from, to: home.to });
        }}
        onYZero={(yZero) => commit({ ...view, yZero }, "replace")}
        onInspectMonth={(month) => {
          const [year, monthIndex] = month.split("-").map(Number);
          const end = new Date(Date.UTC(year, monthIndex, 0, 12));
          const to = `${end.getUTCFullYear()}-${String(end.getUTCMonth() + 1).padStart(2, "0")}-${String(end.getUTCDate()).padStart(2, "0")}`;
          commit({ ...view, rateFreq: "daily", from: `${month}-01`, to });
        }}
        onPick={(point) => {
          setCluster(null);
          if (!point.id) return;
          if (point.meetingId) openMeeting(point.meetingId);
          else commit({ ...view, meeting: null, event: point.eventId });
        }}
        onCluster={setCluster}
        onToggleCollapse={(id) => commit({ ...view, collapsed: toggle(view.collapsed, id) })}
        onMeasurePoint={(date) => setMeasureEnds((current) => {
          const next = current.length >= 2 ? [date] : [...current, date];
          if (next.length >= 2) setMeasuring(false);
          return next;
        })}
        onChart={setChart}
      />
      {cluster && (
        <div className="cluster-pop" role="dialog" aria-label="重叠事件">
          <p>同一位置有 {cluster.length} 个事件</p>
          {cluster.map((item) => (
            <button key={item.id} type="button" onClick={() => {
              setCluster(null);
              if (item.meetingId) openMeeting(item.meetingId);
              else commit({ ...view, meeting: null, event: item.eventId });
            }}>{item.date} {item.title}</button>
          ))}
          {cluster.length > 1 && cluster[0].date !== cluster[cluster.length - 1].date && (
            <button type="button" onClick={() => {
              const dates = cluster.map((item) => item.date).sort();
              const from = new Date(Date.parse(`${dates[0]}T12:00:00Z`) - 5 * 86400000);
              const to = new Date(Date.parse(`${dates[dates.length - 1]}T12:00:00Z`) + 5 * 86400000);
              const iso = (date: Date) => date.toISOString().slice(0, 10);
              commit({ ...view, from: iso(from), to: iso(to) });
              setCluster(null);
            }}>放大此段</button>
          )}
          <button type="button" onClick={() => setCluster(null)}>关闭</button>
        </div>
      )}
      {!fullscreen && <MeetingList meetings={listedMeetings} from={view.from} to={view.to} selected={view.meeting} onOpen={openMeeting} />}
      {!fullscreen && (
        <section id="method" className="method">
          <h2>方法与口径</h2>
          <p>{bundle.meta.method}</p>
          <p>月均来自 FRED FEDFUNDS，是美联储 H.15 对当月每个日历日的平均值，单位直接是百分比。日度来自理事会 H.15 营业日序列 RIFSPFF_N.B。页面不会把营业日序列按月平均后叫成 FEDFUNDS。</p>
          <p>目标利率 1982-09-27 至 2008-12-15 用 DFEDTAR。1994-02-04 以前为历史重建。2008-12-16 起用目标区间上下限。拐点按政策事件表计算，不按月均折线的峰谷识别。</p>
          <p>会议 {bundle.meta.coverage.meeting_count} 场。完整中文总结 {bundle.meta.coverage.summary_complete ?? bundle.meta.coverage.summaries}，声明摘录 {bundle.meta.coverage.summary_excerpt ?? "—"}，不把摘录算进总结。声明全文 {bundle.meta.coverage.statement_text}，纪要或历史记录全文 {bundle.meta.coverage.minutes_text}。</p>
          {bundle.meta.notes.map((note) => <p key={note}>{note}</p>)}
        </section>
      )}
      {(selectedMeeting || selectedEvent) && (
        <MeetingDrawer
          meeting={selectedMeeting ? fillHold(selectedMeeting, bundle.target) : null}
          event={selectedEvent}
          document={doc}
          previousMeeting={selectedMeeting ? previousPolicyMeeting(bundle.meetings, selectedMeeting) : null}
          previousDocument={previousDoc}
          docState={docState}
          tab={view.tab}
          onTab={(tab: DocTab) => commit({ ...view, tab })}
          highlight={highlight}
          onHighlight={(docName, paragraph, quote, paragraphEnd) => {
            const minutes = docName === "minutes" || docName === "historical_minutes" || docName === "policy_actions";
            const tab: DocTab = minutes ? "minutes" : "statement";
            setHighlight({ doc: docName, paragraph, paragraphEnd: paragraphEnd ?? paragraph, quote });
            commit({ ...view, tab }, "replace");
          }}
          onBackToSummary={() => commit({ ...view, tab: "summary" })}
          macro={macro}
          canPrev={meetingIndex > 0}
          canNext={meetingIndex >= 0 && meetingIndex < visibleMeetings.length - 1}
          onClose={() => commit({ ...view, meeting: null, event: null })}
          onPrev={() => shiftMeeting(visibleMeetings, view.meeting, -1, openMeeting)}
          onNext={() => shiftMeeting(visibleMeetings, view.meeting, 1, openMeeting)}
          onRetry={() => setDocTry((value) => value + 1)}
          onOpenMeeting={openMeeting}
          linkedMinutesId={linkedMinutes}
          brief={brief}
          canPrevTurn={turnIndex > 0}
          canNextTurn={turnIndex >= 0 && turnIndex < turnDates.length - 1}
          onPrevTurn={() => {
            const id = turnDates[turnIndex - 1];
            if (id) openMeeting(id);
          }}
          onNextTurn={() => {
            const id = turnDates[turnIndex + 1];
            if (id) openMeeting(id);
          }}
        />
      )}
    </div>
  );
}

function DataStatus({ meta }: { meta: Bundle["meta"] }) {
  const rows = Object.values(meta.series);
  return (
    <details className="data-status">
      <summary>数据状态{meta.stale ? " · 有异常" : ""}</summary>
      <div className="table-scroll">
        <table>
          <thead><tr><th>指标</th><th>状态</th><th>最新观测</th><th>最后成功抓取</th><th>说明</th></tr></thead>
          <tbody>
            {rows.map((item) => (
              <tr key={item.id}>
                <td><a href={item.source_url} target="_blank" rel="noreferrer">{item.name}</a></td>
                <td>{item.status || (item.observations ? "使用缓存" : "暂无数据")}</td>
                <td>{item.observation_end || "—"}</td>
                <td>{(item.last_success_at || item.fetched_at || "—").slice(0, 19)}</td>
                <td>{item.status_note || item.revision_note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
  );
}

function AddMetric({ view, bundle, commit, setNotice, templates }: { view: ViewState; bundle: Bundle; commit: (view: ViewState) => void; setNotice: (value: string | null) => void; templates: ResearchTemplate[] }) {
  const [id, setId] = useState("");
  const selected = new Set(view.metrics.map(token => parseMetricToken(token).id));
  const [axis, setAxis] = useState<MetricAxis>("sub");
  return (
    <span className="chip">
      <select aria-label="添加指标" value={id} onChange={(event) => setId(event.target.value)}>
        <option value="">添加指标</option>
        {MENU_METRICS.map(([key, label]) => {
          const item = bundle.catalog.find(entry => entry.id === key);
          const unavailable = !item || item.available === false;
          return (
            <option key={key} value={key} disabled={unavailable || selected.has(key)}>
              {label}{unavailable ? "（暂无数据）" : selected.has(key) ? "（已添加）" : ""}
            </option>
          );
        })}
      </select>
      <select aria-label="添加位置" value={axis} onChange={(event) => setAxis(event.target.value as MetricAxis)}>
        <option value="sub">独立副图</option>
        <option value="main">主图同轴</option>
        <option value="right">主图右轴</option>
      </select>
      <button type="button" onClick={() => {
        if (!id || selected.has(id)) return;
        const config = bundle.catalog.find((item) => item.id === id);
        if (!config || config.available === false) return;
        if (!fitsAxis(view, axis, config.unit, bundle)) {
          setNotice("右轴已经有另一种单位，请改用副图。");
          return;
        }
        setNotice(null);
        commit({ ...view, metrics: [...view.metrics, formatMetricToken(id, axis, "")] });
        setId("");
      }}>添加</button>
      <details className="preset-menu">
        <summary>常用组合</summary>
        <div className="group">
          {PRESET_TEMPLATES.map((template) => (
            <button key={template.name} type="button" onClick={() => {
              const missing = template.metrics.map((token) => parseMetricToken(token).id).filter((id) => !bundle.catalog.some((item) => item.id === id && item.available !== false));
              if (missing.length) setNotice(`组合里这些指标没有接入：${missing.join("、")}`);
              else setNotice(null);
              commit(applyTemplate(view, template, "metrics"));
            }}>{template.name}</button>
          ))}
        </div>
        {templates.length > 0 && (
          <div className="group">
            <span>已保存的模板</span>
            {templates.map((template) => (
              <button key={template.name} type="button" onClick={() => {
                const missing = template.metrics.map((token) => parseMetricToken(token).id).filter((id) => !bundle.catalog.some((item) => item.id === id && item.available !== false));
                if (missing.length) setNotice(`模板里这些指标没有接入：${missing.join("、")}`);
                else setNotice(null);
                commit(applyTemplate(view, template, "saved"));
              }}>{template.name}</button>
            ))}
          </div>
        )}
      </details>
    </span>
  );
}

function monthText(index: ReturnType<typeof indexPoints>, iso: string): string {
  const month = monthReading(index, iso);
  if (!month || month.value === null) return "暂无官方月均";
  return `${month.date.slice(0, 7)} ${formatNumber(month.value, 2)}%`;
}

function dailyText(points: [string, number | null][], iso: string): string {
  const exact = points.find((point) => point[0] === iso);
  if (exact && exact[1] !== null) return `${exact[0]} ${formatNumber(exact[1], 2)}%（当日）`;
  const prior = onOrBefore(points, iso);
  if (!prior) return `${iso} 无观测`;
  return `${iso} 无观测，最近营业日 ${prior.date} ${formatNumber(prior.value, 2)}%`;
}

function domainOf(bundle: Bundle, fed: FedFundsFile | null): { from: string; to: string } {
  const dates = [
    bundle.meta.coverage.dff_start,
    bundle.meta.coverage.dff_end,
    bundle.meta.series.SP500?.observation_end,
    bundle.target.upper.at(-1)?.[0],
    bundle.meetings.at(-1)?.end,
    fed?.observation_end,
  ].filter((item): item is string => Boolean(item));
  return { from: "1954-01-01", to: dates.reduce((max, item) => item > max ? item : max) };
}

async function loadFed(
  base: string,
  setFed: (value: FedFundsFile | null) => void,
  setError: (value: string | null) => void,
) {
  try {
    setError(null);
    const payload = await loadJson<FedFundsFile>(`${base}data/fedfunds.json`);
    if (payload.frequency !== "monthly" || payload.id !== "FEDFUNDS" || !payload.points?.some(point => point[1] !== null)) throw new Error("月均文件无可用数据或频率不对");
    setFed(payload);
    setError(null);
  } catch (reason) {
    setFed(null);
    setError(reason instanceof Error ? reason.message : "月均读取失败");
  }
}

function sanitize(view: ViewState, catalog: Bundle["catalog"]): ViewState {
  const known = new Set(catalog.map((item) => item.id));
  return {
    ...view,
    layers: view.layers.filter((id) => LAYER_IDS.includes(id)),
    metrics: view.metrics.filter((token) => known.has(parseMetricToken(token).id)),
  };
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

function fitsAxis(view: ViewState, axis: MetricAxis, unit: string, bundle: Bundle): boolean {
  if (axis !== "right") return true;
  const existing = view.metrics
    .map(parseMetricToken)
    .filter((item) => item.axis === "right")
    .map((item) => bundle.catalog.find((config) => config.id === item.id)?.unit)
    .find(Boolean);
  return !existing || existing === unit;
}

function placeMetric(view: ViewState, index: number, axis: MetricAxis, bundle: Bundle, commit: (view: ViewState) => void, setNotice: (value: string | null) => void) {
  const ref = parseMetricToken(view.metrics[index]);
  const unit = bundle.catalog.find((item) => item.id === ref.id)?.unit || "";
  if (!fitsAxis({ ...view, metrics: view.metrics.filter((_, item) => item !== index) }, axis, unit, bundle)) {
    setNotice("右轴已经有另一种单位，请改用副图。");
    return;
  }
  setNotice(null);
  const next = [...view.metrics];
  next[index] = formatMetricToken(ref.id, axis, ref.transform);
  commit({ ...view, metrics: next });
}

function needsRaw(transform: string, base: string) {
  return transform !== base && ["yoy", "mom", "ann3", "ann6", "diff", "diff_ma3", "level"].includes(transform);
}

function applyTransform(item: IndicatorSeries, transform: string, raw: Record<string, [string, number | null][]>): [string, number | null][] {
  if (!transform || transform === item.transform) return item.points;
  const source = raw[item.series];
  if (transform === "yoy" && source) return percentChange(source, 12, false);
  if (transform === "mom" && source) return percentChange(source, 1, false);
  if (transform === "ann3" && source) return percentChange(source, 3, true);
  if (transform === "ann6" && source) return percentChange(source, 6, true);
  if (transform === "diff" && source) return levelChange(source, 1);
  if (transform === "diff_ma3" && source) return trailingMean(levelChange(source, 1), 3);
  if (transform === "level" && source) return source;
  if (transform === "pp") return levelChange(item.points, 1);
  if (transform === "bp") return levelChange(item.points, 100);
  return item.points;
}

function macroRows(meeting: Meeting, meetings: Meeting[], series: Record<string, IndicatorSeries | { error: string }>): MacroRow[] {
  return buildMacroComparisons(meeting, meetings, series, MACRO_IDS).map((row) => ({
    name: row.name,
    current: row.current ?? "缺失",
    previous: row.previous ?? "缺失",
    change: row.change ?? "缺失",
    period: `${row.observedOn || "—"} · 事后数据对照 · 最新修订`,
    observedOn: row.observedOn,
    frequency: row.frequency,
  }));
}

function shiftMeeting(list: Meeting[], current: string | null, step: number, openMeeting: (id: string) => void) {
  const index = list.findIndex((meeting) => meeting.id === current);
  const next = list[index + step];
  if (next) openMeeting(next.id);
}

async function copyLink(view: ViewState, setCopied: (value: boolean) => void) {
  const url = `${window.location.origin}${window.location.pathname}?${buildSearch(view)}`;
  window.history.replaceState(null, "", `${window.location.pathname}?${buildSearch(view)}`);
  await navigator.clipboard.writeText(url);
  setCopied(true);
  window.setTimeout(() => setCopied(false), 1500);
}

function fillHold(meeting: Meeting, target: TargetPayload): Meeting {
  if (meeting.decision !== "hold" || (meeting.before && meeting.after)) return meeting;
  const level = levelOn(meeting.announcement_date || meeting.end, target);
  if (!level) return meeting;
  const shaped = { kind: level.kind, lower: level.lower, upper: level.upper };
  return { ...meeting, before: meeting.before || shaped, after: meeting.after || shaped };
}

function csvFor(view: ViewState, effr: [string, number | null][], monthly: boolean, indicators: IndicatorSeries[]): string {
  const rows = [
    ...observationsInWindow(effr, view.from, view.to, {
      seriesId: monthly ? "FEDFUNDS" : "DFF",
      frequency: monthly ? "monthly" : "business day",
      unit: "%",
      source: monthly ? "FRED FEDFUNDS" : "H.15 RIFSPFF_N.B",
      note: monthly ? "官方月均，不按日复制" : "营业日观测",
    }),
    ...indicators.flatMap((item) => observationsInWindow(item.points, view.from, view.to, {
      seriesId: item.id,
      frequency: item.frequency,
      unit: item.unit,
      source: item.series,
      note: item.name + " · " + transformLabel(item.transform),
    })),
  ];
  return toCsv(rows);
}

function dotRange(iso: string): string {
  return iso.replaceAll("-", ".");
}

function paddedWindow(start: string, end: string, min: string, max: string): { from: string; to: string } {
  let from = addMonthsIso(start, -12);
  let to = addMonthsIso(end, 12);
  if (from < min) from = min;
  if (to > max) to = max;
  if (from > to) return { from: min, to: max };
  return { from, to };
}

function downloadText(filename: string, text: string) {
  const url = URL.createObjectURL(new Blob([text], { type: "text/plain;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

function downloadPng(chart: ECharts | null, view: ViewState, monthlyEnd: string | null, asOf: string) {
  if (!chart) return;
  const url = chart.getDataURL({ type: "png", pixelRatio: 2, backgroundColor: "#fff" });
  const image = new Image();
  image.onload = () => {
    const header = 72;
    const canvas = document.createElement("canvas");
    canvas.width = image.width;
    canvas.height = image.height + header * 2;
    const context = canvas.getContext("2d");
    if (!context) return;
    context.fillStyle = "#ffffff";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.fillStyle = "#163a5f";
    context.font = "28px sans-serif";
    const freq = view.rateFreq === "monthly" ? "月均" : "日度";
    context.fillText(`联邦基金有效利率 · ${freq} · ${view.from} 至 ${view.to}`, 24, 40);
    context.font = "20px sans-serif";
    context.fillStyle = "#5c6778";
    context.fillText(`来源 ${view.rateFreq === "monthly" ? "FRED FEDFUNDS" : "H.15 RIFSPFF_N.B"} · 截至 ${view.rateFreq === "monthly" ? monthlyEnd || "暂无" : asOf}`, 24, 72);
    context.drawImage(image, 0, header * 2);
    const link = document.createElement("a");
    link.href = canvas.toDataURL("image/png");
    link.download = `fed-policy-${view.rateFreq}-${view.from}-${view.to}.png`;
    link.click();
  };
  image.src = url;
}
