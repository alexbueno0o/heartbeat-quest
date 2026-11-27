import "@fontsource/pixelify-sans/400.css";
import "@fontsource/pixelify-sans/700.css";
import "@fontsource/silkscreen/400.css";
import "./styles/tokens.css";
import "./styles/base.css";
import "./styles/ui.css";
import "./styles/scenes.css";

import { createDirector, type Scene, type SceneName } from "./core/director";
import { settings } from "./core/settings";
import story from "./story";
import { battle } from "./scenes/battle";
import { evolve } from "./scenes/evolve";
import { hub } from "./scenes/hub";
import { intro } from "./scenes/intro";
import { lock } from "./scenes/lock";
import { title } from "./scenes/title";

const scenes: Record<SceneName, Scene> = { lock, title, intro, hub, battle, evolve };

document.documentElement.lang = settings.get().lang;
const go = createDirector(document.getElementById("stage")!, document.getElementById("wipe")!, scenes);
void go(story.password ? "lock" : "title");
