// The bedroom. Every menu option is also an object in the room you can tap.

import story from "../story";
import { h } from "../core/dom";
import { play } from "../core/audio";
import type { Scene } from "../core/director";
import { elapsed } from "../core/time";
import { burst, centerOf } from "../gfx/fx";
import { art } from "../gfx/pixels";
import { HOTSPOTS, ROOM, paintRoom } from "../gfx/room";
import { t } from "../i18n";
import { compliment } from "../panels/compliment";
import { planner } from "../panels/planner";
import { song } from "../panels/song";
import { together } from "../panels/together";
import { menu } from "../ui/menu";
import { gameScreen } from "../ui/screen";
import { toolbar } from "../ui/toolbar";
import { openWindow } from "../ui/window";

const SECRET_TAPS = 5;

export const hub: Scene = (stage, go) => {
  const panels = { together, song, plan: planner, cheer: compliment };
  const actions: Record<keyof typeof HOTSPOTS, () => void> = {
    together: () => openWindow(panels.together),
    song: () => openWindow(panels.song),
    plan: () => openWindow(panels.plan),
    cheer: () => openWindow(panels.cheer),
    battle: () => (play("good"), void go("battle")),
  };
  const icons = { together: "clock", song: "music", plan: "letter", cheer: "star", battle: "heart" } as const;

  const room = gameScreen(ROOM.width, ROOM.height, paintRoom, "room");
  room.stand(h("img", { class: "char", src: story.hero.sprite, alt: story.hero.name }), 146, 160, 92);
  const partner = room.stand(
    h("img", { class: "char", src: story.partner.sprite, alt: story.partner.name }),
    176,
    162,
    90,
  );

  let taps = 0;
  partner.addEventListener("click", () => {
    const { x, y } = centerOf(partner);
    burst(x, y, ["#ff6b9d", "#fff6f4"], 10);
    play("blip");
    if (++taps === SECRET_TAPS) void go("evolve");
  });

  const spots = new Map<string, HTMLElement>();
  for (const [key, [x, y, w, hgt]] of Object.entries(HOTSPOTS) as [
    keyof typeof HOTSPOTS,
    readonly number[],
  ][]) {
    const spot = h("button", {
      class: "hotspot",
      "data-id": key,
      "data-label": t().hub[key],
      tabindex: "-1",
      onclick: actions[key],
    });
    spots.set(key, room.place(spot, x, y, w, hgt));
  }
  // The menu and the room are linked: the selected option lights up its object.
  const highlight = (id?: string) =>
    spots.forEach((spot, key) => spot.classList.toggle("is-linked", key === id));

  const options = (Object.keys(actions) as (keyof typeof actions)[]).map((key) => ({
    id: key,
    label: t().hub[key],
    icon: art(icons[key], "menu-icon"),
    select: actions[key],
  }));
  const days = elapsed(new Date(story.together.since), new Date()).days;

  stage.append(
    toolbar(() => void go("hub")),
    h(
      "div",
      { class: "layout" },
      room.el,
      h(
        "section",
        { class: "panel" },
        h(
          "p",
          { class: "panel-status" },
          h("strong", {}, days),
          ` ${t().hub.days}`,
          h("span", { class: "panel-tip" }, t().hub.tip),
        ),
        menu(options, { label: "Menu", columns: 5, onCurrent: highlight }).el,
      ),
    ),
  );
  return room.stop;
};
