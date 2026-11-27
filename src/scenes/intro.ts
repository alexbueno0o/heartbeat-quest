// Right after the password: the hero says hello with a speech bubble, just like
// the original gift.

import story from "../story";
import { h } from "../core/dom";
import type { Scene } from "../core/director";
import { settings } from "../core/settings";
import { lang } from "../i18n";
import { messageBox } from "../ui/messages";

export const intro: Scene = (stage, go) => {
  let alive = true;
  const bubble = messageBox("bubble");
  stage.append(
    h(
      "div",
      { class: "intro-screen" },
      h(
        "div",
        { class: "talk" },
        bubble.el,
        h("img", { class: "talk-sprite", src: story.intro.sprite, alt: story.hero.name }),
      ),
    ),
  );
  bubble.el.focus();

  void bubble.say(story.intro.lines[lang()]).then(() => {
    if (!alive) return;
    settings.set({ introSeen: true });
    void go("hub");
  });

  return () => (alive = false);
};
