import { afterEach, expect, it, vi } from "vitest";
import { loadJson } from "./load";
import { freshness, indexPoints, observation } from "./lookup";

afterEach(() => { vi.unstubAllGlobals(); });

it("shares in-flight requests and allows a retry after failure", async () => {
  const fetcher = vi.fn().mockResolvedValueOnce(new Response("", { status: 503 }))
    .mockResolvedValueOnce(new Response("[1]"));
  vi.stubGlobal("fetch", fetcher);
  const task = loadJson("series");
  expect(loadJson("series")).toBe(task);
  await expect(task).rejects.toThrow("503");
  await expect(loadJson("series")).resolves.toEqual([1]);
  expect(fetcher).toHaveBeenCalledTimes(2);
});

it("reuses an index without reusing it for a replacement series", () => {
  const points: [string, number | null][] = [["2025-01-31", 1], ["2025-02-07", null]];
  expect(indexPoints(points)).toBe(indexPoints(points));
  expect(indexPoints([...points])).not.toBe(indexPoints(points));
  expect(observation(points, "weekly", "2025-02-08")?.value).toBe(1);
  expect(observation(points, "daily", "2025-02-07")?.value).toBeNull();
});

it("distinguishes period dates, empty observations and lag thresholds", () => {
  expect(freshness([], "daily", "2025-02-10")).toContain("暂无");
  expect(freshness([["2025-01-01", 0]], "monthly", "2025-02-10")).toBe("最新 2025-01");
  expect(freshness([["2025-01-01", 1], ["2025-02-10", null]], "weekly", "2025-02-10")).toContain("可能滞后");
});

import targetData from "../../public/data/target.json";
import { levelOn } from "./lookup";
import type { TargetPayload } from "../types";

it("switches from reconstructed to official targets and then to ranges", () => {
  const target = targetData as TargetPayload;
  expect(levelOn("1994-02-03", target)?.lower).toBe(3);
  expect(levelOn("1994-02-04", target)?.lower).toBe(3.25);
  expect(levelOn("2008-12-15", target)?.lower).toBe(1);
  expect(levelOn("2008-12-16", target)).toEqual({kind: "range", lower: 0, upper: 0.25});
});
