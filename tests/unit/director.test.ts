import { describe, expect, it, vi } from "vitest";
import { createDirector, type Scene, type SceneName } from "../../src/core/director";

describe("director", () => {
  it("mounts scenes, cleans up the previous one and never drops a request", async () => {
    vi.useFakeTimers();
    const stage = document.createElement("main");
    const wipe = document.createElement("div");
    const cleanups: string[] = [];
    const scene =
      (name: string): Scene =>
      (el) => {
        el.append(name);
        return () => cleanups.push(name);
      };
    const scenes = Object.fromEntries(
      ["title", "intro", "hub", "battle", "evolve"].map((n) => [n, scene(n)]),
    ) as Record<SceneName, Scene>;
    const go = createDirector(stage, wipe, scenes);

    await go("title");
    expect(stage.textContent).toBe("title");

    const first = go("hub");
    void go("battle"); // asked for while the wipe is still running
    await vi.runAllTimersAsync();
    await first;

    expect(stage.dataset.scene).toBe("battle");
    expect(cleanups).toEqual(["title", "hub"]);
    vi.useRealTimers();
  });
});
