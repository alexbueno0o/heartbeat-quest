// Turns sprite data into crisp images: rendered once to an SVG data URL, so they
// stay sharp at any size. `art()` also accepts plain image paths from the story.

import { PALETTE, SPRITES, type SpriteName } from "./sprites";
import type { Art } from "../core/schema";

const cache = new Map<string, string>();

export const isSprite = (art: Art): art is SpriteName => art in SPRITES;

export function spriteSvg(name: SpriteName): string {
  const rows = SPRITES[name];
  const rects = rows.flatMap((row, y) =>
    [...row].map((ch, x) =>
      ch === "." ? "" : `<rect x="${x}" y="${y}" width="1.02" height="1.02" fill="${PALETTE[ch]}"/>`,
    ),
  );
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${rows[0].length} ${rows.length}" shape-rendering="crispEdges">${rects.join("")}</svg>`;
}

export function artUrl(art: Art): string {
  if (!isSprite(art)) return art;
  if (!cache.has(art)) cache.set(art, `data:image/svg+xml,${encodeURIComponent(spriteSvg(art))}`);
  return cache.get(art)!;
}

export function art(source: Art, className = "sprite", alt = ""): HTMLImageElement {
  const img = new Image();
  img.src = artUrl(source);
  img.className = className;
  img.alt = alt;
  img.draggable = false;
  return img;
}
