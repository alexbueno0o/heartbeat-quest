import { h } from "../core/dom";
import { settings } from "../core/settings";
import story from "../story";
import { t, tr } from "../i18n";
import type { Panel } from "../ui/window";

// Saves as you type; the note is still there the next time she opens the game.
export const planner: Panel = {
  icon: "letter",
  title: () => t().plan.title,
  render(body) {
    const status = h("span", { class: "muted", "aria-live": "polite" });
    let timer: number | undefined;
    const note = h("textarea", {
      class: "note-field",
      rows: 4,
      maxlength: 280,
      placeholder: tr(story.plan.placeholder),
      "aria-label": t().plan.title,
      oninput: () => {
        clearTimeout(timer);
        timer = window.setTimeout(() => {
          settings.set({ plan: note.value });
          status.textContent = t().plan.saved;
        }, 400);
      },
    });
    note.value = settings.get().plan;
    body.append(h("p", {}, tr(story.plan.hint)), note, status);
    return () => clearTimeout(timer);
  },
};
