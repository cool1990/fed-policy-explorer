import { describe, expect, it } from "vitest";
import { assessText, buildBrief } from "./brief";
import {
  highlightForTab,
  inSiteParagraphs,
  isPolicyMeeting,
  officialLocation,
  paragraphHighlighted,
  presentedSummary,
  resolveSource,
  styledSummaryFor,
  styledSummaryMarkdown,
  type SourceHighlight,
} from "./styledSummary";
import type { Meeting, MeetingDocument } from "../types";
import meetingsJson from "../../public/data/meetings.json";
import premeetingMacro from "../../public/data/premeeting-macro.json";
import november from "../../public/data/docs/2024-11-07.json";
import september from "../../public/data/docs/2024-09-18.json";

const meetings = meetingsJson as Meeting[];
const byId = new Map(meetings.map((meeting) => [meeting.id, meeting]));
const doc = november as MeetingDocument;

describe("styled summary for November 2024", () => {
  const meeting = byId.get("2024-11-07");
  const summary = styledSummaryFor("2024-11-07");
  if (!meeting || !summary) throw new Error("missing November meeting summary");

  it("retains the November 2024 sample after adding curated meetings", () => {
    expect(summary.meetingId).toBe("2024-11-07");
    expect(meeting.start).toBe("2024-11-06");
    expect(meeting.end).toBe("2024-11-07");
    expect(styledSummaryFor("2024-09-18")?.meetingId).toBe("2024-09-18");
    expect(styledSummaryFor("2026-01-28")?.meetingId).toBe("2026-01-28");
    expect(styledSummaryFor("2020-03-19")).toBeNull();
    expect(styledSummaryFor(null)).toBeNull();
  });

  it("states only the action, the size, and the new target range", () => {
    expect(summary.decision.text).toBe("降息 25 个基点至 4.50%–4.75%");
    expect(summary.decision.text).not.toMatch(/5\.00|生效|调整前/);
    expect(meeting.decision).toBe("cut");
    expect(meeting.delta_bp).toBe(25);
    expect(meeting.after).toMatchObject({ lower: 4.5, upper: 4.75 });
  });

  it("keeps the judgment and the tradeoff explanation expanded", () => {
    expect(summary.reasons.expanded).toBe(true);
    expect(summary.reasons.judgment).toBe("通胀向 2% 目标回落、就业市场降温，让委员会有空间继续降息以支持就业。");
    expect(summary.reasons.passages.map((passage) => passage.text).join("\n")).toBe(
      "经济仍在稳步扩张，失业率也处于低位，但劳动力市场较年初降温，失业率有所上升。与此同时，通胀虽仍略高于目标，已经朝 2% 回落。委员会判断，实现充分就业与稳定物价两项目标面临的风险已大致平衡，因此选择进一步降低政策利率。后续是否继续调整，取决于新数据如何改变经济前景和风险判断。",
    );
  });

  it("points the explanation at statement paragraphs 1–3 and the vote at the recorded tally", () => {
    const checked = assessText(doc.texts.statement);
    expect(checked.status).toBe("ok");
    expect(checked.paragraphs[0]).toMatch(/economic activity has continued to expand at a solid pace/i);
    expect(checked.paragraphs[1]).toMatch(/risks to achieving its employment and inflation goals are roughly in balance/i);
    expect(checked.paragraphs[2]).toMatch(/lower the target range for the federal funds rate by 1\/4 percentage point to 4-1\/2 to 4-3\/4 percent/i);
    const source = summary.reasons.passages[0].source;
    expect(source?.paragraphs).toEqual({ start: 1, end: 3 });
    expect(source?.label).toBe("11 月 7 日声明");
    expect(source?.locator).toBe("第 1–3 段");
    expect(source?.officialUrl).toBe("https://www.federalreserve.gov/newsevents/pressreleases/monetary20241107a.htm");

    const voteAt = checked.paragraphs.findIndex((paragraph) => /Voting for the monetary policy action were/i.test(paragraph));
    expect(summary.vote.source?.paragraphs).toEqual({ start: voteAt + 1, end: voteAt + 1 });
    expect(checked.paragraphs.some((paragraph) => /Voting against/i.test(paragraph))).toBe(false);
    const voters = checked.paragraphs[voteAt].split(/Voting for the monetary policy action were/i)[1]
      .split(";")
      .flatMap((part) => part.split(/\band\b/i))
      .map((part) => part.replace(/\./g, "").trim())
      .filter(Boolean);
    expect(voters).toHaveLength(12);
    expect(summary.vote.yes).toBe(12);
    expect(summary.vote.no).toBe(0);
    expect(summary.vote.dissents).toEqual([]);
  });

  it("keeps the three pre-meeting prints and leaves unverified comparisons blank", () => {
    expect(summary.macro.subtitle).toBe("截至 11 月 7 日决策时，最近一次公布的数值");
    expect(summary.macro.rows.map((row) => [row.name, row.period, row.current, row.previous, row.change, row.releasedOn])).toEqual([
      ["核心 PCE 同比", "2024 年 9 月", "2.7%", "2.7%", "0.0 个百分点", "2024-10-31"],
      ["失业率", "2024 年 10 月", "4.1%", "4.1%", "0.0 个百分点", "2024-11-01"],
      ["新增非农就业", "2024 年 10 月", "+1.2 万人", "+22.3 万人", "-21.1 万人", "2024-11-01"],
    ]);
    expect(summary.macro.rows[0].releaseUrl).toBe("https://www.bea.gov/news/2024/personal-income-and-outlays-september-2024");
    expect(summary.macro.rows[1].releaseUrl).toBe(summary.macro.rows[2].releaseUrl);
    const markdown = styledSummaryMarkdown(meeting, summary);
    expect(markdown).toContain("| 指标 / 统计期 | 本次 | 上次 | 变化 | 发布日期 |");
    expect(markdown).toContain("+22.3 万人");
    expect(markdown).not.toContain("2.87");
    expect(markdown).not.toContain("事后数据对照");
  });

  it("opens the in-site statement when the paragraphs exist, otherwise the official text", () => {
    const source = summary.reasons.passages[0].source;
    if (!source) throw new Error("missing source");
    const count = inSiteParagraphs(doc, "statement");
    expect(resolveSource(source, count)).toEqual({ kind: "in-site", doc: "statement", start: 1, end: 3 });
    expect(resolveSource(source, 0)).toEqual({
      kind: "external",
      url: officialLocation(source),
    });
    expect(officialLocation(source)).toContain("#:~:text=Recent%20indicators%20suggest%20that%20economic%20activity");
    const vote = summary.vote.source;
    if (!vote) throw new Error("missing vote source");
    expect(resolveSource(vote, count)).toEqual({ kind: "in-site", doc: "statement", start: 5, end: 5 });
    expect(officialLocation(vote)).toContain("#:~:text=Voting%20for%20the%20monetary%20policy%20action");
    expect(resolveSource({ ...source, doc: "press_conference", paragraphs: undefined }, count).kind).toBe("external");
  });

  it("writes the summary blocks into the exported summary", () => {
    const markdown = styledSummaryMarkdown(meeting, summary);
    const decision = markdown.indexOf("## 利率决议");
    const vote = markdown.indexOf("## 投票");
    const dissent = markdown.indexOf("## 异议");
    const reasons = markdown.indexOf("## 决策理由");
    const macro = markdown.indexOf("## 会前宏观数据");
    expect(decision).toBeGreaterThanOrEqual(0);
    expect(decision).toBeLessThan(vote);
    expect(vote).toBeLessThan(dissent);
    expect(dissent).toBeLessThan(reasons);
    expect(reasons).toBeLessThan(macro);
    expect(markdown).toContain("12 票赞成 · 0 票反对");
    expect(markdown).toContain("无。全票通过。");
    expect(markdown).not.toContain("未披露");
  });
});

