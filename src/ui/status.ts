// The name, level and bar boxes shown during the battle.

import { h } from "../core/dom";
import { MAX, barTone } from "../game/battle";
import { t } from "../i18n";

export function statusBox(name: string, level: number, side: "hero" | "rival") {
  const fill = h("div", { class: "status-fill" });
  const numbers = h("span", { class: "status-numbers" });
  const bar = h(
    "div",
    {
      class: "status-bar",
      role: "meter",
      "aria-label": `${name} ${t().battle.energy}`,
      "aria-valuemin": 0,
      "aria-valuemax": MAX,
    },
    fill,
  );
  const el = h(
    "div",
    { class: `status status-${side}`, "data-testid": `status-${side}` },
    h("div", { class: "status-head" }, h("b", {}, name), h("span", {}, `${t().battle.level}${level}`)),
    h(
      "div",
      { class: "status-row" },
      h("span", { class: "status-label" }, side === "hero" ? "EN" : "PS"),
      bar,
    ),
    side === "hero" ? numbers : "",
  );

  return {
    el,
    set(value: number, label = "") {
      fill.style.width = `${(value / MAX) * 100}%`;
      fill.dataset.tone = side === "hero" ? barTone(value) : barTone(value) === "low" ? "high" : "low";
      bar.setAttribute("aria-valuenow", String(value));
      numbers.textContent = label;
    },
  };
}
