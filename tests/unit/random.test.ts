import { describe, expect, it } from "vitest";
import { dailyIndex, daySeed, seeded, wrapIndex } from "../../src/core/random";

describe("random", () => {
  it("is deterministic for a seed", () => {
    expect(seeded(42)()).toBe(seeded(42)());
  });

  it("picks the same song all day and stays in range", () => {
    const morning = new Date(2026, 10, 27, 8);
    const night = new Date(2026, 10, 27, 23);
    expect(daySeed(morning)).toBe(20261127);
    expect(dailyIndex(20, morning)).toBe(dailyIndex(20, night));
    for (let d = 1; d <= 60; d++) {
      const i = dailyIndex(20, new Date(2026, 0, d));
      expect(i).toBeGreaterThanOrEqual(0);
      expect(i).toBeLessThan(20);
    }
  });

  it("wraps indexes in both directions", () => {
    expect([wrapIndex(-1, 5), wrapIndex(5, 5), wrapIndex(2, 5)]).toEqual([4, 0, 2]);
  });
});
