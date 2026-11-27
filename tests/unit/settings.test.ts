import { describe, expect, it, vi } from "vitest";
import { createSettings, detectLang } from "../../src/core/settings";

const defaults = { lang: "es" as const, muted: false, plan: "", introSeen: false };

describe("settings", () => {
  it("persists changes and notifies subscribers", () => {
    const store = createSettings("test", defaults, localStorage);
    const listener = vi.fn();
    store.subscribe(listener);
    store.set({ plan: "Sushi" });
    expect(listener).toHaveBeenCalledWith(expect.objectContaining({ plan: "Sushi" }));
    expect(createSettings("test", defaults, localStorage).get().plan).toBe("Sushi");
  });

  it("keeps working when storage is unavailable or corrupt", () => {
    expect(() => createSettings("none", defaults, null).set({ muted: true })).not.toThrow();
    localStorage.setItem("broken", "{not json");
    expect(createSettings("broken", defaults, localStorage).get()).toEqual(defaults);
  });

  it("detects Spanish from the browser languages", () => {
    expect(detectLang(["es-ES", "en"])).toBe("es");
    expect(detectLang(["en-GB"])).toBe("en");
    expect(detectLang([])).toBe("en");
  });
});
