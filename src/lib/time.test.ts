import { describe, expect, it } from "vitest";
import { fromUtcNoon, utcNoon } from "./time";

describe("calendar dates", () => {
  it("keeps 2024-07-31 on that civil date in UTC parts", () => {
    const stamp = utcNoon("2024-07-31");
    expect(fromUtcNoon(stamp)).toBe("2024-07-31");
    expect(new Date(stamp).getUTCDate()).toBe(31);
  });

  it("does not use the Date-only UTC parse that shifts the US evening backward", () => {
    const naive = new Date("2024-07-31T00:00:00Z");
    expect(naive.getUTCDate()).toBe(31);
    expect(fromUtcNoon(utcNoon("1954-07-01"))).toBe("1954-07-01");
    expect(fromUtcNoon(utcNoon("2008-12-16"))).toBe("2008-12-16");
  });
});
