import { describe, expect, it } from "vitest";
import { buildCycles } from "./cycles";
import { measureSpan } from "./measure";
import { indexPoints, monthReading } from "./lookup";
import { percentChange } from "./transforms";
import { daysBetween } from "./time";
import type { PolicyEvent } from "../types";

function action(date: string, direction: "hike" | "cut", delta: number | null, before: number, after: number): PolicyEvent {
  const level = (value: number) => ({ kind: "range" as const, lower: value, upper: value + 0.25 });
  return {
    id: date,
    date,
    date_basis: "announcement",
    effective_date: date,
    announcement_date: date,
    direction,
    delta_bp: delta,
    meeting_id: date,
    cycle_tags: [],
    credibility: "official",
    source: "test",
    source_url: "",
    before: level(before),
    after: level(after),
    note: "",
    unscheduled: false,
    kind: "action",
  };
}

describe("research calculations", () => {
  const hike = buildCycles([
    action("2022-03-16", "hike", 25, 0, 0.25),
    action("2023-07-26", "hike", 500, 0.25, 5.25),
    action("2024-09-18", "cut", 50, 5.25, 4.75),
  ]);

  it("keeps a hiking run open when the sample stops before the first cut", () => {
    const truncated = buildCycles([
      action("2022-03-16", "hike", 25, 0, 0.25),
      action("2023-07-26", "hike", 25, 5, 5.25),
    ]);
    expect(truncated).toHaveLength(1);
    expect(truncated[0].open).toBe(true);
    expect(truncated[0].nextReverse).toBeNull();
    expect(truncated[0].count).toBe(2);
  });

  it("counts the 2022 run through the first cut without using the window", () => {
    expect(hike[0].count).toBe(2);
    expect(hike[0].totalBp).toBe(525);
    expect(hike[0].daysToReverse).toBe(daysBetween("2023-07-26", "2024-09-18"));
    expect(hike[0].daysToReverse).toBe(420);
  });

  it("measures inclusive endpoints in calendar days", () => {
    const monthly = indexPoints([
      ["2022-03-01", 0.2],
      ["2023-07-01", 5.12],
    ]);
    const result = measureSpan(hike.flatMap(() => []), "2022-03-16", "2023-07-26", monthly, "monthly", []);
    expect(result.days).toBe(497);
    expect(daysBetween("2022-03-16", "2023-07-26")).toBe(497);
  });

  it("reads a mid-month date as that month's full average", () => {
    const index = indexPoints([
      ["2024-08-01", 5.33],
      ["2024-09-01", 5.13],
      ["2024-10-01", 4.83],
    ]);
    expect(monthReading(index, "2024-09-18")?.value).toBe(5.13);
    expect(monthReading(index, "2024-09-10")?.value).toBe(5.13);
  });

  it("annualizes a three-month price change without crossing a gap", () => {
    const points: [string, number | null][] = [
      ["2024-01-01", 100],
      ["2024-02-01", null],
      ["2024-03-01", 101],
      ["2024-04-01", 102],
    ];
    const result = Object.fromEntries(percentChange(points, 3, true));
    expect(result["2024-04-01"]).toBeCloseTo(100 * ((102 / 100) ** (12 / 3) - 1));
    expect(result["2024-03-01"]).toBeNull();
  });
});
