// The classic message box. `say()` types each line, waits for a tap or a key and
// resolves when the last one is acknowledged. With `auto`, lines move on by themselves.

import { h, wait } from "../core/dom";
import { play } from "../core/audio";
import { typewriter } from "../core/typewriter";

export function messageBox(className = "") {
  const speaker = h("span", { class: "msg-speaker", hidden: true });
  const text = h("p", { class: "msg-text", "aria-live": "polite" });
  const el = h(
    "div",
    { class: `msg ${className}`, role: "button", tabindex: "0" },
    speaker,
    text,
    h("span", { class: "msg-next", "aria-hidden": "true" }, "▼"),
  );
  let advance: (() => void) | null = null;

  const next = () => advance?.();
  el.addEventListener("click", next);
  el.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      next();
    }
  });

  async function say(lines: string[], options: { who?: string; auto?: number } = {}) {
    speaker.hidden = !options.who;
    speaker.textContent = options.who ?? "";
    for (const line of lines) {
      el.classList.remove("is-done");
      const writer = typewriter(text, line, (n) => n % 3 === 0 && play("tick"));
      advance = writer.skip;
      await writer.done;
      el.classList.add("is-done");
      await new Promise<void>((resolve) => {
        advance = () => (play("blip"), resolve());
        if (options.auto) void wait(options.auto).then(resolve);
      });
    }
    advance = null;
  }

  /** Shows a line without waiting, e.g. "What will Victoria do?". */
  function show(line: string) {
    speaker.hidden = true;
    text.textContent = line;
    el.classList.remove("is-done");
  }

  return { el, say, show };
}
