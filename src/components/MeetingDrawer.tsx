import { lazy, Suspense } from "react";
import { useEffect, useRef } from "react";
import type { DocTab, Meeting, MeetingDocument, PolicyEvent } from "../types";
import { decisionSentence, decisionText, docLabel, formatLevel, kindLabel } from "../lib/format";
import type { MeetingBrief } from "../lib/brief";
import { assessText } from "../lib/brief";
import { StyledSummary } from "./StyledSummary";
import { highlightForTab, paragraphHighlighted, presentedSummary, styledSummaryFor, type SourceHighlight } from "../lib/styledSummary";

const MeetingReleases = lazy(() => import("./ReleaseTable").then(m => ({ default: m.MeetingReleases })));

export interface MacroRow {
  name: string;
  current: string;
  previous: string;
  change: string;
  period: string;
  observedOn: string | null;
  frequency: string;
}

interface Props {
  meeting: Meeting | null;
  event: PolicyEvent | null;
  document: MeetingDocument | null;
  previousMeeting: Meeting | null;
  previousDocument: MeetingDocument | null;
  docState: "idle" | "loading" | "error" | "ready";
  tab: DocTab;
  onTab: (tab: DocTab) => void;
  highlight: SourceHighlight | null;
  onHighlight: (doc: string, paragraph: number | null, quote: string, paragraphEnd?: number | null) => void;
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
  brief: MeetingBrief | null;
  canPrevTurn: boolean;
  canNextTurn: boolean;
  onPrevTurn: () => void;
  onNextTurn: () => void;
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
    const scroller = body.current?.closest(".drawer");
    if (scroller instanceof HTMLElement) scroller.scrollTo({ top: 0 });
  }, [props.meeting?.id, props.event?.id]);
  useEffect(() => {
    if (props.tab !== "summary") return;
    const scroller = body.current?.closest(".drawer");
    if (scroller instanceof HTMLElement) scroller.scrollTo({ top: 0 });
  }, [props.tab, props.meeting?.id]);
  useEffect(() => {
    if (props.tab !== "statement" && props.tab !== "minutes") return;
    const active = highlightForTab(props.tab, props.highlight);
    const paragraph = active?.paragraph;
    if (!paragraph) return;
    const frame = window.requestAnimationFrame(() => {
      const node = document.getElementById(paragraphId(active.doc, paragraph));
      const scroller = body.current?.closest(".drawer");
      if (!node || !(scroller instanceof HTMLElement)) {
        node?.scrollIntoView({ block: "start" });
        return;
      }
      const bar = scroller.querySelector(".drawer-bar");
      const barHeight = bar instanceof HTMLElement ? bar.getBoundingClientRect().height : 0;
      const top = node.getBoundingClientRect().top - scroller.getBoundingClientRect().top + scroller.scrollTop - barHeight - 12;
      scroller.scrollTo({ top: Math.max(0, top) });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [props.highlight, props.tab, props.document]);

  const meeting = props.meeting;
  const standalone = !meeting ? props.event : null;
  const styled = meeting ? presentedSummary(meeting, props.brief) : null;
  const curatedSummary = props.tab === "summary" && Boolean(styledSummaryFor(meeting?.id));
  const sourceDocument = props.document?.id === meeting?.id ? props.document : null;
  const statementHighlight = highlightForTab("statement", props.highlight);
  const minutesHighlight = highlightForTab("minutes", props.highlight);
  return (
    <aside className="drawer" data-testid="drawer" role="dialog" aria-modal="true" aria-label="会议或政策事件">
      <header className="drawer-bar">
        <button type="button" onClick={props.onPrev} disabled={!props.canPrev}>上一场</button>
        <button type="button" onClick={props.onNext} disabled={!props.canNext}>下一场</button>
        <button type="button" onClick={props.onPrevTurn} disabled={!props.canPrevTurn}>上一拐点</button>
        <button type="button" onClick={props.onNextTurn} disabled={!props.canNextTurn}>下一拐点</button>
        {props.highlight && props.tab !== "summary" && (
          <button type="button" className="back-to-summary" data-testid="back-to-summary" onClick={props.onBackToSummary}>返回总结</button>
        )}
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
            {meeting.kind !== "cancelled" && <Suspense fallback={<p>正在读取会议时点数据…</p>}>
              <MeetingReleases key={meeting.id} meeting={meeting} />
            </Suspense>}
            <p className="kicker">{meeting.start === meeting.end ? meeting.end : `${meeting.start} 至 ${meeting.end}`} · {kindLabel(meeting.kind)}</p>
            {props.tab !== "summary" && <h2>{decisionSentence(meeting.decision, meeting.delta_bp, meeting.before, meeting.after, meeting.decision_status)}</h2>}
            <div className="tabs" role="tablist">
              {TABS.map((item) => (
                <button key={item.id} type="button" role="tab" aria-selected={props.tab === item.id} onClick={() => props.onTab(item.id)}>{item.label}</button>
              ))}
            </div>
            {!curatedSummary && props.docState === "loading" && <p>正在读取文档…</p>}
            {!curatedSummary && props.docState === "error" && (
              <p>文档请求失败，不是“暂无资料”。<button type="button" onClick={props.onRetry}>重试</button></p>
            )}
            {props.tab === "summary" && (curatedSummary || props.docState === "ready") && (
              styled
                ? <StyledSummary summary={styled} document={sourceDocument} meeting={meeting} previousMeeting={props.previousMeeting} previousDocument={props.previousDocument} onHighlight={props.onHighlight} />
                : <Summary brief={props.brief} onHighlight={props.onHighlight} />
            )}
            {props.tab === "statement" && (
              <Statement document={props.document} meeting={meeting} highlight={statementHighlight} />
            )}
            {props.tab === "minutes" && (
              <Minutes document={props.document} meeting={meeting} highlight={minutesHighlight} linkedId={props.linkedMinutesId} onOpen={props.onOpenMeeting} />
            )}
            {props.tab === "summary" && !styled && props.macro.length > 0 && (
              <details>
                <summary>事后数据对照</summary>
                <table className="macro">
                  <thead><tr><th>指标</th><th>本次</th><th>上次</th><th>变化</th><th>观测期</th></tr></thead>
                  <tbody>
                    {props.macro.map((row) => (
                      <tr key={row.name}><td>{row.name}</td><td>{row.current}</td><td>{row.previous}</td><td>{row.change}</td><td>{row.period}</td></tr>
                    ))}
                  </tbody>
                </table>
                <p className="meta-line">本表使用最新修订值，会前读数见上方会议时点表。</p>
              </details>
            )}
            {props.tab === "other" && <Others meeting={meeting} />}
          </>
        )}
      </div>
    </aside>
  );
}

