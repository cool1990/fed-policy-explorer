import { describe, expect, it } from "vitest";
import { buildMacroComparisons, statisticalPeriod } from "./macroComparison";
import type { IndicatorSeries, Meeting } from "../types";
import catalogJson from "../../public/data/indicators.json";
import meetingsJson from "../../public/data/meetings.json";
import pce from "../../public/data/indicators/pce_core_yoy.json";
import unrate from "../../public/data/indicators/unrate.json";
import payems from "../../public/data/indicators/payems_diff.json";
import payemsMa3 from "../../public/data/indicators/payems_ma3.json";
import spread from "../../public/data/indicators/t10y2y.json";

const IDS = ["pce_core_yoy", "unrate", "payems_diff", "payems_ma3", "t10y2y"] as const;
const POINTS: Record<(typeof IDS)[number], [string, number | null][]> = {
  pce_core_yoy: pce.points as [string, number | null][],
  unrate: unrate.points as [string, number | null][],
  payems_diff: payems.points as [string, number | null][],
  payems_ma3: payemsMa3.points as [string, number | null][],
  t10y2y: spread.points as [string, number | null][],
};

function loadSeries(): Record<string, IndicatorSeries> {
  const catalog = catalogJson as IndicatorSeries[];
  const series: Record<string, IndicatorSeries> = {};
  for (const id of IDS) {
    const config = catalog.find((item) => item.id === id);
    if (!config) throw new Error(id);
    series[id] = { ...config, points: POINTS[id] };
  }
  return series;
}

describe("November 2024 macro comparison", () => {
  const meetings = meetingsJson as Meeting[];
  const meeting = meetings.find((item) => item.id === "2024-11-07");
  if (!meeting) throw new Error("missing meeting");
  const rows = buildMacroComparisons(meeting, meetings, loadSeries(), [...IDS]);

  it("reuses the latest revised reading against the previous meeting", () => {
    expect(rows.map((row) => [
      row.name,
      statisticalPeriod(row.observedOn, row.frequency),
      row.current,
      row.previous,
      row.change,
    ])).toEqual([
      ["核心 PCE 同比", "2024 年 11 月", "2.87", "2.84", "0.03"],
      ["失业率", "2024 年 11 月", "4.2", "4.1", "0.1"],
      ["新增非农人数", "2024 年 11 月", "134", "155", "-21"],
      ["新增非农 3 个月均值", "2024 年 11 月", "107", "72", "35"],
      ["10 年减 2 年期美债利差", "2024 年 11 月 7 日", "0.10", "0.09", "0.01"],
    ]);
  });

  it("leaves a comparison blank when the series has no earlier point", () => {
    const onlyCurrent: IndicatorSeries = {
      ...loadSeries().unrate,
      points: [["2024-11-01", 4.2]],
    };
    const [row] = buildMacroComparisons(meeting, meetings, { unrate: onlyCurrent }, ["unrate"]);
    expect(row.current).toBe("4.2");
    expect(row.previous).toBeNull();
    expect(row.change).toBeNull();
  });
});

describe("statistical period", () => {
  it("uses the month for a monthly observation and the day for a daily one", () => {
    expect(statisticalPeriod("2024-11-01", "monthly")).toBe("2024 年 11 月");
    expect(statisticalPeriod("2024-11-07", "daily")).toBe("2024 年 11 月 7 日");
    expect(statisticalPeriod(null, "monthly")).toBe("");
  });
});
