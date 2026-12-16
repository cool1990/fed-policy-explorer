import type { PlotPoint } from "../types";

export function eventsOnReading(points: PlotPoint[], iso: string, monthly: boolean): PlotPoint[] {
  const seen = new Set<string>();
  const matches: PlotPoint[] = [];
  for (const point of points) {
    if (!point.date || seen.has(point.id)) continue;
    const same = monthly ? point.date.slice(0, 7) === iso.slice(0, 7) : point.date === iso;
    if (!same) continue;
    seen.add(point.id);
    matches.push(point);
  }
  return matches;
}
