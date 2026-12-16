import { describe, expect, it } from "vitest";
import { monthAnchors, nearestIso, panBy, yExtent, zoomAbout } from "./viewport";
import { utcNoon } from "./time";

describe("viewport", () => {
  it("rounds a zoom timestamp to the civil date", () => {
    expect(nearestIso(utcNoon("2026-05-04") + 3600_000)).toBe("2026-05-04");
    expect(nearestIso(Number.NaN)).toBe("");
  });

  it("fits a flat year inside a one-point span and can start at zero", () => {
    const fit = yExtent([3.63, 3.88], false);
    expect(fit.max - fit.min).toBeGreaterThanOrEqual(1);
    expect(fit.min).toBeGreaterThan(2);
    expect(fit.max).toBeLessThan(6);
    const zero = yExtent([3.63, 3.88], true);
    expect(zero.min).toBe(0);
    expect(zero.max).toBeGreaterThan(3.88);
  });

  it("does not clip a negative visible value", () => {
    const extent = yExtent([-0.4, 0.2], true);
    expect(extent.min).toBeLessThan(-0.4);
  });

  it("keeps every month that intersects the window and skips a missing month", () => {
    const points: [string, number | null][] = [
      ["2026-01-01", 3.64],
      ["2026-02-01", null],
      ["2026-03-01", 3.72],
    ];
    const anchors = monthAnchors(points, "2026-01-15", "2026-03-10");
    expect(anchors.map((item) => item.month)).toEqual(["2026-01", "2026-03"]);
    expect(anchors[0].x).toBe("2026-01-15");
    expect(anchors[0].value).toBe(3.64);
    expect(monthAnchors(points, "2026-01-10", "2026-01-20")).toHaveLength(1);
  });

  it("zooms around the pointer date and pans inside the full history", () => {
    const zoomed = zoomAbout("2026-01-02", "2026-11-29", "2026-06-01", 0.5, "1954-07-01", "2026-12-11");
    expect(zoomed.from > "2026-01-02").toBe(true);
    expect(zoomed.to < "2026-11-29").toBe(true);
    const center = utcNoon("2026-06-01");
    const before = center - utcNoon("2026-01-02");
    const after = utcNoon("2026-11-29") - center;
    const nextBefore = center - utcNoon(zoomed.from);
    const nextAfter = utcNoon(zoomed.to) - center;
    expect(Math.abs(nextBefore / before - 0.5)).toBeLessThan(0.08);
    expect(Math.abs(nextAfter / after - 0.5)).toBeLessThan(0.08);
    const panned = panBy("2026-01-02", "2026-11-29", 10 * 86400000, "1954-07-01", "2026-12-11");
    expect(panned.from > "2026-01-02").toBe(true);
    expect(panBy("1954-07-01", "1955-07-01", -30 * 86400000, "1954-07-01", "2026-12-11").from).toBe("1954-07-01");
  });
});
