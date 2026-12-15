import { useEffect, useRef, useState } from "react";
import type { Meeting, MeetingDocument, PolicyEvent } from "../types";
import { decisionLabel, docLabel, formatBp, formatLevel, kindLabel } from "../lib/format";

interface Props {
  meeting: Meeting | null;
  event: PolicyEvent | null;
  document: MeetingDocument | null;
  docState: "idle" | "loading" | "error" | "ready";
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onRetry: () => void;
}

const TABS = ["总结", "声明", "纪要", "其他"] as const;

export function MeetingDrawer(props: Props) {
  const [tab, setTab] = useState<(typeof TABS)[number]>("总结");
  const handlers = useRef(props);
  handlers.current = props;
  useEffect(() => {
    setTab("总结");
  }, [props.meeting?.id, props.event?.id]);
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") handlers.current.onClose();
      if (event.key === "ArrowLeft") handlers.current.onPrev();
      if (event.key === "ArrowRight") handlers.current.onNext();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const meeting = props.meeting;
  const standalone = !meeting ? props.event : null;
  return (
    <aside className="drawer" data-testid="drawer" role="dialog" aria-modal="true" aria-label="会议或政策事件">
      <header className="drawer-bar">
        <button type="button" onClick={props.onPrev}>上一场</button>
        <button type="button" onClick={props.onNext}>下一场</button>
        <button type="button" onClick={props.onClose} autoFocus>关闭</button>
      </header>
      {standalone && (
        <div className="drawer-body">
          <h2>{standalone.date} 政策动作</h2>
          <p>{decisionLabel(standalone.direction)} {formatBp(standalone.delta_bp)}</p>
          <p>{formatLevel(standalone.before)} → {formatLevel(standalone.after)}</p>
          <p>{standalone.note || "这条动作没有匹配到会议。"}</p>
          <p>日期口径：{standalone.date_basis === "announcement" ? "公告日" : "按生效日"}。生效日 {standalone.effective_date || "暂无"}。</p>
          {standalone.source_url && <p><a href={standalone.source_url} target="_blank" rel="noreferrer">打开来源</a></p>}
        </div>
      )}
      {meeting && (
        <div className="drawer-body">
          <p className="kicker">{meeting.start === meeting.end ? meeting.end : `${meeting.start} 至 ${meeting.end}`} · {kindLabel(meeting.kind)}</p>
          <h2>{decisionLabel(meeting.decision, meeting.decision_status)} {meeting.decision === "hold" || meeting.decision === "hike" || meeting.decision === "cut" ? formatBp(meeting.delta_bp) : ""}</h2>
          <p>{formatLevel(meeting.before)} → {formatLevel(meeting.after)}</p>
          <p className="meta-line">
            公告日 {meeting.announcement_date || "暂无"} · 生效日 {meeting.effective_date || "暂无"}
            {meeting.credibility === "reconstructed" ? " · 历史重建" : ""}
          </p>
          <p>{meeting.cycle_tags.map((tag) => tag.label).join(" · ") || (meeting.decision_status === "unverified" ? "未核实，不标为维持。" : "没有周期标签。")}</p>
          {meeting.cycle_tags.some((tag) => tag.id === "cycle_last") && <p>末次为事后确认。</p>}
          {meeting.dissent && <p className="dissent">{meeting.dissent}</p>}
          <div className="tabs" role="tablist">
            {TABS.map((item) => (
              <button key={item} type="button" role="tab" aria-selected={tab === item} onClick={() => setTab(item)}>{item}</button>
            ))}
          </div>
          {props.docState === "loading" && <p>正在读取文档…</p>}
          {props.docState === "error" && (
            <p>文档加载失败。<button type="button" onClick={props.onRetry}>重试</button></p>
          )}
          {tab === "总结" && <Summary document={props.document} meeting={meeting} />}
          {tab === "声明" && <Statement document={props.document} meeting={meeting} />}
          {tab === "纪要" && <Minutes document={props.document} meeting={meeting} />}
          {tab === "其他" && <Others meeting={meeting} />}
        </div>
      )}
    </aside>
  );
}

function Summary({ document, meeting }: { document: MeetingDocument | null; meeting: Meeting }) {
  const sections = document?.summary?.sections || [];
  if (!sections.length) return <p>尚未导入中文总结。</p>;
  return (
    <div>
      {sections.map((section) => (
        <section key={section.heading}>
          <h3>{section.heading}{section.kind === "interpretation" ? "（研究解读）" : "（官方表述）"}</h3>
          <p>{section.text}</p>
          <ul>
            {(section.citations || []).map((citation, index) => (
              <li key={index}>
                {docLabel(citation.doc)}
                {citation.paragraph ? ` · 第 ${citation.paragraph} 段` : ""}
                {citation.status ? ` · ${citation.status}` : ""}
              </li>
            ))}
          </ul>
        </section>
      ))}
      {!meeting.has_summary && <p>这是从声明决定句抽出的摘录。</p>}
    </div>
  );
}

function Statement({ document, meeting }: { document: MeetingDocument | null; meeting: Meeting }) {
  const paragraphs = document?.texts.statement;
  const link = meeting.documents.find((item) => item.type === "statement" && item.url.endsWith(".htm")) || meeting.documents.find((item) => item.type === "statement");
  if (paragraphs?.length) return <Paragraphs paragraphs={paragraphs} />;
  if (link?.url) return <p>尚未导入全文。<a href={link.url} target="_blank" rel="noreferrer">打开官方声明</a></p>;
  if (meeting.year < 1994) return <p>该时期未发布此类文件。</p>;
  return <p>待核实。</p>;
}

function Minutes({ document, meeting }: { document: MeetingDocument | null; meeting: Meeting }) {
  const blocks: Array<[string, string[] | undefined]> = [
    ["minutes", document?.texts.minutes],
    ["historical_minutes", document?.texts.historical_minutes],
    ["policy_actions", document?.texts.policy_actions],
    ["discussion_memorandum", document?.texts.discussion_memorandum],
  ];
  const present = blocks.filter((entry) => entry[1]?.length);
  if (meeting.minutes_note) {
    return (
      <div>
        <p>{meeting.minutes_note}</p>
        <p>这次临时会议没有单独纪要，相关内容并入所指向的那次会议纪要。</p>
      </div>
    );
  }
  if (present.length) {
    return (
      <div>
        {present.map(([type, paragraphs]) => (
          <section key={type}>
            <h3>{docLabel(type)}</h3>
            <Paragraphs paragraphs={paragraphs || []} />
          </section>
        ))}
      </div>
    );
  }
  const link = meeting.documents.find((item) => item.type === "minutes" && item.url);
  if (link?.url) {
    const released = link.release_date ? `发布日 ${link.release_date}。` : "";
    return <p>尚未导入全文。{released}<a href={link.url} target="_blank" rel="noreferrer">打开官方纪要</a></p>;
  }
  if (meeting.year >= 1993 && meeting.end >= "2026-11-01") return <p>尚未公布。</p>;
  if (meeting.year < 1993) return <p>该时期未发布现代纪要。历史纪要或政策行动记录若已列入档案，会出现在这里。</p>;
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

function Paragraphs({ paragraphs }: { paragraphs: string[] }) {
  return (
    <div className="prose">
      {paragraphs.map((paragraph, index) => (
        <p key={index}><span>{index + 1}</span>{paragraph}</p>
      ))}
    </div>
  );
}
