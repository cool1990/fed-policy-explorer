import { assessText } from "./brief";
import type { Meeting, MeetingDocument } from "../types";

export interface DiffPart {
  kind: "same" | "added" | "removed";
  text: string;
}

const SKIP = /^(For media inquiries|Implementation Note)/i;

export function statementParagraphs(document: MeetingDocument | null | undefined): string[] {
  const checked = assessText(document?.texts.statement);
  if (checked.status !== "ok") return [];
  return checked.paragraphs.filter((paragraph) => !SKIP.test(paragraph));
}

export function diffWords(previous: string, current: string): DiffPart[] {
  const left = tokenize(previous);
  const right = tokenize(current);
  const rows = left.length + 1;
  const cols = right.length + 1;
  const table = Array.from({ length: rows }, () => new Array<number>(cols).fill(0));
  for (let i = left.length - 1; i >= 0; i -= 1) {
    for (let j = right.length - 1; j >= 0; j -= 1) {
      table[i][j] = left[i] === right[j] ? table[i + 1][j + 1] + 1 : Math.max(table[i + 1][j], table[i][j + 1]);
    }
  }
  const parts: DiffPart[] = [];
  let i = 0;
  let j = 0;
  while (i < left.length && j < right.length) {
    if (left[i] === right[j]) {
      pushPart(parts, "same", left[i]);
      i += 1;
      j += 1;
    } else if (table[i + 1][j] >= table[i][j + 1]) {
      pushPart(parts, "removed", left[i]);
      i += 1;
    } else {
      pushPart(parts, "added", right[j]);
      j += 1;
    }
  }
  while (i < left.length) {
    pushPart(parts, "removed", left[i]);
    i += 1;
  }
  while (j < right.length) {
    pushPart(parts, "added", right[j]);
    j += 1;
  }
  return parts;
}

export function alignParagraphs(previous: string[], current: string[]): Array<{ previous: string; current: string }> {
  const rows = previous.length + 1;
  const cols = current.length + 1;
  const table = Array.from({ length: rows }, () => new Array<number>(cols).fill(0));
  for (let i = previous.length - 1; i >= 0; i -= 1) {
    for (let j = current.length - 1; j >= 0; j -= 1) {
      table[i][j] = sameTopic(previous[i], current[j]) ? table[i + 1][j + 1] + 1 : Math.max(table[i + 1][j], table[i][j + 1]);
    }
  }
  const aligned: Array<{ previous: string; current: string }> = [];
  let i = 0;
  let j = 0;
  while (i < previous.length && j < current.length) {
    if (sameTopic(previous[i], current[j])) {
      aligned.push({ previous: previous[i], current: current[j] });
      i += 1;
      j += 1;
    } else if (table[i + 1][j] >= table[i][j + 1]) {
      aligned.push({ previous: previous[i], current: "" });
      i += 1;
    } else {
      aligned.push({ previous: "", current: current[j] });
      j += 1;
    }
  }
  while (i < previous.length) {
    aligned.push({ previous: previous[i], current: "" });
    i += 1;
  }
  while (j < current.length) {
    aligned.push({ previous: "", current: current[j] });
    j += 1;
  }
  return aligned;
}

