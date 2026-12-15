import type { PolicyEvent } from "../types";
import { daysBetween } from "./time";
import { monthReading, type PointIndex } from "./lookup";

export interface MeasureResult {
  from: string;
  to: string;
  days: number;
  hikes: number;
  cuts: number;
  totalBp: number | null;
  gapNote: string | null;
  rateNote: string;
}

export function measureSpan(
  events: PolicyEvent[],
  start: string,
  end: string,
  rate: PointIndex,
  frequency: "monthly" | "daily",
  dailyPoints: [string, number | null][],
): MeasureResult {
  const from = start <= end ? start : end;
  const to = start <= end ? end : start;
  const actions = events.filter(
    (event) => event.kind === "action" && event.date >= from && event.date <= to && (event.direction === "hike" || event.direction === "cut"),
  );
  let total = 0;
  let gap = false;
  for (const action of actions) {
    if (action.delta_bp === null || action.delta_bp === undefined) gap = true;
    else total += action.direction === "cut" ? -action.delta_bp : action.delta_bp;
  }
  return {
    from,
    to,
    days: daysBetween(from, to),
    hikes: actions.filter((action) => action.direction === "hike").length,
    cuts: actions.filter((action) => action.direction === "cut").length,
    totalBp: gap ? null : total,
    gapNote: gap ? "有动作没有唯一幅度" : null,
    rateNote: rateChange(from, to, rate, frequency, dailyPoints),
  };
}

function rateChange(
  from: string,
  to: string,
  rate: PointIndex,
  frequency: "monthly" | "daily",
  dailyPoints: [string, number | null][],
): string {
  if (frequency === "monthly") {
    if (from.slice(0, 7) === to.slice(0, 7)) return "同月两端不能比较月内变化";
    const left = monthReading(rate, from);
    const right = monthReading(rate, to);
    if (!left || left.value === null || !right || right.value === null) return "有效利率月均缺失";
    const delta = right.value - left.value;
    return `月均 ${left.date.slice(0, 7)} ${left.value.toFixed(2)}% → ${right.date.slice(0, 7)} ${right.value.toFixed(2)}%（${delta >= 0 ? "+" : ""}${delta.toFixed(2)} 个百分点）`;
  }
  const left = lastDaily(dailyPoints, from);
  const right = lastDaily(dailyPoints, to);
  if (!left || !right) return "日度有效利率缺失";
  const delta = right.value - left.value;
  return `日度 ${left.date} ${left.value.toFixed(2)}% → ${right.date} ${right.value.toFixed(2)}%（${delta >= 0 ? "+" : ""}${delta.toFixed(2)} 个百分点）`;
}

function lastDaily(points: [string, number | null][], iso: string): { date: string; value: number } | null {
  let found: { date: string; value: number } | null = null;
  for (const [date, value] of points) {
    if (date > iso) break;
    if (value !== null) found = { date, value };
  }
  return found;
}
