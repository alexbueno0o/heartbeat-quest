import story from "../story";
import { h } from "../core/dom";
import { play, startMusic } from "../core/audio";
import type { Scene } from "../core/director";
import { settings } from "../core/settings";
import { paintCity } from "../gfx/city";
import { pixelCanvas } from "../gfx/canvas";
import { t, tr } from "../i18n";
import { toolbar } from "../ui/toolbar";

const HEIGHT = 180;
const widthFor = () => Math.round((HEIGHT * innerWidth) / innerHeight);

export const title: Scene = (stage, go) => {
  const city = pixelCanvas(widthFor(), HEIGHT, paintCity, "city");
  const onResize = () => city.resize(widthFor(), HEIGHT);
  const start = () => {
    startMusic(story.music);
    play("good");
    void go(settings.get().introSeen ? "hub" : "intro");
  };
  const onKey = (e: KeyboardEvent) => e.key === "Enter" && start();
  const [first, ...rest] = story.title.split(" ");

  stage.append(
    city.canvas,
    toolbar(() => void go("title")),
    h(
      "div",
      { class: "title-screen" },
      h("h1", { class: "logo" }, h("span", {}, first), h("span", {}, rest.join(" "))),
      h("p", { class: "subtitle" }, tr(story.subtitle)),
      h("button", { class: "press-start", onclick: start }, t().title.start),
    ),
  );
  addEventListener("keydown", onKey);
  addEventListener("resize", onResize);
  return () => {
    city.stop();
    removeEventListener("keydown", onKey);
    removeEventListener("resize", onResize);
  };
};
