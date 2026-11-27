<p align="center">
  <img src="docs/cover.png" alt="Heartbeat Quest title screen: a pixel-art city at night" width="100%">
</p>

<h1 align="center">Heartbeat Quest</h1>

<p align="center">
  A pixel-art love letter disguised as a tiny RPG.<br>
  <a href="https://alexbueno0o.github.io/heartbeat-quest/"><b>Play it in your browser</b></a>
</p>

<p align="center">
  <a href="https://github.com/alexbueno0o/heartbeat-quest/actions/workflows/ci.yml"><img src="https://github.com/alexbueno0o/heartbeat-quest/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <img src="https://img.shields.io/badge/TypeScript-strict-3178c6" alt="TypeScript strict">
  <img src="https://img.shields.io/badge/no_framework-~14_kB_gzip-ff6b9d" alt="Bundle size">
  <img src="https://img.shields.io/badge/license-MIT-c4b5fd" alt="MIT license">
</p>

---

The night before a big medical exam, I wanted to give my girlfriend something to smile about. So I made her a game. She meets the cast on a spotlight, wanders around a cosy pixel bedroom, and then faces her final boss: the syllabus. Win the battle by filling her energy bar with coffee, sushi and a kiss, and she evolves into Dr. Victoria.

It is also built to be reused. **Everything personal lives in one file**, so anyone can turn it into a gift for their own person in an afternoon.

<p align="center">
  <img src="docs/demo.gif" alt="Gameplay: intro, the bedroom, the battle and the evolution" width="100%">
</p>

## Make it yours

1. Fork the repository and put your images in `public/story/`.
2. Edit [`src/story.ts`](src/story.ts): names, texts in each language, your date, songs, items, the rival's moves, an optional password and an optional background song.
3. Run `npm test`. The story tests tell you if an image is missing, a translation is empty or the battle cannot be won.
4. Push. GitHub Actions builds it and publishes it on your own GitHub Pages.

No other file needs to change. Item icons and the rival can be built-in pixel art (`coffee`, `sushi`, `kiss`, `wine`, `notes`, `rival`) or any image path.

## What is inside

- **A password screen**, because the original had one. It is a wink, not security.
- **Title screen** over a night city that scrolls in three parallax layers.
- **A "professor" intro** where each character steps onto the spotlight while the story is told.
- **The bedroom.** Every option is an object you can tap: the clock counts the days together, the radio plays the song of the day, the letter on the desk keeps your plans and the window gives a little boost. The door leads to the battle.
- **A turn-based battle** with a bag, moves, misses and health bars, and an evolution finale.
- **Music.** The story can bring its own song; without one, an original chiptune is synthesised with the Web Audio API. Sound effects are always synthesised.
- **Spanish and English**, detected from the browser and switchable at any time.

<p align="center">
  <img src="docs/screens.png" alt="The bedroom, the battle and the evolution" width="100%">
</p>

## How it is built

TypeScript and Vite, with no framework.

```
src/
  story.ts        everything personal: the only file you edit
  core/           scene director, settings, audio engine, story schema, helpers
  gfx/            painters for the city, the room and the battlefield; pixel sprites as data
  game/           battle rules as pure functions
  ui/             message box, menus, windows, game screen, status boxes
  scenes/         title, intro, hub, battle, evolve
  panels/         one file per window in the room
  i18n/           interface texts in Spanish and English
```

A few choices worth mentioning:

- **Content and engine are separate.** `story.ts` is plain data checked against a typed schema, and the engine never contains a name, a date or a line of dialogue.
- **Backgrounds are painted with code** on a 320×180 canvas and scaled with nearest-neighbour, so every pixel is real. The clock in the room even shows the actual time.
- **Sprites and hotspots are placed in canvas pixels**, so they stay glued to the painting at any screen size.
- **One menu component** drives the room, the battle and the bag: arrow keys, Enter and Escape on desktop, big tap targets on phones.
- **Scenes clean up after themselves.** Each one returns a function that stops its timers, listeners and canvas.

## Run it locally

```bash
npm install
npm run dev        # http://localhost:5173
```

| Command            | What it does                                                                                                     |
| ------------------ | ---------------------------------------------------------------------------------------------------------------- |
| `npm run check`    | Lint, unit tests and production build                                                                            |
| `npm test`         | Unit tests for the battle rules, helpers and the story file                                                      |
| `npm run test:e2e` | Plays the whole game in Chromium on desktop and mobile, and checks that no character is cut off or fails to load |

Every push to `main` runs the same checks on GitHub Actions and, if they pass, deploys to GitHub Pages.

## License

Code under the [MIT license](LICENSE). The character artwork in `public/story` is personal and not licensed for reuse.
