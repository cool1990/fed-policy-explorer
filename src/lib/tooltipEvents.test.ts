import { describe, expect, it } from "vitest";
import { eventsOnReading } from "./tooltipEvents";
import type { PlotPoint } from "../types";

function point(id: string, date: string, title: string): PlotPoint {
  return {
    date,
    direction: "hike",
    tags: [],
    tagLabel: "",
    unscheduled: false,
    id,
    meetingId: id,
    eventId: id,
    delta: 25,
    beforeText: "",
    afterText: "",
    note: "",
    title,
    effective: "2026-09-17",
    layer: "turn",
  };
}

describe("tooltip events", () => {
  const points = [
    point("sep", "2026-09-16", "加息 25 bp 至 3.75%–4.00%"),
    point("jun", "2026-06-17", "维持 3.50%–3.75% 不变"),
  ];

  it("does not attach a September action to a June monthly reading", () => {
    const hits = eventsOnReading(points, "2026-06-01", true);
    expect(hits.map((item) => item.id)).toEqual(["jun"]);
    expect(hits.some((item) => item.title.includes("3.75%–4.00%"))).toBe(false);
  });

  it("keeps a daily reading on that calendar day only", () => {
    expect(eventsOnReading(points, "2026-09-16", false).map((item) => item.id)).toEqual(["sep"]);
    expect(eventsOnReading(points, "2026-09-17", false)).toEqual([]);
  });
});
