import { useEffect, useRef } from "react";
import type { DocTab, Meeting, MeetingDocument, PolicyEvent } from "../types";
import { decisionText, docLabel, formatLevel, kindLabel, summaryStatusLabel } from "../lib/format";

export interface MacroRow {
  name: string;
  current: string;
  previous: string;
  change: string;
  period: string;
}

interface Props {
  meeting: Meeting | null;
  event: PolicyEvent | null;
  document: MeetingDocument | null;
  docState: "idle" | "loading" | "error" | "ready";
  tab: DocTab;
  onTab: (tab: DocTab) => void;
  highlight: { paragraph: number | null; quote: string } | null;
  onHighlight: (doc: string, paragraph: number | null, quote: string) => void;
  onBackToSummary: () => void;
  macro: MacroRow[];
  canPrev: boolean;
  canNext: boolean;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onRetry: () => void;
  onOpenMeeting: (id: string) => void;
  linkedMinutesId: string | null;
}

const TABS: Array<{ id: DocTab; label: string }> = [
  { id: "summary", label: "总结" },
  { id: "statement", label: "声明" },
  { id: "minutes", label: "纪要" },
  { id: "other", label: "其他" },
];

export function MeetingDrawer(props: Props) {
  const body = useRef<HTMLDivElement>(null);
  const handlers = useRef(props);
  handlers.current = props;
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const typing = target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.tagName === "SELECT" || target.isContentEditable);
      if (typing) return;
      if (event.key === "ArrowLeft" && handlers.current.canPrev) handlers.current.onPrev();
      if (event.key === "ArrowRight" && handlers.current.canNext) handlers.current.onNext();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  useEffect(() => {
    body.current?.scrollTo({ top: 0 });
  }, [props.meeting?.id, props.event?.id]);
  useEffect(() => {
    if (!props.highlight?.paragraph) return;
    const node = document.getElementById(`para-${props.highlight.paragraph}`);
    node?.scrollIntoView({ block: "center" });
  }, [props.highlight, props.tab, props.document]);

  const meeting = props.meeting;
  const standalone = !meeting ? props.event : null;
  return (
    <aside className="drawer" data-testid="drawer" role="dialog" aria-modal="true" aria-label="会议或政策事件">
      <header className="drawer-bar">
        <button type="button" onClick={props.onPrev} disabled={!props.canPrev}>上一场</button>
        <button type="button" onClick={props.onNext} disabled={!props.canNext}>下一场</button>
        <button type="button" onClick={props.onClose} autoFocus>关闭</button>
      </header>
      <div className="drawer-body" ref={body}>
        {standalone && (
          <>
            <h2>{standalone.date} 政策动作</h2>
            <p>{decisionText(standalone.direction, standalone.delta_bp)}</p>
            <p>{formatLevel(standalone.before)} → {formatLevel(standalone.after)}</p>
            <p>{standalone.note || "这条动作没有匹配到会议。"}</p>
            <p>日期口径：{standalone.date_basis === "announcement" ? "公告日" : "按生效日"}。生效日 {standalone.effective_date || "暂无"}。</p>
            {standalone.source_url && <p><a href={standalone.source_url} target="_blank" rel="noreferrer">打开来源</a></p>}
          </>
        )}
        {meeting && (
          <>
            <p className="kicker">{meeting.start === meeting.end ? meeting.end : `${meeting.start} 至 ${meeting.end}`} · {kindLabel(meeting.kind)}</p>
            <h2>{decisionText(meeting.decision, meeting.delta_bp, meeting.decision_status)}</h2>
            <p>{formatLevel(meeting.before)} → {formatLevel(meeting.after)}</p>
            <p className="meta-line">
              会议结束 {meeting.end} · 公告日 {meeting.announcement_date || "暂无"} · 生效日 {meeting.effective_date || "暂无"}
              {meeting.credibility === "reconstructed" ? " · 历史重建" : ""}
            </p>
            <p>资料：{summaryStatusLabel(meeting.summary_status, meeting.has_summary)}</p>
            <p>{meeting.cycle_tags.map((tag) => tag.label).join(" · ") || (meeting.decision_status === "unverified" ? "未核实，不标为维持。" : "没有周期标签。")}</p>
            {meeting.cycle_tags.some((tag) => tag.id === "cycle_last") && <p>末次为事后确认。</p>}
            {meeting.dissent && (
              <details>
                <summary>投票及反对理由（官方英文，默认收起）</summary>
                <p className="dissent">{meeting.dissent}</p>
              </details>
            )}
            {props.macro.length > 0 && (
              <details>
                <summary>宏观环境 · 历史数据参照</summary>
                <table className="macro">
                  <thead><tr><th>指标</th><th>本次</th><th>上次</th><th>变化</th><th>观测期</th></tr></thead>
                  <tbody>
                    {props.macro.map((row) => (
                      <tr key={row.name}><td>{row.name}</td><td>{row.current}</td><td>{row.previous}</td><td>{row.change}</td><td>{row.period}</td></tr>
                    ))}
                  </tbody>
                </table>
                <p className="meta-line">没有可核验的发布版本日期，因此标为历史数据参照 · 最新修订，不标会前已知。</p>
              </details>
            )}
            <div className="tabs" role="tablist">
              {TABS.map((item) => (
                <button key={item.id} type="button" role="tab" aria-selected={props.tab === item.id} onClick={() => props.onTab(item.id)}>{item.label}</button>
              ))}
            </div>
            {props.docState === "loading" && <p>正在读取文档…</p>}
            {props.docState === "error" && (
              <p>文档请求失败，不是“暂无资料”。<button type="button" onClick={props.onRetry}>重试</button></p>
            )}
            {props.tab === "summary" && (
              <Summary document={props.document} meeting={meeting} onHighlight={props.onHighlight} />
            )}
            {props.tab === "statement" && (
              <Statement document={props.document} meeting={meeting} highlight={props.highlight} onBack={props.onBackToSummary} />
            )}
            {props.tab === "minutes" && (
              <Minutes document={props.document} meeting={meeting} highlight={props.highlight} onBack={props.onBackToSummary} linkedId={props.linkedMinutesId} onOpen={props.onOpenMeeting} />
            )}
            {props.tab === "other" && <Others meeting={meeting} />}
          </>
        )}
      </div>
    </aside>
  );
}

