// Title backdrop: a night city scrolling sideways in three parallax layers.

import { seeded } from "../core/random";
import { ellipse, fill, type Painter } from "./canvas";

const SKY = ["#0f0a24", "#160f33", "#1f1442", "#2a1850", "#3a1d5c", "#4f2366", "#6a2b6c", "#8a3a70"];
const LAYERS = [
  { speed: 0.15, base: 0.62, color: "#2a1a4a", window: "#5e4b8b", seed: 3 },
  { speed: 0.35, base: 0.74, color: "#1d1236", window: "#ffd166", seed: 5 },
  { speed: 0.7, base: 0.86, color: "#120b24", window: "#ff9fc0", seed: 9 },
];

interface Building {
  x: number;
  w: number;
  h: number;
  lights: number;
}

// Each layer is a strip of buildings that repeats every 320px.
const strips = LAYERS.map(({ seed }) => {
  const rand = seeded(seed);
  const out: Building[] = [];
  for (let x = 0; x < 320;) {
    const w = 12 + Math.floor(rand() * 18);
    out.push({ x, w, h: 0.35 + rand() * 0.65, lights: Math.floor(rand() * 1e6) });
    x += w + 1;
  }
  return out;
});

const stars = Array.from({ length: 90 }, (_, i) => ({ x: (i * 97) % 640, y: (i * 53) % 90, phase: i }));

export const paintCity: Painter = (g, frame, W, H) => {
  const band = H / SKY.length;
  SKY.forEach((c, i) => fill(g, c, 0, i * band, W, band + 1));
  for (const s of stars) {
    const on = Math.sin(frame / 6 + s.phase) > -0.3;
    if (s.x < W && on) fill(g, s.phase % 5 ? "#c4b5fd" : "#fff6f4", s.x, s.y, 1, 1);
  }
  ellipse(g, "#fff1c9", W - 40, 26, 10, 10);
  fill(g, "#e9d6a8", W - 44, 22, 3, 3);
  fill(g, "#e9d6a8", W - 37, 29, 2, 2);

  LAYERS.forEach((layer, li) => {
    const offset = (frame * layer.speed) % 320;
    for (let rep = -1; rep * 320 < W + 320; rep++) {
      for (const b of strips[li]) {
        const x = Math.round(b.x + rep * 320 - offset);
        if (x > W || x + b.w < 0) continue;
        const top = Math.round(H * layer.base - b.h * H * 0.32);
        fill(g, layer.color, x, top, b.w, H - top);
        for (let wy = top + 4; wy < H - 6; wy += 5) {
          for (let wx = x + 3; wx < x + b.w - 3; wx += 4) {
            const lit = (b.lights >> ((wx + wy) % 19)) & 1;
            if (lit && Math.sin(frame / 40 + wx * wy) > -0.8) fill(g, layer.window, wx, wy, 2, 2);
          }
        }
      }
    }
  });
  fill(g, "#0b0718", 0, H - 6, W, 6);
};
