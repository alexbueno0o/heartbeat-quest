// Switches between scenes with a pixel wipe. Each scene mounts into the stage
// and may return a cleanup function (timers, listeners, audio). A request made
// during a transition is not lost: it runs as soon as the current one ends.

import { reducedMotion, wait } from "./dom";

export type SceneName = "lock" | "title" | "intro" | "hub" | "battle" | "evolve";
export type Go = (scene: SceneName) => Promise<void>;
export type Cleanup = () => void;
export type Scene = (stage: HTMLElement, go: Go) => Cleanup | void;

export function createDirector(stage: HTMLElement, wipe: HTMLElement, scenes: Record<SceneName, Scene>): Go {
  let cleanup: Cleanup | void;
  let busy = false;
  let queued: SceneName | null = null;

  const go: Go = async (name) => {
    if (busy) {
      queued = name;
      return;
    }
    busy = true;
    const animate = !reducedMotion() && stage.childElementCount > 0;
    if (animate) {
      wipe.dataset.state = "in";
      await wait(360);
    }
    cleanup?.();
    stage.replaceChildren();
    stage.dataset.scene = name;
    cleanup = scenes[name](stage, go);
    if (animate) {
      wipe.dataset.state = "out";
      await wait(360);
    }
    wipe.dataset.state = "";
    busy = false;
    if (queued) {
      const next = queued;
      queued = null;
      await go(next);
    }
  };

  return go;
}
