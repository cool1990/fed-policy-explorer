/** US calendar dates. Noon UTC keeps the civil date stable across time zones. */

export function utcNoon(iso: string): number {
  const [year, month, day] = iso.split("-").map(Number);
  return Date.UTC(year, month - 1, day, 12, 0, 0);
}

export function fromUtcNoon(value: number): string {
  const date = new Date(value);
  const year = date.getUTCFullYear();
  const month = String(date.getUTCMonth() + 1).padStart(2, "0");
  const day = String(date.getUTCDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function daysBetween(start: string, end: string): number {
  return Math.round((utcNoon(end) - utcNoon(start)) / 86400000);
}

export function addMonthsIso(iso: string, delta: number): string {
  const [year, month, day] = iso.split("-").map(Number);
  const index = year * 12 + (month - 1) + delta;
  const nextYear = Math.floor(index / 12);
  const nextMonth = index % 12;
  const last = new Date(Date.UTC(nextYear, nextMonth + 1, 0)).getUTCDate();
  return fromUtcNoon(Date.UTC(nextYear, nextMonth, Math.min(day, last), 12));
}

export function addYears(iso: string, years: number): string {
  const [year, month, day] = iso.split("-").map(Number);
  const date = new Date(Date.UTC(year + years, month - 1, day));
  return fromUtcNoon(date.getTime());
}

export function inRange(iso: string, from: string, to: string): boolean {
  return iso >= from && iso <= to;
}

export function clampRange(from: string, to: string, min: string, max: string): { from: string; to: string } {
  let start = from < min ? min : from;
  let end = to > max ? max : to;
  if (start > end) {
    start = min;
    end = max;
  }
  return { from: start, to: end };
}
