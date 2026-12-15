/** Transforms run on the full source series. Callers clip the window afterwards. */

function monthIndex(iso: string): number {
  const [year, month] = iso.split("-").map(Number);
  return year * 12 + (month - 1);
}

export function percentChange(points: [string, number | null][], months: number, annualize: boolean): [string, number | null][] {
  const byMonth = new Map<number, { date: string; value: number | null }>();
  for (const [date, value] of points) byMonth.set(monthIndex(date), { date, value });
  return points.map(([date, value]) => {
    if (value === null) return [date, null];
    const prior = byMonth.get(monthIndex(date) - months);
    if (!prior || prior.value === null || prior.value === 0) return [date, null];
    const ratio = value / prior.value;
    const changed = annualize ? ratio ** (12 / months) - 1 : ratio - 1;
    return [date, 100 * changed];
  });
}

export function levelChange(points: [string, number | null][], scale: number): [string, number | null][] {
  let previous: number | null = null;
  let blocked = false;
  return points.map(([date, value]) => {
    if (value === null) {
      blocked = previous !== null;
      return [date, null];
    }
    const change = previous === null || blocked ? null : (value - previous) * scale;
    blocked = false;
    previous = value;
    return [date, change];
  });
}

export function trailingMean(points: [string, number | null][], window: number): [string, number | null][] {
  return points.map(([date], index) => {
    const slice = points.slice(Math.max(0, index - window + 1), index + 1);
    if (slice.length < window || slice.some((point) => point[1] === null)) return [date, null];
    const indexes = slice.map((point) => monthIndex(point[0]));
    for (let cursor = 1; cursor < indexes.length; cursor += 1) {
      if (indexes[cursor] - indexes[cursor - 1] !== 1) return [date, null];
    }
    const total = slice.reduce((sum, point) => sum + (point[1] as number), 0);
    return [date, total / window];
  });
}

export function allowedTransforms(seriesId: string, base: string): string[] {
  if (["PCEPILFE", "PCEPI", "CPIAUCSL", "CPILFESL"].includes(seriesId)) return ["yoy", "mom", "ann3", "ann6"];
  if (seriesId === "PAYEMS") return base === "level" ? ["level", "diff", "diff_ma3"] : ["diff", "diff_ma3", "level"];
  if (seriesId === "UNRATE" || seriesId === "DGS2" || seriesId === "DGS10" || seriesId === "T10Y2Y") return ["level", "pp", "bp"];
  return [base || "level"];
}

export function transformLabel(id: string): string {
  const labels: Record<string, string> = {
    yoy: "同比",
    mom: "环比",
    ann3: "3个月折年",
    ann6: "6个月折年",
    diff: "月差",
    diff_ma3: "月差3个月均值",
    level: "水平",
    pp: "变化（百分点）",
    bp: "变化（bp）",
  };
  return labels[id] || id;
}
