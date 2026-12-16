import type { IndicatorSeries, Meeting } from "../types";
import { formatNumber } from "./format";
import { onOrBefore } from "./lookup";

export interface MacroComparison {
  id: string;
  name: string;
  frequency: string;
  observedOn: string | null;
  current: string | null;
  previous: string | null;
  change: string | null;
}

export function buildMacroComparisons(
  meeting: Meeting,
  meetings: Meeting[],
  series: Record<string, IndicatorSeries | { error: string } | undefined>,
  ids: string[],
): MacroComparison[] {
  const previous = [...meetings].reverse().find((item) => item.end < meeting.end && item.kind !== "cancelled" && item.kind !== "notation");
  return ids.flatMap((id) => {
    const item = series[id];
    if (!item || "error" in item) return [];
    const current = onOrBefore(item.points, meeting.end);
    const prior = previous ? onOrBefore(item.points, previous.end) : null;
    const change = current && prior ? current.value - prior.value : null;
    return [{
      id,
      name: item.name,
      frequency: item.frequency,
      observedOn: current?.date ?? null,
      current: current ? formatNumber(current.value, item.precision) : null,
      previous: prior ? formatNumber(prior.value, item.precision) : null,
      change: change === null ? null : formatNumber(change, item.precision),
    }];
  });
}

export function statisticalPeriod(date: string | null, frequency: string): string {
  if (!date) return "";
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);
  if (!match) return date;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (frequency === "monthly") return `${year} 年 ${month} 月`;
  return `${year} 年 ${month} 月 ${day} 日`;
}
