import story from "../story";
import { h } from "../core/dom";
import { dailyIndex, wrapIndex } from "../core/random";
import { t } from "../i18n";
import type { Panel } from "../ui/window";

export const song: Panel = {
  icon: "music",
  title: () => t().song.title,
  render(body) {
    let index = dailyIndex(story.songs.length, new Date());
    const frame = h("iframe", {
      class: "song-frame",
      title: t().song.title,
      loading: "lazy",
      allow: "autoplay; clipboard-write; encrypted-media",
    });
    const show = (step: number) => {
      index = wrapIndex(index + step, story.songs.length);
      frame.src = `https://open.spotify.com/embed/track/${story.songs[index]}?theme=0`;
    };
    body.append(
      frame,
      h(
        "div",
        { class: "row" },
        h("button", { class: "btn", onclick: () => show(-1) }, `◀ ${t().song.prev}`),
        h("button", { class: "btn", onclick: () => show(1) }, `${t().song.next} ▶`),
      ),
    );
    show(0);
  },
};
