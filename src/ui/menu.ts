// A menu that feels like a game menu: a blinking cursor, arrow keys, Enter and
// Escape, and plain buttons underneath so touch and screen readers just work.

import { h } from "../core/dom";
import { play } from "../core/audio";

export interface Option {
  label: string;
  icon?: HTMLElement;
  meta?: string;
  tone?: "good" | "bad";
  id?: string;
  select: () => void;
}

export function menu(
  options: Option[],
  {
    label = "Menu",
    columns = 1,
    onBack,
    onCurrent,
  }: { label?: string; columns?: number; onBack?: () => void; onCurrent?: (id?: string) => void } = {},
) {
  const buttons = options.map((o, i) =>
    h(
      "button",
      {
        class: "menu-item",
        role: "menuitem",
        "data-id": o.id,
        onclick: () => choose(i),
        onpointermove: () => current !== i && focus(i),
      },
      o.icon ?? "",
      h("span", { class: "menu-label" }, o.label),
      o.meta ? h("span", { class: `menu-meta ${o.tone ?? ""}` }, o.meta) : "",
    ),
  );
  const el = h(
    "div",
    { class: "menu", role: "menu", "aria-label": label, style: `--cols:${columns}` },
    ...buttons,
  );
  let current = 0;

  function focus(i: number) {
    current = (i + buttons.length) % buttons.length;
    buttons.forEach((b, j) => b.classList.toggle("is-current", j === current));
    onCurrent?.(options[current].id);
    if (el.contains(document.activeElement)) buttons[current].focus();
  }

  function choose(i: number) {
    focus(i);
    play("blip");
    options[i].select();
  }

  el.addEventListener("keydown", (e) => {
    // The grid decides the columns (it changes on small screens), so arrows follow the layout.
    const columns = getComputedStyle(el).gridTemplateColumns.split(" ").length;
    const moves: Record<string, number> = {
      ArrowDown: columns,
      ArrowUp: -columns,
      ArrowRight: 1,
      ArrowLeft: -1,
    };
    if (e.key in moves) {
      e.preventDefault();
      focus(current + moves[e.key]);
      buttons[current].focus();
      play("tick");
    } else if (e.key === "Escape" && onBack) {
      e.preventDefault();
      onBack();
    }
  });

  focus(0);
  return { el, focus: () => buttons[current].focus() };
}
