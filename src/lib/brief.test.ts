import { describe, expect, it } from "vitest";
import { assessText, buildBrief } from "./brief";
import type { Meeting, MeetingDocument } from "../types";
import meetingsJson from "../../public/data/meetings.json";
import doc20240918 from "../../public/data/docs/2024-09-18.json";
import doc20260128 from "../../public/data/docs/2026-01-28.json";
import doc20260429 from "../../public/data/docs/2026-04-29.json";
import doc20261209 from "../../public/data/docs/2026-12-09.json";
import rejectedMinutes from "../../public/data/audit/rejected/2026-12-09.minutes.json";

const meetings = meetingsJson as Meeting[];
const byId = new Map(meetings.map((meeting) => [meeting.id, meeting]));
const docs: Record<string, MeetingDocument> = {
  "2024-09-18": doc20240918 as MeetingDocument,
  "2026-01-28": doc20260128 as MeetingDocument,
  "2026-04-29": doc20260429 as MeetingDocument,
  "2026-12-09": doc20261209 as MeetingDocument,
};

function doc(id: string): MeetingDocument {
  return docs[id];
}

describe("source checks", () => {
  it("rejects an error page and does not keep it as minutes", () => {
    expect(doc("2026-12-09").texts.minutes).toBeUndefined();
    expect(assessText(rejectedMinutes.paragraphs).status).toBe("error_page");
    expect(assessText(undefined, true).status).toBe("unpublished");
  });
});

describe("four-part brief", () => {
  it("matches the September 2024 decision, reasons, macro figures and Bowman dissent", () => {
    const meeting = byId.get("2024-09-18");
    if (!meeting) throw new Error("missing meeting");
    const brief = buildBrief(meeting, doc("2024-09-18"), { updated: "2026-12-16", monthRate: "2024-09 月均单列，不能作为会前依据。" });
    expect(brief.decision.lines[0].text).toBe("降息 50 bp 至 4.75%–5.00%");
    expect(brief.decision.lines.some((line) => line.text.includes("5.25%–5.50%"))).toBe(true);
    expect(brief.reasons.lines[0].text).toContain("通胀向 2% 回落的信心增强");
    expect(brief.reasons.lines.some((line) => line.text.includes("减轻政策限制"))).toBe(true);
    expect(brief.macro.lines.some((line) => line.text.includes("2.5%") && line.text.includes("2.6%"))).toBe(true);
    expect(brief.macro.lines.some((line) => line.text.includes("4.2%"))).toBe(true);
    expect(brief.macro.lines.some((line) => line.text.includes("美债名义收益率"))).toBe(true);
    expect(brief.dissent.lines[0].text).toBe("11 票赞成、1 票反对。");
    expect(brief.dissent.lines.some((line) => line.text.includes("Bowman") && line.text.includes("25 bp"))).toBe(true);
    expect(brief.dissent.lines.some((line) => line.text.includes("核心通胀仍偏高"))).toBe(true);
    expect(brief.dissent.pending).toBeNull();
    expect(brief.complete).toBe(true);
  });

  it("splits the April 2026 dissents and does not call all four a rate cut", () => {
    const meeting = byId.get("2026-04-29");
    if (!meeting) throw new Error("missing meeting");
    const brief = buildBrief(meeting, doc("2026-04-29"), { updated: "2026-12-16" });
    const text = brief.dissent.lines.map((line) => line.text).join("\n");
    expect(text).toContain("8 票赞成、4 票反对");
    expect(text).toContain("Miran");
    expect(text).toContain("主张降息 25 bp");
    expect(text).toContain("Hammack");
    expect(text).toContain("Kashkari");
    expect(text).toContain("Logan");
    expect(text).toContain("宽松倾向");
    expect(text).not.toContain("4 人要求降息");
    const miran = brief.dissent.lines.find((line) => line.text.startsWith("Stephen") || line.text.includes("Miran 主张"));
    expect(miran?.text).not.toMatch(/因为|认为/);
  });

  it("uses a checked minutes sentence as the reason for holding in January 2026", () => {
    const meeting = byId.get("2026-01-28");
    if (!meeting) throw new Error("missing meeting");
    const brief = buildBrief(meeting, doc("2026-01-28"), { updated: "2026-12-16" });
    expect(brief.minutesStatus).toBe("ok");
    expect(brief.reasons.lines.some((line) => line.text.includes("几乎所有与会者支持维持"))).toBe(true);
    expect(brief.reasons.lines.some((line) => line.text.startsWith("所有与会者"))).toBe(false);
    expect(brief.reasons.lines.some((line) => line.text.includes("中性"))).toBe(true);
    expect(brief.reasons.lines.every((line) => line.citations.length > 0)).toBe(true);
    expect(brief.decision.lines[0].text).toContain("维持 3.50%–3.75%");
  });

  it("does not turn an unpublished or error-page minutes file into a zero dissent", () => {
    const meeting = byId.get("2026-12-09");
    if (!meeting) throw new Error("missing meeting");
    const brief = buildBrief(meeting, doc("2026-12-09"), { updated: "2026-12-16", minutesUnpublished: true });
    expect(brief.minutesStatus).toBe("unpublished");
    expect(brief.decision.lines[0].text).toContain("加息 25 bp");
    expect(brief.macro.lines.every((line) => !line.text.includes("page you were looking"))).toBe(true);
  });
});

describe("statement evidence when minutes are unavailable", () => {
  const meeting = byId.get("2026-04-29")!;
  const statementOnly: MeetingDocument = {
    ...doc("2026-04-29"), texts: { statement: doc("2026-04-29").texts.statement },
  };
  it("keeps the energy-price explanation, growth, jobs and policy risks", () => {
    const brief = buildBrief(meeting, statementOnly, { updated: "" });
    const macro = brief.macro.lines.map(line => line.text).join(" ");
    expect(macro).toContain("全球能源价格上涨");
    expect(macro).toContain("稳健扩张");
    expect(macro).toContain("失业率");
    expect(brief.reasons.lines.some(line => line.text.includes("中东"))).toBe(true);
    expect(brief.dissent.lines.some(line => ["Hammack", "Kashkari", "Logan", "宽松倾向"].every(s => line.text.includes(s)))).toBe(true);
  });
  it("retains unfamiliar wording and does not invent a vote or a reason", () => {
    const quote = "Inflation has fallen sharply as shipping costs normalized.";
    const brief = buildBrief(meeting, {id: meeting.id, texts: {statement: [quote]}}, {updated: ""});
    expect(brief.macro.lines.some(line => line.citations.some(citation => citation.quote === quote))).toBe(true);
    expect(brief.dissent.lines).toEqual([]);
  });
});
