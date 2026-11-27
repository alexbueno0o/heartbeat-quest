// Guards the one file people edit: if a story is incomplete, these tests say what is missing.

import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import story from "../../src/story";
import { isSprite } from "../../src/gfx/pixels";
import { BASS, LEAD, frequency, parse } from "../../src/core/music";
import { PALETTE, SPRITES } from "../../src/gfx/sprites";
import { en } from "../../src/i18n/en";
import { es } from "../../src/i18n/es";

const LANGS = ["es", "en"] as const;
const assetExists = (art: string) => isSprite(art) || existsSync(`public/${art}`);

const texts = (value: unknown, path = "story"): [string, unknown][] => {
  if (value && typeof value === "object" && "es" in value && "en" in value) return [[path, value]];
  if (value && typeof value === "object")
    return Object.entries(value).flatMap(([k, v]) => texts(v, `${path}.${k}`));
  return [];
};

describe("story", () => {
  it("points to images that exist", () => {
    const { hero, partner, battle } = story;
    const all = [
      hero.sprite,
      partner.sprite,
      partner.portrait,
      partner.evolved,
      ...partner.tired,
      battle.rival.sprite,
      ...battle.items.map((i) => i.sprite),
    ];
    for (const art of all) expect(assetExists(art), art).toBe(true);
  });

  it("has every text in every language", () => {
    for (const [path, value] of texts(story)) {
      for (const lang of LANGS)
        expect((value as Record<string, unknown>)[lang], `${path}.${lang}`).toBeTruthy();
    }
    expect(story.compliments.es.length).toBe(story.compliments.en.length);
    expect(story.intro.lines.es.length).toBe(story.intro.lines.en.length);
  });

  it("has a valid date, songs and a winnable battle", () => {
    expect(Number.isNaN(new Date(story.together.since).getTime())).toBe(false);
    expect(story.songs.every((id) => /^[A-Za-z0-9]{22}$/.test(id))).toBe(true);
    expect(
      story.battle.items.some((i) => i.energy > Math.max(...story.battle.moves.map((m) => m.damage))),
    ).toBe(true);
    expect(new Set(story.battle.items.map((i) => i.id)).size).toBe(story.battle.items.length);
  });
});

describe("engine content", () => {
  const shape = (v: unknown): unknown =>
    Array.isArray(v)
      ? "list"
      : v && typeof v === "object"
        ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, shape(x)]))
        : typeof v;

  it("has the same interface texts in both languages", () => {
    expect(shape(en)).toEqual(shape(es));
  });

  it("draws sprites as rectangles using only palette colours", () => {
    for (const [name, rows] of Object.entries(SPRITES)) {
      expect(new Set(rows.map((r) => r.length)).size, name).toBe(1);
      for (const ch of rows.join("")) expect(ch === "." || ch in PALETTE, `${name}: ${ch}`).toBe(true);
    }
  });

  it("only uses valid notes in the music", () => {
    expect(frequency("A4")).toBeCloseTo(440);
    expect(frequency("-")).toBeNull();
    for (const note of [...parse(LEAD), ...parse(BASS)])
      expect(note === "-" || frequency(note) !== null, note).toBe(true);
    expect(parse(LEAD).length).toBe(parse(BASS).length * 2);
  });
});
