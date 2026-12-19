import { expect, it } from "vitest";
import { observation, policyDate } from "./lookup";

it("selects the last available week, even across months, without looking ahead", () => {
  const points: [string, number | null][] = [["2024-01-26", 1], ["2024-02-02", 2], ["2024-02-09", 3]];
  expect(observation(points, "weekly", "2024-02-01")?.value).toBe(1);
  expect(observation(points, "weekly", "2024-02-09")?.value).toBe(3);
  expect(observation(points, "weekly", "2024-01-01")).toBeNull();
  expect(observation(points, "daily", "2024-02-01")).toBeUndefined();
  expect(observation(points.slice(0, 1), "monthly", "2024-01-31")?.value).toBe(1);
});

it("uses month end unless the selected range or data ends earlier", () => {
  expect(policyDate("2024-02-01", true, "2024-03-10")).toEqual({ date: "2024-02-29", label: "月末" });
  expect(policyDate("2024-02-01", true, "2024-02-16")).toEqual({ date: "2024-02-16", label: "截至" });
  expect(policyDate("2024-02-01", false, "2024-02-16").date).toBe("2024-02-01");
});
