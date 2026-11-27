// Juice: pixel bursts, floating numbers and screen shake. All of it is plain DOM
// animated with the Web Animations API, and all of it is skipped on reduced motion.

import { h, reducedMotion } from "../core/dom";

const layer = () => document.getElementById("fx")!;

export function burst(x: number, y: number, colors: string[], count = 18) {
  if (reducedMotion()) return;
  for (let i = 0; i < count; i++) {
    const size = 4 + Math.round(Math.random() * 2) * 2;
    const p = h("i", {
      class: "px",
      style: `left:${x}px;top:${y}px;width:${size}px;height:${size}px;background:${colors[i % colors.length]}`,
    });
    layer().append(p);
    const angle = (Math.PI * 2 * i) / count + Math.random() * 0.4;
    const dist = 50 + Math.random() * 70;
    p.animate(
      [
        { transform: "translate(-50%,-50%)", opacity: 1 },
        {
          transform: `translate(calc(-50% + ${Math.cos(angle) * dist}px), calc(-50% + ${Math.sin(angle) * dist + 30}px))`,
          opacity: 0,
        },
      ],
      { duration: 650 + Math.random() * 300, easing: "steps(10)" },
    ).onfinish = () => p.remove();
  }
}

export function floatText(x: number, y: number, text: string, tone: "good" | "bad") {
  const el = h("b", { class: `float-text ${tone}`, style: `left:${x}px;top:${y}px` }, text);
  layer().append(el);
  el.animate(
    [
      { transform: "translate(-50%, 0) scale(.6)", opacity: 0 },
      { transform: "translate(-50%, -24px) scale(1.15)", opacity: 1, offset: 0.25 },
      { transform: "translate(-50%, -64px) scale(1)", opacity: 0 },
    ],
    { duration: 1000, easing: "ease-out" },
  ).onfinish = () => el.remove();
}

export function shake(el: HTMLElement) {
  if (reducedMotion()) return;
  el.animate(
    [0, -6, 6, -4, 4, 0].map((x) => ({ transform: `translateX(${x}px)` })),
    { duration: 320, easing: "steps(6)" },
  );
}

export const centerOf = (el: Element) => {
  const r = el.getBoundingClientRect();
  return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
};