function Summary({ document, meeting, onHighlight }: { document: MeetingDocument | null; meeting: Meeting; onHighlight: Props["onHighlight"] }) {
  const sections = document?.summary?.sections || [];
  if (meeting.summary_status === "excerpt") {
    return (
      <div>
        <p>仅声明摘录。下面是英文原句，不算中文总结。</p>
        {sections.map((section) => (
          <section key={section.heading}>
            <p>{section.text}</p>
            <QuoteList citations={section.citations || []} onHighlight={onHighlight} />
          </section>
        ))}
      </div>
    );
  }
  if (!sections.length || meeting.summary_status === "source_pending") return <p>已有原文，待总结。</p>;
  if (meeting.summary_status === "link_only") return <p>仅官方链接，站内没有可读正文。</p>;
  return (
    <div>
      {meeting.summary_status === "partial" && <p>部分中文总结，关键章节还不齐。</p>}
      {sections.map((section) => (
        <section key={section.heading}>
          <h3>{section.heading}{section.kind === "interpretation" ? "（研究解读）" : "（官方表述）"}</h3>
          <p>{section.text}</p>
          <QuoteList citations={section.citations || []} onHighlight={onHighlight} />
        </section>
      ))}
    </div>
  );
}

function QuoteList({ citations, onHighlight }: { citations: NonNullable<MeetingDocument["summary"]>["sections"][number]["citations"]; onHighlight: Props["onHighlight"] }) {
  const items = citations || [];
  if (!items.length) return null;
  return (
    <ul>
      {items.map((citation, index) => (
        <li key={index}>
          <button type="button" onClick={() => onHighlight(citation.doc, citation.paragraph ?? null, citation.quote)}>
            {docLabel(citation.doc)}
            {citation.paragraph ? ` · 第 ${citation.paragraph} 段` : ""}
            {citation.status ? ` · ${citation.status}` : ""}
          </button>
        </li>
      ))}
    </ul>
  );
}

