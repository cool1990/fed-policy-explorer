import type { Level, PolicyEvent } from "../types";
import { addMonthsIso, daysBetween } from "./time";

export interface PolicyCycle {
  id: string;
  direction: "hike" | "cut";
  start: string;
  end: string;
  count: number;
  totalBp: number | null;
  gapNote: string | null;
  before: Level | null;
  after: Level | null;
  nextReverse: string | null;
  daysToReverse: number | null;
  open: boolean;
}

export function buildCycles(events: PolicyEvent[]): PolicyCycle[] {
  const actions = events
    .filter((event) => event.kind === "action" && (event.direction === "hike" || event.direction === "cut"))
    .slice()
    .sort((left, right) => left.date.localeCompare(right.date));
  const cycles: PolicyCycle[] = [];
  for (const action of actions) {
    const direction = action.direction as "hike" | "cut";
    const current = cycles[cycles.length - 1];
    if (!current || current.direction !== direction) {
      cycles.push({
        id: `${direction}-${action.date}`,
        direction,
        start: action.date,
        end: action.date,
        count: 1,
        totalBp: action.delta_bp === null || action.delta_bp === undefined ? null : action.delta_bp,
        gapNote: action.delta_bp === null || action.delta_bp === undefined ? "有动作没有唯一幅度，累计不完整" : null,
        before: action.before,
        after: action.after,
        nextReverse: null,
        daysToReverse: null,
        open: true,
      });
      continue;
    }
    current.end = action.date;
    current.count += 1;
    current.after = action.after;
    if (action.delta_bp === null || action.delta_bp === undefined || current.totalBp === null) {
      current.totalBp = null;
      current.gapNote = "有动作没有唯一幅度，累计不完整";
    } else {
      current.totalBp += action.delta_bp;
    }
  }
  cycles.forEach((cycle, index) => {
    const next = cycles[index + 1];
    if (!next) return;
    cycle.open = false;
    cycle.nextReverse = next.start;
    cycle.daysToReverse = daysBetween(cycle.end, next.start);
  });
  return cycles;
}

export function cycleWindow(cycle: PolicyCycle, min: string, max: string): { from: string; to: string } {
  let from = addMonthsIso(cycle.start, -12);
  let to = cycle.nextReverse ? addMonthsIso(cycle.nextReverse, 12) : max;
  if (from < min) from = min;
  if (to > max) to = max;
  if (from > to) return { from: min, to: max };
  return { from, to };
}
