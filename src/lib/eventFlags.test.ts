import { describe, expect, it } from "vitest";
import { buildPlotLayers, formatEventFlags, parseEventFlags, turnLabel } from "./eventFlags";
import type { Meeting, PolicyEvent } from "../types";
import meetingsJson from "../../public/data/meetings.json";
import eventsJson from "../../public/data/events.json";

const meetings = meetingsJson as Meeting[];
const events = eventsJson as PolicyEvent[];

describe("event flags", () => {
  it("keeps a legacy turns link on turning points only", () => {
    expect(parseEventFlags("turns", "both")).toEqual({ turns: true, meetings: false, actions: false, notation: false, other: false });
    expect(parseEventFlags("both", "turns").meetings).toBe(true);
    expect(formatEventFlags(parseEventFlags("both", "turns"))).toBe("both");
    expect(formatEventFlags(parseEventFlags("turns,meetings,actions", "off"))).toBe("turns,meetings,actions");
  });

  it("labels a confirmed turn and leaves an open cycle as the latest move", () => {
    expect(turnLabel(["cycle_first"], "hike", 25, "2026-09-16")).toContain("首次加息");
    expect(turnLabel(["cycle_last"], "cut", 25, "2025-12-10")).toContain("末次降息");
    expect(turnLabel(["latest"], "hike", 25, "2026-12-09")).toContain("最近一次");
    expect(turnLabel(["latest"], "hike", 25, "2026-12-09")).not.toContain("末次");
  });

  it("shows the seven 2026 meetings and one turning point without an eighth meeting", () => {
    const flags = parseEventFlags("both", "both");
    const layers = buildPlotLayers(events, meetings, flags);
    const windowMeetings = layers.meetings.filter((item) => item.date >= "2026-01-02" && item.date <= "2026-11-29");
    const windowTurns = layers.turns.filter((item) => item.date >= "2026-01-02" && item.date <= "2026-11-29");
    expect(windowMeetings.map((item) => item.date)).toEqual([
      "2026-01-28", "2026-03-18", "2026-04-29", "2026-06-17", "2026-07-29", "2026-09-16", "2026-10-28",
    ]);
    expect(windowTurns).toHaveLength(1);
    expect(windowTurns[0].date).toBe("2026-09-16");
    expect(new Set(windowMeetings.map((item) => item.meetingId)).size).toBe(7);
    const turnsOnly = buildPlotLayers(events, meetings, parseEventFlags("turns", "both"));
    expect(turnsOnly.meetings).toHaveLength(0);
    expect(turnsOnly.turns.some((item) => item.date === "2026-09-16")).toBe(true);
  });
});