describe("styled summary coverage", () => {
  it("uses the four-block summary for scheduled and unscheduled meetings only", () => {
    const policy = meetings.filter(isPolicyMeeting);
    const excluded = meetings.filter((meeting) => !isPolicyMeeting(meeting));
    expect(excluded.map((meeting) => `${meeting.id} ${meeting.kind}`)).toEqual([
      "2020-03-18 cancelled",
      "2020-03-19 notation",
      "2020-08-27 notation",
      "2025-08-22 notation",
    ]);
    expect(policy).toHaveLength(byId.size - 4);
    expect(policy.map(m => m.id)).toEqual(expect.arrayContaining(["2023-02-01", "2023-11-01", "2024-05-01"]));
    expect(presentedSummary(byId.get("2020-03-19")!, buildBrief(byId.get("2020-03-19")!, { id: "2020-03-19", texts: {} }, { updated: "" }))).toBeNull();
  });

  it("renders the reviewed September 2024 summary with verified pre-meeting figures", () => {
    const meeting = byId.get("2024-09-18");
    if (!meeting) throw new Error("missing meeting");
    const summary = presentedSummary(meeting, buildBrief(meeting, september as MeetingDocument, { updated: "2026-12-16" }));
    if (!summary) throw new Error("missing summary");
    expect(summary.decision.text).toBe("降息 50 个基点至 4.75%–5.00%");
    expect(summary.reasons.expanded).toBe(true);
    expect(summary.reasons.judgment.length).toBeGreaterThan(0);
    expect(summary.vote).toMatchObject({ yes: 11, no: 1 });
    expect(summary.vote.dissents.some((item) => item.name.includes("Bowman"))).toBe(true);
    expect(summary.macro.rows.map((row) => row.name)).toEqual(["核心 PCE 同比", "失业率", "新增非农就业"]);
    expect(summary.macro.rows.map((row) => [row.current, row.releasedOn])).toEqual([
      ["2.6%", "2024-08-30"],
      ["4.2%", "2024-09-06"],
      ["+14.2 万人", "2024-09-06"],
    ]);
  });

  it("keeps the original November figures in the fallback data file", () => {
    const rows = (premeetingMacro as { meetings: Record<string, { name: string; period: string; current: string; previous: string; change: string; releasedOn: string }[]> }).meetings;
    const filled = Object.entries(rows).filter(([, items]) => items.some((row) => row.current));
    expect(filled.map(([id]) => id)).toEqual(["2024-11-07"]);
    expect(rows["2024-11-07"].map((row) => [row.name, row.period, row.current, row.previous, row.change, row.releasedOn])).toEqual([
      ["核心 PCE 同比", "2024 年 9 月", "2.7%", "2.7%", "0.0 个百分点", "2024-10-31"],
      ["失业率", "2024 年 10 月", "4.1%", "4.1%", "0.0 个百分点", "2024-11-01"],
      ["新增非农就业", "2024 年 10 月", "+1.2 万人", "+22.3 万人", "-21.1 万人", "2024-11-01"],
    ]);
    for (const id of ["2024-09-18", "2024-12-18", "2025-01-29", "2019-03-20"]) {
      expect(rows[id].every((row) => row.current === "" && row.previous === "" && row.change === "")).toBe(true);
    }
  });
});

describe("source highlight", () => {
  const highlight: SourceHighlight = { doc: "statement", paragraph: 1, paragraphEnd: 3, quote: "声明" };

  it("marks every paragraph in the cited range", () => {
    expect([1, 2, 3].every((number) => paragraphHighlighted(highlight, number))).toBe(true);
    expect(paragraphHighlighted(highlight, 4)).toBe(false);
    expect(paragraphHighlighted({ ...highlight, paragraphEnd: 1 }, 2)).toBe(false);
    expect(paragraphHighlighted(null, 1)).toBe(false);
  });

  it("does not carry a statement range onto the minutes", () => {
    expect(highlightForTab("statement", highlight)).toBe(highlight);
    expect(highlightForTab("minutes", highlight)).toBeNull();
    const minutes = { ...highlight, doc: "minutes" };
    expect(highlightForTab("minutes", minutes)).toBe(minutes);
    expect(highlightForTab("statement", minutes)).toBeNull();
  });
});
