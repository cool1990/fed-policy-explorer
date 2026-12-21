import type { IndicatorSeries } from "../types";
import { levelChange, percentChange, trailingMean } from "./transforms";

export function needsRaw(transform: string, base: string) {
  return transform !== base && ["yoy", "mom", "ann3", "ann6", "diff", "diff_ma3", "level"].includes(transform);
}

export function applyTransform(item: IndicatorSeries, transform: string, raw: Record<string, [string, number | null][]>): [string, number | null][] {
  if (!transform || transform === item.transform) return item.points;
  const source = raw[item.series];
  if (transform === "yoy" && source) return percentChange(source, 12, false);
  if (transform === "mom" && source) return percentChange(source, 1, false);
  if (transform === "ann3" && source) return percentChange(source, 3, true);
  if (transform === "ann6" && source) return percentChange(source, 6, true);
  if (transform === "diff" && source) return levelChange(source, 1);
  if (transform === "diff_ma3" && source) return trailingMean(levelChange(source, 1), 3);
  if (transform === "level" && source) return source;
  if (transform === "pp") return levelChange(item.points, 1);
  if (transform === "bp") return levelChange(item.points, 100);
  return item.points;
}

