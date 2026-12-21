import type { PolicyEvent } from "../types";
import { addMonthsIso } from "./time";

export function vintageAt(rows: {cutoff:string; period:string; value:number|null}[], date:string, before = false) {
  return rows.filter(row => before ? row.cutoff < date : row.cutoff <= date).at(-1);
}

export function cumulative(events: PolicyEvent[], start:string, months:number, end:string) {
  const until = addMonthsIso(start, months);
  if (until > end) return null;
  let sum = 0;
  for (const event of events) {
    if (event.kind !== "action" || event.date < start || event.date > until) continue;
    if (event.direction !== "cut" && event.direction !== "hike") continue;
    if (event.delta_bp == null) return null;
    sum += (event.direction === "cut" ? -1 : 1) * Math.abs(event.delta_bp);
  }
  return sum;
}
