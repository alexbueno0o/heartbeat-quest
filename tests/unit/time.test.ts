import { describe, expect, it } from "vitest";
import { daysToAnniversary, elapsed, pad2 } from "../../src/core/time";

describe("time", () => {
  const since = new Date(2025, 7, 2);

  it("breaks elapsed time into days, hours, minutes and seconds", () => {
    expect(elapsed(since, new Date(2025, 7, 3, 4, 5, 6))).toEqual({
      days: 1,
      hours: 4,
      minutes: 5,
      seconds: 6,
    });
  });

  it("never goes negative", () => {
    expect(elapsed(since, new Date(2020, 0, 1)).days).toBe(0);
  });

  it("counts days to the next anniversary, rolling over the year", () => {
    expect(daysToAnniversary(since, new Date(2026, 7, 2, 18))).toBe(0);
    expect(daysToAnniversary(since, new Date(2026, 7, 1))).toBe(1);
    expect(daysToAnniversary(since, new Date(2026, 7, 3))).toBe(364);
  });

  it("pads to two digits", () => {
    expect([pad2(3), pad2(42)]).toEqual(["03", "42"]);
  });
});
