import type { Meeting, MeetingDocument } from "../types";
import type { MeetingBrief } from "./brief";
import { assessText } from "./brief";
import { formatLevel } from "./format";
import { CURATED_SUMMARIES } from "./curatedSummaries";
import premeetingMacro from "../../public/data/premeeting-macro.json";

/**
 * Curated summaries for the meeting drawer. A meeting listed here uses this
 * layout; every other meeting keeps the generated brief.
 *
 * The statement is the source for the formal judgment and the vote. Minutes can
 * add the policy tradeoff and should name their release date. The press
 * conference can add the Chair's explanation. A meeting that only has minutes
 * can cite the minutes directly. A specific cut size, a member's view, or the
 * effect of financial conditions each needs a supporting passage. Formal
 * dissents are the recorded vote, not participants who preferred another option
 * during discussion. A missing vote count is shown as 未披露.
 */

export type SummaryDocument = "statement" | "minutes" | "historical_minutes" | "policy_actions" | "press_conference" | "transcript";

export interface TextSource {
  doc: SummaryDocument;
  /** Inclusive 1-based range in the cleaned in-site text. */
  paragraphs?: { start: number; end: number };
  /** Visible label. Name the release date when the source is the minutes. */
  label: string;
  /** Visible locator, such as "第 1–3 段". */
  locator?: string;
  officialUrl: string;
  /**
   * Opening words on the official page. The Federal Reserve statement has no
   * paragraph anchors, so the external fallback uses a text fragment.
   */
  officialTextStart?: string;
}

export interface SourcedPassage {
  text: string;
  source: TextSource | null;
}

export interface FormalDissent {
  name: string;
  /** The alternative the member voted for. */
  alternative: string;
  /** Reason disclosed in the statement or minutes. Empty when none was published. */
  reason: string;
  source: TextSource | null;
}

export interface StyledMeetingSummary {
  meetingId: string;
  decision: { text: string; label?: string };
  reasons: {
    judgment: string;
    /** The explanation is visible without another click when this is true. */
    expanded: boolean;
    passages: SourcedPassage[];
  };
  macro: {
    subtitle: string;
    /** 上次 and 变化 stay empty when the prior pre-meeting print is not verified. */
    rows: Array<{
      name: string;
      period: string;
      current: string;
      previous: string;
      change: string;
      releasedOn: string;
      releaseUrl: string;
    }>;
  };
  vote: {
    yes: number | null;
    no: number | null;
    note?: string;
    source: TextSource | null;
    dissents: FormalDissent[];
  };
}

export interface SourceHighlight {
  doc: string;
  paragraph: number | null;
  paragraphEnd: number | null;
  quote: string;
}

export type ResolvedSource =
  | { kind: "in-site"; doc: string; start: number; end: number }
  | { kind: "external"; url: string };

const PARAGRAPH_DOCS = new Set<string>(["statement", "minutes", "historical_minutes", "policy_actions"]);

export function styledSummaryFor(meetingId: string | null | undefined): StyledMeetingSummary | null {
  if (!meetingId) return null;
  return CURATED_SUMMARIES.get(meetingId) ?? null;
}

export function inSiteParagraphs(document: MeetingDocument | null | undefined, doc: string): number {
  if (!PARAGRAPH_DOCS.has(doc)) return 0;
  const checked = assessText(document?.texts[doc]);
  return checked.status === "ok" ? checked.paragraphs.length : 0;
}

export function officialLocation(source: TextSource): string {
  if (!source.officialTextStart) return source.officialUrl;
  const separator = source.officialUrl.includes("#") ? "" : "#";
  return `${source.officialUrl}${separator}:~:text=${encodeURIComponent(source.officialTextStart)}`;
}

export function resolveSource(source: TextSource, paragraphCount: number): ResolvedSource {
  const range = source.paragraphs;
  if (
    range
    && PARAGRAPH_DOCS.has(source.doc)
    && range.start >= 1
    && range.end >= range.start
    && paragraphCount >= range.end
  ) {
    return { kind: "in-site", doc: source.doc, start: range.start, end: range.end };
  }
  return { kind: "external", url: officialLocation(source) };
}

