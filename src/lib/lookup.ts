import type { TargetPayload } from "../types";

export interface PointIndex {
  exact: Map<string, number | null>;
  months: Map<string, { date: string; value: number | null }>;
}

// Series are immutable. Replacing the array automatically invalidates its index.
const indexes = new WeakMap<[string, number | null][], PointIndex>();

export function indexPoints(points: [string, number | null][]): PointIndex {
  const cached = indexes.get(points);
  if (cached) return cached;
  const exact = new Map<string, number | null>();
  const months = new Map<string, { date: string; value: number | null }>();
  for (const [date, value] of points) {
    exact.set(date, value);
    months.set(date.slice(0, 7), { date, value });
  }
  const index = { exact, months };
  indexes.set(points, index);
  return index;
}

export function monthReading(index: PointIndex, iso: string): { date: string; value: number | null } | null {
  return index.months.get(iso.slice(0, 7)) ?? null;
}

export function onOrBefore(points: [string, number | null][], iso: string): { date: string; value: number } | null {
  for (let i = floorIndex(points, iso); i >= 0; i--) {
    const [date, value] = points[i];
    if (value !== null) return { date, value };
  }
  return null;
}

function floorIndex(points: [string, number | null][], date: string) {
  let lo = 0, hi = points.length;
  while (lo < hi) {
    const mid = (lo + hi) >>> 1;
    if (points[mid][0] <= date) lo = mid + 1;
    else hi = mid;
  }
  return lo - 1;
}

export function levelOn(date: string, target: TargetPayload) {
  const lower = target.lower[floorIndex(target.lower, date)];
  const upper = target.upper[floorIndex(target.upper, date)];
  if (lower && upper) return { kind: "range" as const, lower: lower[1], upper: upper[1] };
  const point = target.official_point[floorIndex(target.official_point, date)]
    ?? target.reconstructed[floorIndex(target.reconstructed, date)];
  return point ? { kind: "point" as const, lower: point[1], upper: point[1] } : null;
}

export function visibleMonthStarts(points: [string, number | null][], from: string, to: string): number {
  return points.filter((point) => point[0] >= from && point[0] <= to && point[1] !== null).length;
}

export function policyDate(date: string, monthly: boolean, cutoff: string) {
  if (!monthly) return { date, label: "当日" };
  const [year, month] = date.split("-").map(Number);
  const end = new Date(Date.UTC(year, month, 0)).toISOString().slice(0, 10);
  return end <= cutoff ? { date: end, label: "月末" } : { date: cutoff, label: "截至" };
}

export function observation(points: [string, number | null][], frequency: string, date: string) {
  if (frequency === "weekly") return onOrBefore(points, date);
  const index = indexPoints(points);
  if (frequency === "monthly") return index.months.get(date.slice(0, 7));
  const value = index.exact.get(date);
  return value === undefined ? undefined : { date, value };
}

export function freshness(points: [string, number | null][], frequency: string, today: string) {
  const last = onOrBefore(points, today);
  if (!last) return "暂无有效观测";
  const age = (Date.parse(today) - Date.parse(last.date)) / 86400000;
  const limit = frequency === "monthly" ? 95 : frequency === "weekly" ? 21 : 7;
  const period = frequency === "monthly" ? last.date.slice(0, 7) : last.date;
  return "最新 " + period + (age > limit ? " · 可能滞后" : "");
}
