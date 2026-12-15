import type { Meeting, MeetingDocument } from "../types";
import { docLabel } from "./format";

export interface CsvObservation {
  seriesId: string;
  date: string;
  frequency: string;
  value: number | null;
  unit: string;
  source: string;
  note: string;
}

export function toCsv(rows: CsvObservation[]): string {
  const header = ["series_id", "observation_date", "frequency", "value", "unit", "source", "version_note"];
  const body = rows.map((row) =>
    [row.seriesId, row.date, row.frequency, row.value === null ? "" : String(row.value), row.unit, row.source, row.note]
      .map(csvCell)
      .join(","),
  );
  return [header.join(","), ...body].join("\n");
}

function csvCell(value: string): string {
  if (/[",\n]/.test(value)) return `"${value.replaceAll("\"", "\"\"")}"`;
  return value;
}

export function observationsInWindow(
  points: [string, number | null][],
  from: string,
  to: string,
  meta: Omit<CsvObservation, "date" | "value">,
): CsvObservation[] {
  return points
    .filter((point) => point[0] >= from && point[0] <= to)
    .map(([date, value]) => ({ ...meta, date, value }));
}

export function meetingMarkdown(meeting: Meeting, document: MeetingDocument | null): string {
  const lines = [
    `# ${meeting.end} ${meeting.title}`,
    "",
    `- 决策：${meeting.decision || "未核实"} ${meeting.delta_bp ?? ""}`,
    `- 公告日：${meeting.announcement_date || "暂无"}`,
    `- 生效日：${meeting.effective_date || "暂无"}`,
    `- 来源：${meeting.source_url || ""}`,
    "",
  ];
  for (const section of document?.summary?.sections || []) {
    lines.push(`## ${section.heading}`, "", section.text, "");
    for (const citation of section.citations || []) {
      const place = citation.paragraph ? `第 ${citation.paragraph} 段` : "段落未定位";
      lines.push(`> ${docLabel(citation.doc)} · ${place}：${citation.quote}`);
    }
    lines.push("");
  }
  const statement = meeting.documents.find((item) => item.type === "statement" && item.url);
  const minutes = meeting.documents.find((item) => item.type === "minutes" && item.url);
  if (statement) lines.push(`- 声明：${statement.url}`);
  if (minutes) lines.push(`- 纪要：${minutes.url}${minutes.release_date ? `（${minutes.release_date}）` : ""}`);
  return lines.join("\n");
}
