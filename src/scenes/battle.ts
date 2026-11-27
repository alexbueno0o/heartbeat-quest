// Turn-based battle against the rival. Victoria wins by filling her energy bar.

import story from "../story";
import { h, wait } from "../core/dom";
import { play } from "../core/audio";
import type { Scene } from "../core/director";
import { MAX, change, faceFor, isFull, rivalTurn } from "../game/battle";
import { FIELD, paintBattlefield } from "../gfx/battlefield";
import { burst, centerOf, floatText, shake } from "../gfx/fx";
import { art } from "../gfx/pixels";
import { lang, t, tr } from "../i18n";
import { menu } from "../ui/menu";
import { messageBox } from "../ui/messages";
import { gameScreen } from "../ui/screen";
import { statusBox } from "../ui/status";

export const battle: Scene = (stage, go) => {
  const { partner, battle: cfg } = story;
  const rivalName = tr(cfg.rival.name);
  let energy = 0;
  let alive = true;

  const field = gameScreen(FIELD.width, FIELD.height, paintBattlefield, "field");
  const rival = field.stand(art(cfg.rival.sprite, "rival", rivalName), FIELD.rival.x, FIELD.rival.y + 3, 66);
  const hero = field.stand(
    h("img", { class: "fighter", src: faceFor(0, partner.tired), alt: partner.name }),
    FIELD.player.x,
    196,
    128,
  );
  const rivalBox = statusBox(rivalName, cfg.rival.level, "rival");
  const heroBox = statusBox(partner.name, 1, "hero");
  field.place(rivalBox.el, 10, 10, 118);
  field.place(heroBox.el, 186, 108, 124);

  const box = messageBox();
  const commands = h("div", { class: "commands" });
  const ui = h("section", { class: "panel battle-panel" }, box.el, commands);
  stage.append(h("div", { class: "layout" }, field.el, ui));

  function render() {
    heroBox.set(energy, `${energy}/${MAX}`);
    rivalBox.set(MAX - energy);
    hero.src = faceFor(energy, partner.tired);
  }

  function showCommands() {
    const m = menu(
      [
        { id: "bag", label: t().battle.bag, select: showBag },
        { id: "cheer", label: t().battle.cheer, select: () => void act(cheer()) },
        {
          id: "rest",
          label: t().battle.rest,
          select: () => void act([[t().battle.rested(partner.name)], cfg.rest]),
        },
        { id: "run", label: t().battle.run, select: () => void run() },
      ],
      { label: t().battle.prompt(partner.name), columns: 2 },
    );
    ui.classList.remove("is-bag");
    commands.replaceChildren(m.el);
    box.show(t().battle.prompt(partner.name));
    m.focus();
  }

  function showBag() {
    const items = cfg.items.map((item) => ({
      id: item.id,
      label: tr(item.name),
      icon: art(item.sprite, "menu-icon"),
      meta: `${item.energy > 0 ? "+" : ""}${item.energy}`,
      tone: item.energy > 0 ? ("good" as const) : ("bad" as const),
      select: () => void act([[t().battle.used(partner.name, tr(item.name))], item.energy, item.sprite]),
    }));
    const m = menu([...items, { id: "back", label: t().battle.back, select: showCommands }], {
      label: t().battle.bag,
      columns: 3,
      onBack: showCommands,
    });
    ui.classList.add("is-bag");
    commands.replaceChildren(m.el);
    m.focus();
  }

  const cheer = (): [string[], number] => {
    const lines = story.compliments[lang()];
    return [[t().battle.cheered(lines[Math.floor(Math.random() * lines.length)])], cfg.cheer];
  };

  async function act([lines, amount, sprite]: [string[], number, string?]) {
    ui.classList.remove("is-bag");
    commands.replaceChildren();
    box.el.focus();
    await box.say(lines, { auto: 1600 });
    const result = change(energy, amount);
    energy = result.energy;
    const { x, y } = centerOf(hero);
    if (sprite) burst(x, y - 20, ["#ff6b9d", "#ffd166", "#fff6f4", "#5ee6b7"]);
    floatText(x, y - 40, `${result.delta >= 0 ? "+" : ""}${result.delta}`, amount >= 0 ? "good" : "bad");
    play(amount >= 0 ? "good" : "bad");
    if (amount < 0) shake(hero);
    render();
    await box.say(
      [amount >= 0 ? t().battle.gained(result.delta) : t().battle.lost(partner.name, -result.delta)],
      { auto: 1400 },
    );
    if (!alive) return;
    if (isFull(energy)) {
      await box.say([t().battle.full(partner.name)], { auto: 1600 });
      return void go("evolve");
    }
    await rivalAttacks();
    if (alive) showCommands();
  }

  async function rivalAttacks() {
    const turn = rivalTurn(energy, cfg.moves, Math.random);
    rival.classList.add("lunge");
    await box.say([t().battle.rivalUsed(rivalName, tr(turn.move.name))], { auto: 1400 });
    rival.classList.remove("lunge");
    if (turn.missed) return box.say([t().battle.missed], { auto: 1200 });
    energy = turn.energy;
    hero.classList.add("hit");
    play("bad");
    render();
    await wait(400);
    hero.classList.remove("hit");
    await box.say([t().battle.lost(partner.name, -turn.delta)], { auto: 1400 });
  }

  async function run() {
    commands.replaceChildren();
    await box.say([t().battle.ran], { auto: 1400 });
    void go("hub");
  }

  render();
  void box
    .say([tr(story.lines.battle), t().battle.appeared(rivalName)], { who: story.hero.name })
    .then(() => alive && showCommands());
  return () => {
    alive = false;
    field.stop();
  };
};
