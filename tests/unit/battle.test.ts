import { describe, expect, it } from "vitest";
import { barTone, change, clamp, faceFor, isFull, rivalTurn } from "../../src/game/battle";

const faces = ["a", "b", "c", "d", "e"];
const moves = [
  { name: { es: "A", en: "A" }, damage: 6 },
  { name: { es: "B", en: "B" }, damage: 10 },
];
const sequence =
  (...values: number[]) =>
  () =>
    values.shift() ?? 0;

describe("battle", () => {
  it("clamps energy between 0 and 100 and reports the real change", () => {
    expect(change(90, 25)).toEqual({ energy: 100, delta: 10 });
    expect(change(5, -15)).toEqual({ energy: 0, delta: -5 });
    expect(clamp(42.6)).toBe(43);
  });

  it("is full only at the top of the bar", () => {
    expect(isFull(99)).toBe(false);
    expect(isFull(100)).toBe(true);
  });

  it("shows a more awake face every fifth of the bar", () => {
    expect([0, 19, 20, 79, 80, 100].map((e) => faceFor(e, faces))).toEqual(["a", "a", "b", "d", "e", "e"]);
  });

  it("lets the rival hit or miss", () => {
    const hit = rivalTurn(50, moves, sequence(0.9, 0.5));
    expect(hit).toMatchObject({ missed: false, energy: 40, delta: -10 });
    const miss = rivalTurn(50, moves, sequence(0.1, 0.1));
    expect(miss).toMatchObject({ missed: true, energy: 50, delta: 0 });
  });

  it("never takes energy below zero", () => {
    expect(rivalTurn(3, moves, sequence(0.9, 0.9)).energy).toBe(0);
  });

  it("colours the bar by how full it is", () => {
    expect([barTone(10), barTone(50), barTone(90)]).toEqual(["low", "mid", "high"]);
  });
});
