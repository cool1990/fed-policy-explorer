import { describe, expect, it } from "vitest";
import { assessText } from "./brief";
import {
  highlightForTab,
  inSiteParagraphs,
  officialLocation,
  paragraphHighlighted,
  resolveSource,
  styledSummaryFor,
  styledSummaryMarkdown,
  type SourceHighlight,
} from "./styledSummary";
import type { Meeting, MeetingDocument } from "../types";
import meetingsJson from "../../public/data/meetings.json";
import november from "../../public/data/docs/2024-11-07.json";

const meetings = meetingsJson as Meeting[];
const byId = new Map(meetings.map((meeting) => [meeting.id, meeting]));
const doc = november as MeetingDocument;

describe("styled summary for November 2024", () => {
  const meeting = byId.get("2024-11-07");
  const summary = styledSummaryFor("2024-11-07");
  if (!meeting || !summary) throw new Error("missing November meeting summary");

  it("is enabled only for the 6–7 November 2024 meeting", () => {
    expect(summary.meetingId).toBe("2024-11-07");
    expect(meeting.start).toBe("2024-11-06");
    expect(meeting.end).toBe("2024-11-07");
    expect(styledSummaryFor("2024-09-18")).toBeNull();
    expect(styledSummaryFor("2026-01-28")).toBeNull();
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
    expect(summary.macro.rows).toEqual([
      {
        name: "核心 PCE 同比",
        period: "2024 年 9 月",
        current: "2.7%",
        previous: "",
        change: "",
        releasedOn: "2024-10-31",
        releaseUrl: "https://www.bea.gov/news/2024/personal-income-and-outlays-september-2024",
      },
      {
        name: "失业率",
        period: "2024 年 10 月",
        current: "4.1%",
        previous: "",
        change: "",
        releasedOn: "2024-11-01",
        releaseUrl: "https://www.bls.gov/news.release/archives/empsit_11012024.htm",
      },
      {
        name: "新增非农就业",
        period: "2024 年 10 月",
        current: "+1.2 万人",
        previous: "",
        change: "",
        releasedOn: "2024-11-01",
        releaseUrl: "https://www.bls.gov/news.release/archives/empsit_11012024.htm",
      },
    ]);
    const markdown = styledSummaryMarkdown(meeting, summary);
    expect(markdown).toContain("| 指标 / 统计期 | 本次 | 上次 | 变化 | 发布日期 |");
    expect(markdown).toContain("2024-10-31");
    expect(markdown).not.toContain("2.87");
    expect(markdown).not.toContain("事后数据对照");
    expect(markdown).toContain("| 核心 PCE 同比 2024 年 9 月 | 2.7% |  |  | 2024-10-31");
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

  it("writes the four blocks into the exported summary", () => {
    const markdown = styledSummaryMarkdown(meeting, summary);
    const decision = markdown.indexOf("## 利率决议");
    const reasons = markdown.indexOf("## 决策理由");
    const macro = markdown.indexOf("## 会前宏观数据");
    const dissent = markdown.indexOf("## 反对意见");
    expect(decision).toBeGreaterThanOrEqual(0);
    expect(decision).toBeLessThan(reasons);
    expect(reasons).toBeLessThan(macro);
    expect(macro).toBeLessThan(dissent);
    expect(markdown).toContain("12 票赞成 · 0 票反对");
    expect(markdown).not.toContain("未披露");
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