export function paragraphHighlighted(
  highlight: { paragraph: number | null; paragraphEnd: number | null } | null,
  number: number,
): boolean {
  if (!highlight || highlight.paragraph == null || highlight.paragraphEnd == null) return false;
  const start = Math.min(highlight.paragraph, highlight.paragraphEnd);
  const end = Math.max(highlight.paragraph, highlight.paragraphEnd);
  return number >= start && number <= end;
}

export function highlightForTab(tab: "statement" | "minutes", highlight: SourceHighlight | null): SourceHighlight | null {
  if (!highlight) return null;
  const minutes = highlight.doc === "minutes" || highlight.doc === "historical_minutes" || highlight.doc === "policy_actions";
  if (tab === "minutes") return minutes ? highlight : null;
  return minutes ? null : highlight;
}

export function releaseDayLabel(iso: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!match) return iso;
  return `${Number(match[2])} 月 ${Number(match[3])} 日`;
}

export function isPolicyMeeting(meeting: Meeting): boolean {
  if (meeting.kind === "cancelled" || meeting.id === "2020-03-19" || meeting.id === "2020-08-27" || meeting.id === "2025-08-22") {
    return false;
  }
  return meeting.kind === "scheduled" || meeting.kind === "unscheduled" || meeting.id === "2020-03-23" || meeting.id === "2020-03-31";
}

export function presentedSummary(meeting: Meeting, brief: MeetingBrief | null): StyledMeetingSummary | null {
  const curated = styledSummaryFor(meeting.id);
  let summary: StyledMeetingSummary | null = curated
    ? {
        ...curated,
        macro: { ...curated.macro, rows: curated.macro.rows.map((row) => ({ ...row })) },
        reasons: { ...curated.reasons, passages: curated.reasons.passages.map((passage) => ({ ...passage })) },
      }
    : null;
  if (!summary && isPolicyMeeting(meeting) && brief) summary = summaryFromBrief(meeting, brief);
  if (!summary) return null;
  const rows = (premeetingMacro as { meetings: Record<string, StyledMeetingSummary["macro"]["rows"]> }).meetings[meeting.id];
  if (rows && !curated) summary.macro = { ...summary.macro, rows };
  return summary;
}

function summaryFromBrief(meeting: Meeting, brief: MeetingBrief): StyledMeetingSummary {
  const tally = brief.dissent.lines[0]?.text.match(/(\d+)\s*票赞成、(\d+)\s*票反对/);
  const voteSource = tally ? citationSource(meeting, brief.dissent.lines[0]?.citations[0]) : null;
  const reasonLines = brief.reasons.lines;
  return {
    meetingId: meeting.id,
    decision: { text: policyDecisionText(meeting) },
    reasons: {
      judgment: reasonLines[0]?.text || "",
      expanded: true,
      passages: reasonLines.slice(1).map((line) => ({
        text: line.text,
        source: citationSource(meeting, line.citations[0]),
      })).concat(reasonLines[0]?.citations[0] && reasonLines.length === 1
        ? [{ text: "", source: citationSource(meeting, reasonLines[0].citations[0]) }]
        : []),
    },
    macro: {
      subtitle: `截至 ${decisionDateLabel(meeting.end)} 决策时，最近一次公布的数值`,
      rows: ["核心 PCE 同比", "失业率", "新增非农就业"].map((name) => ({
        name,
        period: "",
        current: "",
        previous: "",
        change: "",
        releasedOn: "",
        releaseUrl: "",
      })),
    },
    vote: tally
      ? {
          yes: Number(tally[1]),
          no: Number(tally[2]),
          source: voteSource,
          dissents: brief.dissent.lines.slice(1).map((line) => ({
            name: line.text,
            alternative: "",
            reason: "",
            source: citationSource(meeting, line.citations[0]),
          })),
        }
      : { yes: null, no: null, source: null, dissents: [] },
  };
}