function Statement({ document, meeting, highlight, onBack }: { document: MeetingDocument | null; meeting: Meeting; highlight: Props["highlight"]; onBack: () => void }) {
  const paragraphs = document?.texts.statement;
  const link = meeting.documents.find((item) => item.type === "statement" && item.url);
  if (paragraphs?.length) {
    return (
      <div>
        {highlight && <button type="button" onClick={onBack}>返回总结</button>}
        {link?.url && <p><a href={link.url} target="_blank" rel="noreferrer">官方声明</a>{link.release_date ? ` · ${link.release_date}` : ""}</p>}
        <Paragraphs paragraphs={paragraphs} highlight={highlight} />
      </div>
    );
  }
  if (link?.url) return <p>已有官方链接，正文尚未导入。<a href={link.url} target="_blank" rel="noreferrer">打开官方声明</a></p>;
  if (meeting.year < 1994) return <p>该时期未发布此类文件。</p>;
  return <p>待核实。</p>;
}

function Minutes(props: { document: MeetingDocument | null; meeting: Meeting; highlight: Props["highlight"]; onBack: () => void; linkedId: string | null; onOpen: (id: string) => void }) {
  if (props.meeting.minutes_note) {
    return (
      <div>
        <p>{props.meeting.minutes_note}</p>
        <p>这次会议没有单独纪要。</p>
        {props.linkedId && <button type="button" onClick={() => props.onOpen(props.linkedId as string)}>打开合并纪要</button>}
      </div>
    );
  }
  const blocks: Array<[string, string[] | undefined]> = [
    ["minutes", props.document?.texts.minutes],
    ["historical_minutes", props.document?.texts.historical_minutes],
    ["policy_actions", props.document?.texts.policy_actions],
  ];
  const present = blocks.filter((entry) => entry[1]?.length);
  if (present.length) {
    return (
      <div>
        {props.highlight && <button type="button" onClick={props.onBack}>返回总结</button>}
        {present.map(([type, paragraphs]) => (
          <section key={type}>
            <h3>{docLabel(type)}</h3>
            <Paragraphs paragraphs={paragraphs || []} highlight={props.highlight} />
          </section>
        ))}
      </div>
    );
  }
  const link = props.meeting.documents.find((item) => item.type === "minutes" && item.url);
  if (link?.url) return <p>已有官方链接，正文尚未导入。{link.release_date ? `发布日 ${link.release_date}。` : ""}<a href={link.url} target="_blank" rel="noreferrer">打开官方纪要</a></p>;
  if (props.meeting.end >= "2026-11-01") return <p>尚未公布。</p>;
  if (props.meeting.year < 1993) return <p>该时期未发布现代纪要。</p>;
  return <p>尚未导入。</p>;
}

function Others({ meeting }: { meeting: Meeting }) {
  const skip = new Set(["statement", "minutes", "historical_minutes", "policy_actions", "discussion_memorandum"]);
  const docs = meeting.documents.filter((item) => !skip.has(item.type) && item.url);
  if (!docs.length) return <p>没有其他已索引档案。</p>;
  return (
    <ul className="doc-links">
      {docs.map((item) => (
        <li key={item.url + item.type}>
          <a href={item.url} target="_blank" rel="noreferrer">{docLabel(item.type)}</a>
          <span>{item.release_date || ""} {item.source}</span>
        </li>
      ))}
    </ul>
  );
}

function Paragraphs({ paragraphs, highlight }: { paragraphs: string[]; highlight: { paragraph: number | null; quote: string } | null }) {
  return (
    <div className="prose">
      {paragraphs.map((paragraph, index) => {
        const number = index + 1;
        const marked = highlight?.paragraph === number;
        return (
          <p key={number} id={`para-${number}`} className={marked ? "is-highlight" : ""}>
            <span>{number}</span>{paragraph}
          </p>
        );
      })}
      {highlight && highlight.paragraph === null && <p>没有定位到原段。原句：{highlight.quote}</p>}
    </div>
  );
}
