import { describe, expect, it } from "vitest";
import meetingsJson from "../../public/data/meetings.json";
import calendarJson from "../../public/data/fomc-calendar.json";
import december from "../../public/data/docs/2026-12-09.json";
import october from "../../public/data/docs/2026-10-28.json";
import type { Meeting, MeetingDocument } from "../types";
import { blackoutStart, daysUntil, latestBrief, nextCalendarMeeting, previousPolicyMeeting, type FomcCalendar } from "./latestMeeting";
import { statementChangeNotes, statementParagraphs } from "./statementDiff";

const meetings = meetingsJson as Meeting[];
const calendar = calendarJson as FomcCalendar;

describe("latest meeting brief", () => {
  it("uses the December 2026 decision, the October vote, and the January 2027 meeting", () => {
    const brief = latestBrief(meetings, [{ name: "Kevin Warsh", start: "2026-05-22", end: null }]);
    expect(brief?.meeting.id).toBe("2026-12-09");
    expect(brief?.previous?.id).toBe("2026-10-28");
    expect(brief?.decision).toBe("加息25bp");
    expect(brief?.range).toBe("4.00%–4.25%");
    expect(brief?.chair).toBe("沃什");
    expect(brief?.vote).toBe("12 比 0");
    expect(brief?.previousVote).toBe("10月28日按兵不动时 10 比 2");
    expect(brief?.dissent).toBe("无");
    expect(brief?.dissentDetail).toBe("全票通过");
    const next = nextCalendarMeeting(calendar, "2026-12-19");
    expect(next).toMatchObject({ start: "2027-01-26", end: "2027-01-27" });
    expect(daysUntil("2026-12-19", "2027-01-26")).toBe(38);
    expect(blackoutStart("2027-01-26")).toBe("2027-01-16");
  });

  it("compares the December statement with the previous meeting, which was in October", () => {
    const current = meetings.find((meeting) => meeting.id === "2026-12-09");
    if (!current) throw new Error("missing December meeting");
    const previous = previousPolicyMeeting(meetings, current);
    expect(previous?.id).toBe("2026-10-28");
    const notes = statementChangeNotes(
      previous,
      current,
      statementParagraphs(october as MeetingDocument),
      statementParagraphs(december as MeetingDocument),
    );
    expect(notes.join("\n")).toContain("加息 25 个基点");
    expect(notes.join("\n")).toContain("经济活动与就业评估段落未改");
    expect(notes.join("\n")).toContain("通胀段删去");
    expect(notes.join("\n")).toContain("10 比 2");
    expect(notes.join("\n")).toContain("12 比 0");
    expect(meetings.some((meeting) => meeting.end.startsWith("2026-11"))).toBe(false);
  });
});