export function policyDecisionText(meeting: Meeting): string {
  if (meeting.decision_status !== "verified") return "";
  if (meeting.decision === "hold") {
    const level = meeting.after || meeting.before;
    return level ? `维持 ${formatLevel(level)} 不变` : "维持利率不变";
  }
  if (meeting.decision !== "hike" && meeting.decision !== "cut") return "";
  const verb = meeting.decision === "hike" ? "加息" : "降息";
  const size = meeting.delta_bp == null ? "" : `${formatSize(meeting.delta_bp)} 个基点`;
  const target = meeting.after ? formatLevel(meeting.after) : "";
  if (size && target) return `${verb} ${size}至 ${target}`;
  if (size) return `${verb} ${size}`;
  if (target) return `${verb}至 ${target}`;
  return verb;
}

function formatSize(delta: number): string {
  const magnitude = Math.abs(delta);
  return Number.isInteger(magnitude) ? String(magnitude) : String(magnitude);
}

function decisionDateLabel(iso: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!match) return iso;
  return `${Number(match[1])} 年 ${Number(match[2])} 月 ${Number(match[3])} 日`;
}

function citationSource(meeting: Meeting, citation: { doc: string; paragraph?: number | null } | undefined): TextSource | null {
  if (!citation) return null;
  const doc = meeting.documents.find((item) => item.type === citation.doc && item.url);
  const released = doc?.release_date ? releaseDayLabel(doc.release_date) : "";
  const kind = citation.doc === "minutes" || citation.doc === "historical_minutes" ? "纪要" : "声明";
  const paragraph = citation.paragraph ?? null;
  const allowed = ["statement", "minutes", "historical_minutes", "policy_actions", "press_conference"];
  return {
    doc: (allowed.includes(citation.doc) ? citation.doc : "statement") as SummaryDocument,
    paragraphs: paragraph ? { start: paragraph, end: paragraph } : undefined,
    label: released ? `${released}${kind}` : kind,
    locator: paragraph ? `第 ${paragraph} 段` : undefined,
    officialUrl: doc?.url || meeting.source_url,
  };
}

export function sourceCaption(source: TextSource): string {
  return source.locator ? `${source.label} · ${source.locator}` : source.label;
}

export function styledSummaryMarkdown(meeting: Meeting, summary: StyledMeetingSummary): string {
  const lines = [`# ${meeting.end} ${meeting.title}`, "", `## ${summary.decision.label || "利率决议"}`, "", summary.decision.text, "", "## 投票", ""];
  if (summary.vote.yes === null || summary.vote.no === null) lines.push(summary.vote.note || "未披露", "");
  else lines.push(`${summary.vote.yes} 票赞成 · ${summary.vote.no} 票反对`, "");
  if (summary.vote.source) lines.push(sourceCaption(summary.vote.source), summary.vote.source.officialUrl, "");
  lines.push("## 异议", "");
  if (summary.vote.yes === null || summary.vote.no === null) lines.push(summary.vote.note || "未披露", "");
  else if (!summary.vote.dissents.length) lines.push("无。全票通过。", "");
  for (const dissent of summary.vote.dissents) {
    lines.push(`- ${dissent.name}：${dissent.alternative}${dissent.reason ? `。${dissent.reason}` : ""}`);
  }
  lines.push("", "## 决策理由", "", summary.reasons.judgment, "");
  for (const passage of summary.reasons.passages) {
    lines.push(passage.text, "");
    if (passage.source) lines.push(sourceCaption(passage.source), passage.source.officialUrl, "");
  }
  lines.push("## 会前宏观数据", "", summary.macro.subtitle, "", "| 指标 / 统计期 | 本次 | 上次 | 变化 | 发布日期 |", "|---|---:|---:|---:|---|");
  for (const row of summary.macro.rows) {
    const period = row.period ? `${row.name} ${row.period}` : row.name;
    lines.push(`| ${period} | ${row.current} | ${row.previous} | ${row.change} | ${row.releasedOn} ${row.releaseUrl} |`);
  }
  lines.push("");
  return lines.join("\n");
}
