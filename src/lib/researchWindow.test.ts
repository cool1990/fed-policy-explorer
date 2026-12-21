import { expect, it } from "vitest";
import { cumulative, vintageAt } from "./researchWindow";
import archives from "./vintages.json";
import type { PolicyEvent } from "../types";

it("does not substitute a later release for a missing historical version", () => {
  expect(vintageAt(archives.payems_diff, "1954-07-01")).toBeUndefined();
  expect(vintageAt(archives.payems_diff, "2024-09-18")).toMatchObject({period:"2024-07", value:114});
  expect(vintageAt(archives.unrate, "2024-09-18")).toMatchObject({period:"2024-04", value:3.9});
});

it("keeps historical observations before the eligible date and in version order", () => {
  for (const rows of Object.values(archives)) {
    rows.forEach((row, i) => {
      const period = row.period.replace(/Q([1-4])/, (_, q) => String(Number(q)*3).padStart(2,"0"));
      expect(period < row.cutoff.slice(0, 7)).toBe(true);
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

it("compares monthly CPI and quarterly PCE without mixing their frequencies", () => {
  expect(vintageAt(archives.cpi, "2024-09-18")).toMatchObject({period:"2024-07", value:3.21});
  expect(vintageAt(archives.quarterPce, "2024-09-18")).toMatchObject({period:"2024-Q2", value:2.68});
  expect(vintageAt(archives.cpi, "1990-01-01")).toBeUndefined();
});
