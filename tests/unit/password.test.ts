import { describe, expect, it } from "vitest";
import { isCorrect } from "../../src/core/password";

describe("password", () => {
  it("accepts the word whatever the case or spaces", () => {
    expect(isCorrect("patata", "patata")).toBe(true);
    expect(isCorrect("  Patata ", "patata")).toBe(true);
  });

  it("rejects anything else", () => {
    expect(isCorrect("", "patata")).toBe(false);
    expect(isCorrect("patatas", "patata")).toBe(false);
  });
});
