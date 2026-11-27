// The battle rules, kept pure so they can be tested without a browser.
// Victoria's energy is her health bar, except here the goal is to fill it.

import type { Art, Move } from "../core/schema";

export const MAX = 100;

export const clamp = (energy: number) => Math.min(MAX, Math.max(0, Math.round(energy)));

export const isFull = (energy: number) => energy >= MAX;

/** Applies a change and reports how much actually changed after clamping. */
export function change(energy: number, amount: number) {
  const next = clamp(energy + amount);
  return { energy: next, delta: next - energy };
}

export interface RivalTurn {
  move: Move;
  missed: boolean;
  energy: number;
  delta: number;
}

/** The rival picks a random move. One in five attacks misses, and it never wins outright. */
export function rivalTurn(energy: number, moves: Move[], rand: () => number): RivalTurn {
  const move = moves[Math.floor(rand() * moves.length)];
  const missed = rand() < 0.2;
  const result = missed ? { energy, delta: 0 } : change(energy, -move.damage);
  return { move, missed, ...result };
}

/** Splits the bar into as many slices as there are faces: 0-19% is the first, 80-100% the last. */
export function faceFor(energy: number, faces: Art[]): Art {
  return faces[Math.min(faces.length - 1, Math.floor((clamp(energy) / MAX) * faces.length))];
}

export function barTone(energy: number): "low" | "mid" | "high" {
  return energy < 34 ? "low" : energy < 67 ? "mid" : "high";
}
