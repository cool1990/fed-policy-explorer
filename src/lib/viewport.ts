import type { TargetPayload } from "../types";
import { levelOn } from "./lookup";
import { fromUtcNoon, utcNoon } from "./time";

const DAY = 86400000;

export function nearestIso(value: number): string {
  if (!Number.isFinite(value)) return "";
  const noon0 = Date.UTC(1970, 0, 1, 12, 0, 0);
  const steps = Math.round((value - noon0) / DAY);
  return fromUtcNoon(noon0 + steps * DAY);
}

export function yExtent(values: number[], fromZero: boolean): { min: number; max: number } {
  const finite = values.filter((value) => Number.isFinite(value));
  if (!finite.length) return { min: 0, max: 1 };
  const rawMin = Math.min(...finite);
  const rawMax = Math.max(...finite);
  const span = Math.max(rawMax - rawMin, 0);
  const pad = Math.max(span * 0.12, 0.02);
  let lo = rawMin - pad;
  let hi = rawMax + pad;
  if (hi - lo < 1) {
    const mid = (rawMin + rawMax) / 2;
    lo = mid - 0.5;
    hi = mid + 0.5;
  }
  if (fromZero && rawMin >= 0) lo = 0;
  if (rawMin < lo) lo = rawMin - pad;
  if (rawMax > hi) hi = rawMax + pad;
  return { min: round(lo), max: round(hi) };
}

function round(value: number): number {
  return Math.round(value * 1000) / 1000;
}

export interface MonthAnchor {
  month: string;
  date: string;
  value: number;
  x: string;
}

export function monthAnchors(points: [string, number | null][], from: string, to: string): MonthAnchor[] {
  if (!from || !to || from > to) return [];
  const byMonth = new Map<string, { date: string; value: number }>();
  for (const [date, value] of points) {
    if (value === null || !Number.isFinite(value)) continue;
    byMonth.set(date.slice(0, 7), { date, value });
  }
  const anchors: MonthAnchor[] = [];
  let cursor = from.slice(0, 7);
  const end = to.slice(0, 7);
  let guard = 0;
  while (cursor <= end && guard < 2400) {
    const hit = byMonth.get(cursor);
    if (hit) {
      const x = hit.date < from ? from : hit.date > to ? to : hit.date;
      anchors.push({ month: cursor, date: hit.date, value: hit.value, x });
    }
    cursor = nextMonth(cursor);
    guard += 1;
  }
  return anchors;
}

function nextMonth(month: string): string {
  const [year, index] = month.split("-").map(Number);
  const next = new Date(Date.UTC(year, index, 1));
  return `${next.getUTCFullYear()}-${String(next.getUTCMonth() + 1).padStart(2, "0")}`;
}

export function zoomAbout(
  from: string,
  to: string,
  center: string,
  factor: number,
  boundFrom: string,
  boundTo: string,
): { from: string; to: string } {
  const start = utcNoon(from);
  const end = utcNoon(to);
  const focus = clamp(utcNoon(center), start, end);
  const nextFactor = Math.min(Math.max(factor, 0.15), 8);
  let nextStart = focus - (focus - start) * nextFactor;
  let nextEnd = focus + (end - focus) * nextFactor;
  if (nextEnd - nextStart < DAY) {
    nextStart = focus - DAY / 2;
    nextEnd = focus + DAY / 2;
  }
  return clampWindow(nextStart, nextEnd, boundFrom, boundTo);
}

export function panBy(
  from: string,
  to: string,
  deltaMs: number,
  boundFrom: string,
  boundTo: string,
): { from: string; to: string } {
  const span = Math.max(utcNoon(to) - utcNoon(from), DAY);
  return clampWindow(utcNoon(from) + deltaMs, utcNoon(from) + deltaMs + span, boundFrom, boundTo);
}

function clampWindow(start: number, end: number, boundFrom: string, boundTo: string): { from: string; to: string } {
  const span = Math.max(end - start, DAY);
  const min = utcNoon(boundFrom);
  const max = utcNoon(boundTo);
  let nextStart = start;
  let nextEnd = start + span;
  if (nextStart < min) {
    nextStart = min;
    nextEnd = min + span;
  }
  if (nextEnd > max) {
    nextEnd = max;
    nextStart = max - span;
  }
  if (nextStart < min) nextStart = min;
  if (nextEnd <= nextStart) nextEnd = Math.min(max, nextStart + DAY);
  return { from: nearestIso(nextStart), to: nearestIso(nextEnd) };
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

export function windowLevels(target: TargetPayload, from: string, to: string, include: { target: boolean; band: boolean; mid: boolean }): number[] {
  const values: number[] = [];
  const edge = levelOn(from, target);
  if (edge && (include.target || include.band)) {
    values.push(edge.lower, edge.upper);
  }
  const series = [
    include.target ? target.official_point : [],
    include.target ? target.reconstructed : [],
    include.band || include.target ? target.lower : [],
    include.band || include.target ? target.upper : [],
    include.mid ? target.mid : [],
  ];
  for (const points of series) {
    for (const [date, value] of points) {
      if (date >= from && date <= to && Number.isFinite(value)) values.push(value);
    }
  }
  return values;
}
