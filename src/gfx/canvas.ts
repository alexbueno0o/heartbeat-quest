// A low-resolution canvas scaled up with nearest-neighbour, so every pixel is a
// real pixel. Repaints at a retro frame rate and stops cleanly with the scene.

import { reducedMotion } from "../core/dom";

export type Painter = (g: CanvasRenderingContext2D, frame: number, width: number, height: number) => void;

export function pixelCanvas(
  width: number,
  height: number,
  paint: Painter,
  className = "pixel-canvas",
  fps = 12,
) {
  const canvas = document.createElement("canvas");
  canvas.className = className;
  canvas.setAttribute("aria-hidden", "true");
  canvas.width = width;
  canvas.height = height;
  const g = canvas.getContext("2d")!;
  let frame = 0;
  let last = 0;
  let raf = 0;

  const tick = (time: number) => {
    raf = requestAnimationFrame(tick);
    if (time - last < 1000 / fps) return;
    last = time;
    paint(g, frame++, canvas.width, canvas.height);
  };

  paint(g, frame, width, height);
  if (!reducedMotion()) raf = requestAnimationFrame(tick);

  return {
    canvas,
    resize(w: number, h: number) {
      canvas.width = w;
      canvas.height = h;
      paint(g, frame, w, h);
    },
    stop: () => cancelAnimationFrame(raf),
  };
}

/** Shorthand used by every painter. */
export const fill = (
  g: CanvasRenderingContext2D,
  color: string,
  x: number,
  y: number,
  w: number,
  h: number,
) => {
  g.fillStyle = color;
  g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
};

export function ellipse(
  g: CanvasRenderingContext2D,
  color: string,
  cx: number,
  cy: number,
  rx: number,
  ry: number,
) {
  g.fillStyle = color;
  for (let y = -ry; y <= ry; y++) {
    const half = Math.round(rx * Math.sqrt(1 - (y * y) / (ry * ry)));
    g.fillRect(cx - half, cy + y, half * 2, 1);
  }
}

export function line(
  g: CanvasRenderingContext2D,
  color: string,
  x0: number,
  y0: number,
  x1: number,
  y1: number,
) {
  g.fillStyle = color;
  const steps = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0));
  for (let i = 0; i <= steps; i++) {
    g.fillRect(Math.round(x0 + ((x1 - x0) * i) / steps), Math.round(y0 + ((y1 - y0) * i) / steps), 1, 1);
  }
}
