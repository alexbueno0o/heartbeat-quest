// The first screen: a password only she knows. Not security, just a wink.

import story from "../story";
import { h } from "../core/dom";
import { play, startMusic } from "../core/audio";
import type { Scene } from "../core/director";
import { isCorrect } from "../core/password";
import { paintCity } from "../gfx/city";
import { pixelCanvas } from "../gfx/canvas";
import { shake } from "../gfx/fx";
import { art } from "../gfx/pixels";
import { t } from "../i18n";
import { toolbar } from "../ui/toolbar";

export const lock: Scene = (stage, go) => {
  const city = pixelCanvas(Math.round((180 * innerWidth) / innerHeight), 180, paintCity, "city");
  const error = h("p", { class: "lock-error", "aria-live": "assertive" });
  const input = h("input", {
    class: "note-field lock-input",
    type: "password",
    autocomplete: "off",
    autocapitalize: "off",
    "aria-label": t().lock.title,
  });

  const submit = (e: Event) => {
    e.preventDefault();
    if (isCorrect(input.value, story.password ?? "")) {
      startMusic(story.music); // the tap that unlocks is also the one browsers need to allow sound
      play("good");
      void go("title");
    } else {
      play("bad");
      shake(card);
      error.textContent = t().lock.wrong;
      input.select();
    }
  };

  const card = h(
    "form",
    { class: "lock box", onsubmit: submit },
    art("lock", "lock-icon"),
    h("h1", { class: "lock-title" }, t().lock.title),
    h("p", { class: "lock-hint" }, t().lock.hint),
    input,
    error,
    h("button", { class: "btn", type: "submit" }, t().lock.enter),
  );

  stage.append(
    city.canvas,
    toolbar(() => void go("lock")),
    h("div", { class: "lock-screen" }, card),
  );
  input.focus();
  return city.stop;
};
