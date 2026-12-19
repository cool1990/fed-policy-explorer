import type { TargetPayload } from "../types";

export interface PointIndex {
  exact: Map<string, number | null>;
  months: Map<string, { date: string; value: number | null }>;
}

export function indexPoints(points: [string, number | null][]): PointIndex {
  const exact = new Map<string, number | null>();
  const months = new Map<string, { date: string; value: number | null }>();
  for (const [date, value] of points) {
    exact.set(date, value);
    months.set(date.slice(0, 7), { date, value });
  }
  return { exact, months };
}

export function monthReading(index: PointIndex, iso: string): { date: string; value: number | null } | null {
  return index.months.get(iso.slice(0, 7)) ?? null;
}

export function onOrBefore(points: [string, number | null][], iso: string): { date: string; value: number } | null {
  let found: { date: string; value: number } | null = null;
  for (const [date, value] of points) {
    if (date > iso) break;
    if (value !== null) found = { date, value };
  }
  return found;
}

export function levelOn(date: string, target: TargetPayload): { kind: "point" | "range"; lower: number; upper: number } | null {
  const lower = [...target.lower].reverse().find((point) => point[0] <= date);
  const upper = [...target.upper].reverse().find((point) => point[0] <= date);
  if (lower && upper) return { kind: "range", lower: lower[1], upper: upper[1] };
  const point = [...target.official_point, ...target.reconstructed].reverse().find((item) => item[0] <= date);
  if (!point) return null;
  return { kind: "point", lower: point[1], upper: point[1] };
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
  const point = frequency === "monthly"
    ? points.find(([day]) => day.slice(0, 7) === date.slice(0, 7))
    : points.find(([day]) => day === date);
  return point && { date: point[0], value: point[1] };
}
