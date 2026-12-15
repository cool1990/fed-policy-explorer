import { utcNoon } from "./time";

export interface Cluster<T> {
  items: T[];
  anchor: string;
}

export function clusterByPixel<T extends { date: string }>(
  items: T[],
  from: string,
  to: string,
  width: number,
  gap = 16,
): Cluster<T>[] {
  const start = utcNoon(from);
  const end = utcNoon(to);
  const span = Math.max(end - start, 1);
  const plot = Math.max(width, 1);
  const sorted = [...items].filter((item) => item.date >= from && item.date <= to).sort((a, b) => a.date.localeCompare(b.date));
  const groups: Cluster<T>[] = [];
  for (const item of sorted) {
    const x = ((utcNoon(item.date) - start) / span) * plot;
    const last = groups[groups.length - 1];
    const lastX = last ? ((utcNoon(last.anchor) - start) / span) * plot : -Infinity;
    if (last && x - lastX < gap) last.items.push(item);
    else groups.push({ items: [item], anchor: item.date });
  }
  return groups;
}
