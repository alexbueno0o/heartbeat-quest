// Pixel window used by every menu panel. Closes on the X button, Escape or a
// click outside, and gives focus back to whatever opened it.

import { h } from "../core/dom";
import { play } from "../core/audio";
import { t } from "../i18n";
import { art } from "../gfx/pixels";

export interface Panel {
  icon: string;
  title: () => string;
  render: (body: HTMLElement) => (() => void) | void;
}

export function openWindow(panel: Panel) {
  const opener = document.activeElement as HTMLElement | null;
  const body = h("div", { class: "window-body" });
  const closeBtn = h(
    "button",
    { class: "window-close", "aria-label": t().close, onclick: () => close() },
    "×",
  );
  const win = h(
    "section",
    { class: "window", role: "dialog", "aria-modal": "true", "aria-labelledby": "window-title" },
    h(
      "header",
      { class: "window-bar" },
      art(panel.icon, "window-icon"),
      h("h2", { id: "window-title" }, panel.title()),
      closeBtn,
    ),
    body,
  );
  const backdrop = h(
    "div",
    { class: "backdrop", onclick: (e: Event) => e.target === backdrop && close() },
    win,
  );
  const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();

  const cleanup = panel.render(body);
  document.body.append(backdrop);
  addEventListener("keydown", onKey);
  closeBtn.focus();
  play("blip");

  function close() {
    cleanup?.();
    removeEventListener("keydown", onKey);
    backdrop.dataset.closing = "";
    setTimeout(() => backdrop.remove(), 180);
    opener?.focus();
  }
  return close;
}
