import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { buildBrief } from "../src/lib/brief";
import type { Meeting, MeetingDocument } from "../src/types";

const meetings = JSON.parse(readFileSync("public/data/meetings.json", "utf8")) as Meeting[];
const counts: Record<string, number> = {};
const years: Record<string, Record<string, number>> = {};
const samples: string[] = [];

for (const meeting of meetings) {
  const path = `public/data/docs/${meeting.id}.json`;
  const year = String(meeting.year);
  const bucket = years[year] || (years[year] = { meetings: 0, complete: 0, partial: 0, excerpt: 0, source_pending: 0, link_only: 0, unpublished: 0, verification_failed: 0 });
  bucket.meetings += 1;
  let status = meeting.summary_status || "link_only";
  if (meeting.minutes_status === "unpublished" && !existsSync(path)) status = "unpublished";
  if (existsSync(path)) {
    const document = JSON.parse(readFileSync(path, "utf8")) as MeetingDocument;
    const brief = buildBrief(meeting, document, {
      updated: "2026-12-16",
      minutesUnpublished: meeting.minutes_status === "unpublished",
    });
    const filled = [brief.decision, brief.reasons, brief.macro, brief.dissent].filter((part) => part.lines.length).length;
    if (brief.complete) status = "complete";
    else if (filled > 0) status = "partial";
    else if (brief.statementStatus === "ok" || brief.minutesStatus === "ok") status = "source_pending";
    else status = meeting.minutes_status === "unpublished" ? "unpublished" : "link_only";
    if (["2024-09-18", "2026-04-29", "2026-01-28", "2026-03-18", "2026-06-17", "2026-07-29", "2026-09-16", "2026-10-28", "2026-12-09"].includes(meeting.id)) {
      samples.push(`| ${meeting.id} | ${status} | ${brief.decision.lines[0]?.text || "（决策空）"} | ${brief.dissent.lines[0]?.text || brief.dissent.pending || "（反对意见空）"} | ${brief.minutesStatus} |`);
    }
  }
  meeting.summary_status = status;
  meeting.summary_label = {
    complete: "完整中文总结",
    partial: "部分中文总结",
    excerpt: "仅声明摘录",
    source_pending: "已有原文，待总结",
    link_only: "仅官方链接",
    unpublished: "未公开",
    verification_failed: "核验失败",
  }[status] || status;
  meeting.has_summary = status === "complete";
  counts[status] = (counts[status] || 0) + 1;
  if (bucket[status] === undefined) bucket[status] = 0;
  bucket[status] += 1;
}

writeFileSync("public/data/meetings.json", JSON.stringify(meetings));
const metaPath = "public/data/meta.json";
const meta = JSON.parse(readFileSync(metaPath, "utf8"));
meta.coverage.summary_complete = counts.complete || 0;
meta.coverage.summary_excerpt = counts.excerpt || 0;
writeFileSync(metaPath, JSON.stringify(meta));
const lines = [
  "# 会议资料覆盖（V1.2）",
  "",
  "检查日 2026-12-16。分母仍是会议索引中的 905 场。",
  "2026-01-28、03-18、04-29、06-17、07-29 的官方纪要页面返回 200，正文经 HTTP 状态、错误页、标题日期和结构核验后导入。2026-12-09 的纪要地址仍是 404，保持未公布。",
  "正文先做本地核验：错误页、失效说明和站点导航不进入摘要。发布日用页面上的 Last Update，不用会议日期代替。",
  "四项总结只保留声明或纪要里能够定位的句子。理由、宏观数字或反对理由没有原文时留空。完整指决策、理由、宏观环境和反对意见四项都有已定位文字，且反对意见不是“票数待核实”。",
  "",
  "## 合计",
  "",
  ...Object.entries(counts).map(([key, value]) => `- ${key}：${value}`),
  "",
  "## 样例",
  "",
  "| 会议 | 状态 | 决策 | 反对意见 | 纪要 |",
  "|---|---|---|---|---|",
  ...samples,
  "",
  "2024-09-18 的 Bowman 反对理由来自纪要，不来自声明里的替代方案。2026-04-29 的四张反对票按声明分成降息 25 bp 和反对宽松倾向两类，不写成四个人要求降息。",
  "",
];
writeFileSync("docs/coverage-v1.2.md", lines.join("\n"));
writeFileSync("public/data/audit/summary-counts.json", JSON.stringify({ counts, years }, null, 2));
console.log(counts);
