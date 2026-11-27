// Small persisted settings store. Storage can be blocked (private mode), so it
// degrades to memory instead of throwing.

import type { Lang } from "./schema";

export interface Settings {
  lang: Lang;
  muted: boolean;
  plan: string;
  introSeen: boolean;
}

type Listener = (s: Settings) => void;

export function createSettings(key: string, defaults: Settings, storage: Storage | null = safeStorage()) {
  let state: Settings = { ...defaults, ...read() };
  const listeners = new Set<Listener>();

  function read(): Partial<Settings> {
    try {
      return JSON.parse(storage?.getItem(key) ?? "{}");
    } catch {
      return {};
    }
  }

  return {
    get: () => state,
    set(patch: Partial<Settings>) {
      state = { ...state, ...patch };
      try {
        storage?.setItem(key, JSON.stringify(state));
      } catch {
        /* keep working in memory */
      }
      listeners.forEach((fn) => fn(state));
    },
    subscribe(fn: Listener) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
  };
}

function safeStorage(): Storage | null {
  try {
    return typeof localStorage === "undefined" ? null : localStorage;
  } catch {
    return null;
  }
}

export const detectLang = (languages: readonly string[]): Lang =>
  languages.some((l) => l.toLowerCase().startsWith("es")) ? "es" : "en";

export const settings = createSettings("heartbeat-quest", {
  lang: detectLang(typeof navigator === "undefined" ? [] : navigator.languages),
  muted: false,
  plan: "",
  introSeen: false,
});