function Summary({ brief, onHighlight }: { brief: MeetingBrief | null; onHighlight: Props["onHighlight"] }) {
  if (!brief) return <p>没有可核对的原文。</p>;
  return (
    <div data-testid="brief">
      {[brief.decision, brief.reasons, brief.macro, brief.dissent].map((part) => (
        <section key={part.title}>
          <h3>{part.title}</h3>
          {part.lines.map((line) => (
            <p key={line.text}>{line.text}</p>
          ))}
          {part.lines.some(line => line.citations.length > 0) && <details>
            <summary>查看依据</summary>
            <QuoteList citations={part.lines.flatMap(line => line.citations).filter((c,i,all) => all.findIndex(other => other.doc === c.doc && other.paragraph === c.paragraph) === i)} onHighlight={onHighlight} />
          </details>}
          {!part.lines.length && <p className="meta-line">{part.pending || "暂无已核验证据"}</p>}
          {part.pending && part.lines.length > 0 && <p className="meta-line">{part.pending}</p>}
        </section>
      ))}
      <p className="meta-line">{brief.basis}</p>
    </div>
  );
}

function QuoteList({ citations, onHighlight }: { citations: MeetingBrief["decision"]["lines"][number]["citations"]; onHighlight: Props["onHighlight"] }) {
  if (!citations.length) return null;
  return (
    <ul>
      {citations.map((citation, index) => (
        <li key={`${citation.doc}-${citation.paragraph}-${index}`}>
          <button type="button" onClick={() => onHighlight(citation.doc, citation.paragraph ?? null, citation.quote)}>
            {docLabel(citation.doc)}
            {citation.paragraph ? ` · 第 ${citation.paragraph} 段` : ""}
          </button>
        </li>
      ))}
    </ul>
  );
}