export function statementChangeNotes(
  previous: Meeting | null,
  current: Meeting,
  previousParagraphs: string[],
  currentParagraphs: string[],
): string[] {
  if (!previous || !previousParagraphs.length || !currentParagraphs.length) return [];
  const notes: string[] = [];
  const decision = decisionChange(previous, current);
  if (decision) notes.push(decision);
  const aligned = alignParagraphs(previousParagraphs, currentParagraphs);
  const unchanged = aligned.filter((row) => row.previous && row.previous === row.current && /Economic activity|Job gains|unemployment/i.test(row.current));
  if (unchanged.length) notes.push("经济活动与就业评估段落未改。");
  for (const row of aligned) {
    if (row.previous === row.current) continue;
    if (/Inflation remains/i.test(row.previous) || /Inflation remains/i.test(row.current)) {
      notes.push(inflationNote(row.previous, row.current));
      continue;
    }
    if (/approved the following statement/i.test(row.previous) || /approved the following statement/i.test(row.current)) {
      notes.push(voteNote(row.previous, row.current));
      continue;
    }
    if (/Voting against/i.test(row.previous) && !row.current) {
      notes.push("上次声明中的反对意见段落本次不再出现。");
      continue;
    }
    if (!row.previous && /Voting against/i.test(row.current)) {
      notes.push("本次声明新增反对意见段落。");
      continue;
    }
    if (/decided to/i.test(row.previous) || /decided to/i.test(row.current)) continue;
    if (row.previous || row.current) notes.push("另有声明段落改动，见逐句对比。");
  }
  return unique(notes);
}

function decisionChange(previous: Meeting, current: Meeting): string {
  const before = actionLabel(previous);
  const after = actionLabel(current);
  if (!before || !after) return "";
  if (before === after) return `利率决定与上次相同：${after}。`;
  return `利率决定由${before}改为${after}。`;
}

function actionLabel(meeting: Meeting): string {
  const range = meeting.after ? formatRange(meeting.after.lower, meeting.after.upper) : "";
  if (meeting.decision === "hike" && meeting.delta_bp) return `加息 ${meeting.delta_bp} 个基点${range ? `，目标区间为 ${range}` : ""}`;
  if (meeting.decision === "cut" && meeting.delta_bp) return `降息 ${meeting.delta_bp} 个基点${range ? `，目标区间为 ${range}` : ""}`;
  if (meeting.decision === "hold") return range ? `维持利率在 ${range}` : "维持利率不变";
  return "";
}

function formatRange(lower: number, upper: number): string {
  const text = (value: number) => value.toFixed(2);
  return Math.abs(lower - upper) < 1e-9 ? `${text(lower)}%` : `${text(lower)}%–${text(upper)}%`;
}

function inflationNote(previous: string, current: string): string {
  if (/accumulation of more information/i.test(previous) && /Today's policy action will help support/i.test(current)) {
    return "通胀段删去“积累更多信息以判断合适的政策立场”，改为本次行动将有助于通胀及时回到 2% 目标。";
  }
  if (!previous) return "本次声明新增通胀评估段落。";
  if (!current) return "本次声明删去上次的通胀评估段落。";
  return "通胀评估段落有改写，见逐句对比。";
}

function voteNote(previous: string, current: string): string {
  const before = voteFromText(previous);
  const after = voteFromText(current);
  if (before && after) return `表决由 ${before} 改为 ${after}。`;
  return "声明开头的表决结果有改动。";
}

function voteFromText(text: string): string {
  const match = text.match(/(\d+)\s*[–-]\s*(\d+)\s+vote/i);
  return match ? `${match[1]} 比 ${match[2]}` : "";
}

function sameTopic(previous: string, current: string): boolean {
  return paragraphTopic(previous) === paragraphTopic(current);
}

function paragraphTopic(text: string): string {
  if (/approved the following statement/i.test(text)) return "vote";
  if (/decided to/i.test(text)) return "decision";
  if (/Economic activity/i.test(text)) return "activity";
  if (/Inflation remains/i.test(text)) return "inflation";
  if (/Voting against/i.test(text)) return "dissent";
  return text;
}

function tokenize(text: string): string[] {
  return text.split(/(\s+)/).filter((part) => part.length > 0);
}

function pushPart(parts: DiffPart[], kind: DiffPart["kind"], text: string) {
  const last = parts[parts.length - 1];
  if (last && last.kind === kind) last.text += text;
  else parts.push({ kind, text });
}

function unique(notes: string[]): string[] {
  return notes.filter((note, index) => note && notes.indexOf(note) === index);
}
