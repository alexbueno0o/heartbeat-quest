// The hub: a cosy bedroom at night, painted with rectangles at 320x180.
// The clock shows the real time and the window gets the odd shooting star.

import { ellipse, fill, line, type Painter } from "./canvas";

export const ROOM = { width: 320, height: 180, floor: 100 };

/** Clickable areas, in room pixels: [x, y, w, h]. */
export const HOTSPOTS = {
  cheer: [112, 6, 108, 70],
  song: [24, 28, 52, 28],
  together: [233, 21, 26, 26],
  plan: [222, 58, 56, 52],
  battle: [284, 26, 34, 76],
} as const;

const WOOD = { light: "#c98f5d", base: "#b07850", dark: "#8e5c3c", deep: "#5a3a2e" };

export const paintRoom: Painter = (g, frame) => {
  wall(g);
  floor(g);
  windowView(g, frame);
  shelf(g, frame);
  clock(g);
  bed(g);
  plant(g);
  desk(g, frame);
  door(g);
};

function wall(g: CanvasRenderingContext2D) {
  fill(g, "#7d6aa8", 0, 0, 320, ROOM.floor);
  for (let x = 0; x < 320; x += 12) fill(g, "#7364a0", x, 0, 6, 84);
  fill(g, "#5b4a85", 0, 0, 320, 4);
  fill(g, "#c79a6b", 0, 84, 320, 2);
  fill(g, "#a3784f", 0, 86, 320, 12);
  for (let x = 6; x < 320; x += 20) fill(g, "#93693f", x, 88, 14, 8);
  fill(g, WOOD.deep, 0, 98, 320, 2);
}

function floor(g: CanvasRenderingContext2D) {
  fill(g, WOOD.base, 0, ROOM.floor, 320, 80);
  for (let y = ROOM.floor, row = 0; y < 180; y += 8, row++) {
    fill(g, WOOD.dark, 0, y, 320, 1);
    fill(g, WOOD.light, 0, y + 1, 320, 1);
    for (let x = (row * 37) % 48; x < 320; x += 48) fill(g, WOOD.dark, x, y, 1, 8);
  }
  fill(g, "rgb(0 0 0 / .18)", 0, ROOM.floor, 320, 4);
  // Rug
  fill(g, "#c9507f", 112, 132, 96, 38);
  fill(g, "#e46d9a", 115, 135, 90, 32);
  fill(g, "#f6a3c0", 120, 140, 80, 22);
  for (let x = 128; x < 196; x += 12) fill(g, "#ffd1e0", x, 149, 6, 4);
}

function windowView(g: CanvasRenderingContext2D, frame: number) {
  fill(g, WOOD.deep, 102, 8, 116, 2);
  fill(g, "#f3e3c3", 118, 12, 84, 56);
  ["#1c1238", "#271646", "#341a52", "#47205d"].forEach((c, i) => fill(g, c, 122, 16 + i * 12, 76, 12));
  for (let i = 0; i < 14; i++) {
    const on = Math.sin(frame / 5 + i * 2) > 0;
    if (on) fill(g, "#fff6f4", 124 + ((i * 29) % 72), 18 + ((i * 17) % 30), 1, 1);
  }
  ellipse(g, "#fff1c9", 186, 25, 5, 5);
  const t = frame % 90;
  if (t < 10) for (let i = 0; i < 5; i++) fill(g, "#fff6f4", 130 + t * 4 - i * 2, 20 + t * 2 - i, 1, 1);
  fill(g, "#f3e3c3", 158, 16, 4, 48);
  fill(g, "#f3e3c3", 122, 38, 76, 3);
  fill(g, "#e5d0a8", 114, 68, 92, 4);
  for (const x of [106, 200]) {
    fill(g, "#ff8fb1", x, 10, 14, 66);
    for (let fx = x + 3; fx < x + 14; fx += 4) fill(g, "#e46d9a", fx, 10, 1, 66);
  }
}

function shelf(g: CanvasRenderingContext2D, frame: number) {
  fill(g, WOOD.dark, 22, 52, 54, 4);
  fill(g, WOOD.deep, 26, 56, 3, 5);
  fill(g, WOOD.deep, 69, 56, 3, 5);
  fill(g, "#ff6b9d", 28, 38, 26, 14);
  fill(g, "#d94c7f", 28, 50, 26, 2);
  for (let x = 31; x < 42; x += 3) for (let y = 41; y < 49; y += 3) fill(g, "#a8233a", x, y, 1, 1);
  ellipse(g, "#ffd166", 47, 44, 3, 3);
  line(g, "#2b1b3d", 50, 38, 56, 28);
  ["#5ee6b7", "#ffd166", "#8b7bd8", "#ef4a63"].forEach((c, i) =>
    fill(g, c, 58 + i * 4, 40 - (i % 2) * 2, 3, 12 + (i % 2) * 2),
  );
  // Notes drifting out of the radio.
  for (let n = 0; n < 2; n++) {
    const p = (frame + n * 20) % 40;
    const x = 36 + n * 8 + Math.round(Math.sin(p / 5) * 2);
    const y = 34 - p / 2;
    fill(g, "#fff6f4", x, y, 2, 2);
    fill(g, "#fff6f4", x + 1, y - 4, 1, 4);
  }
}

