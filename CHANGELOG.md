# Changelog

## 1.0.0

A full rewrite of the original gift page, now called Heartbeat Quest.

- Rebuilt as a small RPG: title screen, "professor" intro, an interactive bedroom, a turn-based battle and an evolution finale.
- Everything personal moved to `src/story.ts`, checked by tests, so the game can be reused as a gift by anyone.
- Backgrounds painted with code on a low-resolution canvas; item icons and the rival drawn as pixel data.
- Original chiptune soundtrack and sound effects generated in the browser. No audio files.
- Works with mouse, touch and keyboard, in Spanish and English.
- Images reduced from 37 MB to under 400 KB.
- TypeScript with strict checks, unit and end-to-end tests, CI and automatic deploy to GitHub Pages.
- Keeps the original password screen and background song, both set in `story.ts` and optional.
- External GIFs removed.
