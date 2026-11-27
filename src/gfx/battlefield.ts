// Battle backdrop in the style of the handheld classics: a dusk sky, a campus on
// the horizon, striped grass and the two oval platforms.

import { ellipse, fill, type Painter } from "./canvas";

export const FIELD = {
  width: 320,
  height: 180,
  rival: { x: 236, y: 82, rx: 58, ry: 13 },
  player: { x: 86, y: 166, rx: 76, ry: 16 },
};

const SKY = ["#ffe3ea", "#fbd3e1", "#f5c3d8", "#eeb3cf", "#e3a5c8"];

export const paintBattlefield: Painter = (g, frame) => {
  SKY.forEach((c, i) => fill(g, c, 0, i * 12, 320, 12));
  for (const [x, y, w] of [
    [30, 12, 34],
    [150, 22, 26],
    [250, 8, 40],
  ]) {
    const dx = Math.round((x + frame * 0.2) % 360) - 40;
    fill(g, "#fff6f4", dx, y, w, 4);
    fill(g, "#fff6f4", dx + 6, y - 3, w - 14, 3);
  }
  campus(g);
  fill(g, "#a6dc8f", 0, 60, 320, 120);
  for (let y = 64, i = 0; y < 180; y += 6 + i++) fill(g, "#b8e6a3", 0, y, 320, 2);
  platform(g, FIELD.rival);
  platform(g, FIELD.player);
};

function campus(g: CanvasRenderingContext2D) {
  const c = "#d593b9";
  fill(g, c, 0, 46, 320, 14);
  for (const [x, w, h] of [
    [10, 30, 22],
    [48, 18, 30],
    [70, 40, 18],
    [120, 16, 26],
    [190, 50, 20],
    [250, 22, 34],
    [280, 36, 16],
  ]) {
    fill(g, c, x, 60 - h, w, h);
    for (let wy = 64 - h; wy < 58; wy += 5)
      for (let wx = x + 3; wx < x + w - 2; wx += 5) fill(g, "#f0c0d8", wx, wy, 2, 2);
  }
  fill(g, c, 132, 18, 6, 22);
  fill(g, "#ffd166", 133, 22, 4, 4);
}

function platform(g: CanvasRenderingContext2D, p: { x: number; y: number; rx: number; ry: number }) {
  ellipse(g, "#4e8f47", p.x, p.y + 2, p.rx, p.ry);
  ellipse(g, "#6fb35f", p.x, p.y, p.rx, p.ry);
  ellipse(g, "#93d17f", p.x, p.y - 2, p.rx - 8, p.ry - 5);
}