function clock(g: CanvasRenderingContext2D) {
  const cx = 246,
    cy = 34;
  ellipse(g, WOOD.deep, cx, cy, 12, 12);
  ellipse(g, "#fff6f4", cx, cy, 10, 10);
  for (const [dx, dy] of [
    [0, -8],
    [8, 0],
    [0, 8],
    [-8, 0],
  ])
    fill(g, "#2b1b3d", cx + dx, cy + dy, 1, 1);
  const now = new Date();
  const hand = (turns: number, length: number, color: string) => {
    const a = turns * Math.PI * 2 - Math.PI / 2;
    line(g, color, cx, cy, Math.round(cx + Math.cos(a) * length), Math.round(cy + Math.sin(a) * length));
  };
  hand(((now.getHours() % 12) + now.getMinutes() / 60) / 12, 5, "#2b1b3d");
  hand(now.getMinutes() / 60, 8, "#2b1b3d");
  hand(now.getSeconds() / 60, 8, "#ef4a63");
}

function bed(g: CanvasRenderingContext2D) {
  fill(g, "rgb(0 0 0 / .2)", 10, 148, 78, 5);
  fill(g, WOOD.dark, 8, 84, 78, 18);
  fill(g, WOOD.light, 10, 86, 74, 2);
  fill(g, "#fff6f4", 12, 100, 70, 46);
  fill(g, "#f0e2e6", 20, 103, 30, 12);
  fill(g, "#8b7bd8", 12, 118, 70, 28);
  for (let y = 122; y < 144; y += 6) fill(g, "#a99cf0", 12, y, 70, 2);
  fill(g, "#6e4630", 8, 146, 78, 4);
}

function plant(g: CanvasRenderingContext2D) {
  fill(g, "#e07a5f", 92, 90, 16, 12);
  fill(g, "#b85a44", 92, 100, 16, 2);
  for (const [x, y, w, h] of [
    [98, 66, 4, 24],
    [90, 74, 8, 6],
    [102, 70, 8, 6],
    [94, 82, 6, 5],
    [102, 80, 7, 5],
  ]) {
    fill(g, "#5fa35a", x, y, w, h);
    fill(g, "#3d7a3a", x, y + h - 1, w, 1);
  }
}

function desk(g: CanvasRenderingContext2D, frame: number) {
  g.globalAlpha = 0.18 + 0.04 * Math.sin(frame / 8);
  ellipse(g, "#ffd166", 266, 92, 26, 14);
  g.globalAlpha = 1;
  fill(g, "rgb(0 0 0 / .2)", 222, 112, 58, 4);
  fill(g, WOOD.dark, 220, 78, 60, 6);
  fill(g, WOOD.base, 224, 84, 52, 22);
  fill(g, WOOD.dark, 228, 88, 20, 8);
  fill(g, "#ffd166", 236, 91, 4, 2);
  fill(g, WOOD.deep, 224, 106, 4, 8);
  fill(g, WOOD.deep, 272, 106, 4, 8);
  fill(g, "#2b1b3d", 268, 62, 2, 16);
  fill(g, "#ffd166", 262, 56, 14, 8);
  fill(g, "#e0a43c", 262, 62, 14, 2);
  fill(g, "#fff6f4", 232, 70, 16, 9);
  line(g, "#c9c4dc", 232, 70, 240, 75);
  line(g, "#c9c4dc", 240, 75, 247, 70);
  fill(g, "#ff6b9d", 239, 73, 3, 2);
  fill(g, "#ef4a63", 252, 72, 10, 7);
  fill(g, "#5ee6b7", 253, 68, 9, 4);
}

function door(g: CanvasRenderingContext2D) {
  fill(g, WOOD.deep, 286, 26, 32, 74);
  fill(g, WOOD.base, 289, 29, 26, 71);
  fill(g, WOOD.dark, 292, 33, 20, 26);
  fill(g, WOOD.dark, 292, 64, 20, 30);
  fill(g, WOOD.light, 292, 33, 20, 1);
  ellipse(g, "#ffd166", 309, 64, 2, 2);
  fill(g, "#5fa35a", 284, 100, 34, 6);
  fill(g, "#3d7a3a", 284, 105, 34, 1);
}
