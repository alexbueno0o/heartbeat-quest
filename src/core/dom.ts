// A tiny hyperscript helper: h("button", { class: "btn", onclick }, "Play")

type Child = Node | string | number | false | null | undefined;
type Props = Record<string, string | number | boolean | EventListener | undefined>;

export function h<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  props: Props = {},
  ...children: Child[]
): HTMLElementTagNameMap[K] {
  const el = document.createElement(tag);
  for (const [key, value] of Object.entries(props)) {
    if (value === undefined || value === false) continue;
    if (key.startsWith("on") && typeof value === "function") {
      el.addEventListener(key.slice(2), value);
    } else {
      el.setAttribute(key, value === true ? "" : String(value));
    }
  }
  el.append(...children.filter((c): c is Node | string | number => c !== false && c != null).map(toNode));
  return el;
}

const toNode = (c: Node | string | number) => (c instanceof Node ? c : document.createTextNode(String(c)));

export const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

export const reducedMotion = () =>
  typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
