// The evolution: silhouettes flicker faster and faster, a white flash, and the
// evolved sprite appears.

import story from "../story";
import { h, reducedMotion, wait } from "../core/dom";
import { play } from "../core/audio";
import type { Scene } from "../core/director";
import { burst, centerOf } from "../gfx/fx";
import { t, tr } from "../i18n";
import { messageBox } from "../ui/messages";
import { menu } from "../ui/menu";

export const evolve: Scene = (stage, go) => {
  const { partner } = story;
  let alive = true;
  const img = h("img", { class: "evolve-sprite", src: partner.portrait, alt: partner.name });
  const box = messageBox("msg-floating");
  const scene = h(
    "div",
    { class: "evolve-screen" },
    h("div", { class: "rays" }),
    h("div", { class: "evolve-stage" }, h("div", { class: "platform" }), img),
  );
  stage.append(scene, box.el);

  void (async () => {
    box.el.focus();
    await box.say([tr(story.lines.evolving)], { who: story.hero.name, auto: 2600 });
    if (!reducedMotion()) {
      img.classList.add("silhouette");
      for (let gap = 420; gap > 45 && alive; gap *= 0.82) {
        img.src = img.src.endsWith(partner.portrait) ? partner.evolved : partner.portrait;
        play("tick");
        await wait(gap);
      }
      scene.classList.add("flash");
      play("evolve");
      await wait(300);
    }
    if (!alive) return;
    img.src = partner.evolved;
    img.classList.remove("silhouette");
    scene.classList.add("evolved");
    const { x, y } = centerOf(img);
    burst(x, y, ["#ffd166", "#fff6f4", "#5ee6b7", "#ff6b9d"], 36);
    await box.say([t().evolve.done(partner.name, tr(partner.evolvedName))]);
    if (!alive) return;
    const m = menu(
      [
        { id: "again", label: t().evolve.again, select: () => void go("battle") },
        { id: "room", label: t().evolve.back, select: () => void go("hub") },
      ],
      { columns: 2 },
    );
    box.el.replaceWith(Object.assign(m.el, { className: "menu menu-floating" }));
    m.focus();
  })();

  return () => (alive = false);
};
