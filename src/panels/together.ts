import story from "../story";
import { h } from "../core/dom";
import { daysToAnniversary, elapsed, pad2 } from "../core/time";
import { t } from "../i18n";
import type { Panel } from "../ui/window";

export const together: Panel = {
  icon: "clock",
  title: () => t().together.title,
  render(body) {
    const cells = t().together.units.map((unit) => {
      const value = h("strong", { class: "counter-value" });
      body.append(h("div", { class: "counter" }, value, h("span", {}, unit)));
      return value;
    });
    const next = h("p", { class: "muted" });
    body.classList.add("counters");
    body.after(next);

    const update = () => {
      const now = new Date();
      const since = new Date(story.together.since);
      const e = elapsed(since, now);
      [e.days, e.hours, e.minutes, e.seconds].forEach(
        (v, i) => (cells[i].textContent = i ? pad2(v) : String(v)),
      );
      next.textContent = t().together.next(daysToAnniversary(since, now));
    };
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  },
};