function Statement({ document, meeting, highlight }: { document: MeetingDocument | null; meeting: Meeting; highlight: Props["highlight"] }) {
  const checked = assessText(document?.texts.statement);
  const paragraphs = checked.status === "ok" ? checked.paragraphs : undefined;
  if (checked.status === "error_page" || checked.status === "html") return <p>声明文本核验失败，已从摘要和正文中撤下。</p>;
  const link = meeting.documents.find((item) => item.type === "statement" && item.url);
  if (paragraphs?.length) {
    return (
      <div>
        {link?.url && <p><a href={link.url} target="_blank" rel="noreferrer">官方声明</a>{link.release_date ? ` · ${link.release_date}` : ""}</p>}
        <Paragraphs paragraphs={paragraphs} highlight={highlight} />
      </div>
    );
  }
  if (link?.url) return <p>已有官方链接，正文尚未导入。<a href={link.url} target="_blank" rel="noreferrer">打开官方声明</a></p>;
  if (meeting.year < 1994) return <p>该时期未发布此类文件。</p>;
  return <p>待核实。</p>;
}

function Minutes(props: { document: MeetingDocument | null; meeting: Meeting; highlight: Props["highlight"]; linkedId: string | null; onOpen: (id: string) => void }) {
  if (props.meeting.minutes_status === "unpublished") return <p>纪要尚未公布。会议日期不是纪要发布日。</p>;
  const checked = assessText(props.document?.texts.minutes);
  if (checked.status === "error_page" || checked.status === "html") return <p>纪要文本核验失败，不作为正文，也不进入摘要。</p>;
  if (props.meeting.minutes_note) {
    return (
      <div>
        <p>{props.meeting.minutes_note}</p>
        <p>这次会议没有单独纪要。</p>
        {props.linkedId && <button type="button" onClick={() => props.onOpen(props.linkedId as string)}>打开合并纪要</button>}
      </div>
    );
  }
  const historical = assessText(props.document?.texts.historical_minutes);
  const actions = assessText(props.document?.texts.policy_actions);
  const blocks: Array<[string, string[] | undefined]> = [
    ["minutes", checked.status === "ok" ? checked.paragraphs : undefined],
    ["historical_minutes", historical.status === "ok" ? historical.paragraphs : undefined],
    ["policy_actions", actions.status === "ok" ? actions.paragraphs : undefined],
  ];
  const present = blocks.filter((entry) => entry[1]?.length);
  if (present.length) {
    return (
      <div>
        {present.map(([type, paragraphs]) => (
          <section key={type}>
            <h3>{docLabel(type)}</h3>
            <Paragraphs doc={type} paragraphs={paragraphs || []} highlight={props.highlight?.doc === type ? props.highlight : null} />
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

function paragraphId(doc: string, number: number): string {
  return doc === "statement" || doc === "minutes" ? `para-${number}` : `para-${doc}-${number}`;
}

function Paragraphs({ doc = "statement", paragraphs, highlight }: { doc?: string; paragraphs: string[]; highlight: SourceHighlight | null }) {
  return (
    <div className="prose">
      {paragraphs.map((paragraph, index) => {
        const number = index + 1;
        const marked = paragraphHighlighted(highlight, number);
        return (
          <p key={number} id={paragraphId(doc, number)} className={marked ? "is-highlight" : ""}>
            <span>{number}</span>{paragraph}
          </p>
        );
      })}
      {highlight && highlight.paragraph === null && <p>没有定位到原段。原句：{highlight.quote}</p>}
    </div>
  );
}
