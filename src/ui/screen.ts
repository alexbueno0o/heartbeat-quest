// The game screen used by the room and the battle: a fixed 16:9 canvas with
// DOM layers placed on top in canvas pixels, so sprites and hotspots line up
// with the painting at any size.

import { h } from "../core/dom";
import { pixelCanvas, type Painter } from "../gfx/canvas";

export function gameScreen(width: number, height: number, paint: Painter, className: string) {
  const painter = pixelCanvas(width, height, paint, "screen-canvas");
  const el = h(
    "div",
    { class: `screen ${className}`, style: `aspect-ratio:${width}/${height}` },
    painter.canvas,
  );

  /** Places an element by its box in canvas pixels. */
  function place<T extends HTMLElement>(child: T, x: number, y: number, w?: number, hgt?: number): T {
    child.style.left = `${(x / width) * 100}%`;
    child.style.top = `${(y / height) * 100}%`;
    if (w !== undefined) child.style.width = `${(w / width) * 100}%`;
    if (hgt !== undefined) child.style.height = `${(hgt / height) * 100}%`;
    el.append(child);
    return child;
  }

  /** Stands a sprite with its feet at (x, y), `tall` canvas pixels high. */
  function stand<T extends HTMLElement>(child: T, x: number, y: number, tall: number): T {
    child.classList.add("standing");
    child.style.left = `${(x / width) * 100}%`;
    child.style.bottom = `${100 - (y / height) * 100}%`;
    child.style.height = `${(tall / height) * 100}%`;
    el.append(child);
    return child;
  }

  return { el, place, stand, stop: painter.stop };
}
