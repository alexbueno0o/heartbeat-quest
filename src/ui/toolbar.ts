// Sound and language toggles, shown on every scene.

import { h } from "../core/dom";
import { play } from "../core/audio";
import { settings } from "../core/settings";
import { otherLang, t } from "../i18n";

export function toolbar(onLang: () => void) {
  const sound = h(
    "button",
    {
      class: "chip",
      "aria-pressed": String(!settings.get().muted),
      onclick: () => {
        settings.set({ muted: !settings.get().muted });
        sound.setAttribute("aria-pressed", String(!settings.get().muted));
        play("blip");
      },
    },
    t().title.sound,
  );

  const lang = h(
    "button",
    {
      class: "chip",
      lang: otherLang(settings.get().lang),
      onclick: () => {
        settings.set({ lang: otherLang(settings.get().lang) });
        document.documentElement.lang = settings.get().lang;
        play("blip");
        onLang();
      },
    },
    t().title.lang,
  );

  return h("nav", { class: "toolbar", "aria-label": "Settings" }, sound, lang);
}
