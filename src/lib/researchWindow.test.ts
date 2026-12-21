import { expect, it } from "vitest";
import { cumulative, vintageAt } from "./researchWindow";
import archives from "./vintages.json";
import type { PolicyEvent } from "../types";

it("does not substitute a later release for a missing historical version", () => {
  expect(vintageAt(archives.payems_diff, "1954-07-01")).toBeUndefined();
  expect(vintageAt(archives.payems_diff, "2024-09-18")).toMatchObject({period:"2024-08", value:142});
  expect(vintageAt(archives.unrate, "2024-09-18")).toMatchObject({period:"2024-08", value:4.2});
});

it("keeps historical observations before the eligible date and in version order", () => {
  for (const rows of Object.values(archives)) {
    rows.forEach((row, i) => {
      const period = row.period.replace(/Q([1-4])/, (_, q) => String(Number(q)*3).padStart(2,"0"));
      expect(period <= row.cutoff.slice(0, 7)).toBe(true);
      if (i) expect(rows[i-1].cutoff < row.cutoff).toBe(true);
    });
  }
});

it("nets reversals, includes the first move and excludes incomplete windows", () => {
  const events = [
    {kind:"action", direction:"cut", date:"2024-01-31", delta_bp:50},
    {kind:"action", direction:"hike", date:"2024-04-30", delta_bp:25},
  ] as PolicyEvent[];
  expect(cumulative(events,"2024-01-31",3,"2024-04-30")).toBe(-25);
  expect(cumulative(events,"2024-01-31",6,"2024-04-30")).toBeNull();
  events[0].delta_bp = null;
  expect(cumulative(events,"2024-01-31",3,"2024-04-30")).toBeNull();
});

it("compares monthly CPI and monthly PCE without mixing their frequencies", () => {
  expect(vintageAt(archives.cpi, "2024-09-18")).toMatchObject({period:"2024-08", value:3.27});
  expect(vintageAt(archives.pce, "2024-09-18")).toMatchObject({period:"2024-07", value:2.62});
  expect(vintageAt(archives.cpi, "1990-01-01")).toBeUndefined();
});

it("keeps same-day releases out of pre-opening readings", () => {
  expect(vintageAt(archives.cpi, "2024-06-12", true)?.cutoff).toBe("2024-05-15");
  expect(vintageAt(archives.cpi, "2024-06-12")?.cutoff).toBe("2024-06-12");
});

import meetings from "../../public/data/meetings.json";
it("uses the last strictly earlier release for every non-cancelled meeting", () => {
  for (const meeting of meetings.filter(m => m.kind !== "cancelled")) {
    for (const rows of Object.values(archives)) {
      const i = rows.findIndex(row => row.cutoff >= meeting.start);
      const expected = i < 0 ? rows.at(-1) : rows[i - 1];
      expect(vintageAt(rows, meeting.start, true)).toBe(expected);
    }
  }
});
