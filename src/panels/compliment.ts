import { h } from "../core/dom";
import { play } from "../core/audio";
import { wrapIndex } from "../core/random";
import story from "../story";
import { lang, t } from "../i18n";
import type { Panel } from "../ui/window";

export const compliment: Panel = {
  icon: "star",
  title: () => t().cheer.title,
  render(body) {
    const lines = story.compliments[lang()];
    let index = Math.floor(Math.random() * lines.length);
    const quote = h("blockquote", { class: "compliment" }, lines[index]);
    const another = () => {
      index = wrapIndex(index + 1, lines.length);
      quote.textContent = lines[index];
      quote.animate(
        [
          { opacity: 0, transform: "scale(.9)" },
          { opacity: 1, transform: "none" },
        ],
        { duration: 260, easing: "steps(5)" },
      );
      play("good");
    };
    body.append(quote, h("button", { class: "btn", onclick: another }, t().cheer.again));
  },
};
