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

export interface PolicyStage {
  id: string;
  kind: "hike" | "cut" | "hold";
  start: string;
  end: string;
  open: boolean;
  count: number | null;
  totalBp: number | null;
  days: number;
}

export function buildPolicyStages(events: PolicyEvent[], asOf: string): PolicyStage[] {
  const cycles = buildCycles(events);
  const stages: PolicyStage[] = [];
  cycles.forEach((cycle, index) => {
    const open = cycle.open;
    const end = open ? asOf : cycle.end;
    stages.push({
      id: cycle.id,
      kind: cycle.direction,
      start: cycle.start,
      end,
      open,
      count: cycle.count,
      totalBp: cycle.totalBp === null ? null : cycle.direction === "cut" ? -Math.abs(cycle.totalBp) : Math.abs(cycle.totalBp),
      days: Math.max(0, daysBetween(cycle.start, end)),
    });
    const next = cycles[index + 1];
    if (!next) return;
    stages.push({
      id: `hold-${cycle.end}-${next.start}`,
      kind: "hold",
      start: cycle.end,
      end: next.start,
      open: false,
      count: null,
      totalBp: 0,
      days: Math.max(0, daysBetween(cycle.end, next.start)),
    });
  });
  return stages;
}

export function cycleWindow(cycle: PolicyCycle, min: string, max: string): { from: string; to: string } {
  let from = addMonthsIso(cycle.start, -12);
  let to = cycle.nextReverse ? addMonthsIso(cycle.nextReverse, 12) : max;
  if (from < min) from = min;
  if (to > max) to = max;
  if (from > to) return { from: min, to: max };
  return { from, to };
}
