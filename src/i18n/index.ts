import { es } from "./es";
import { en } from "./en";
import { settings } from "../core/settings";
import type { Lang, Text } from "../core/schema";

export type Dict = typeof es;

const dictionaries: Record<Lang, Dict> = { es, en };

export const lang = (): Lang => settings.get().lang;

/** Interface texts in the current language. */
export const t = (): Dict => dictionaries[lang()];

/** Picks the current language from a story text. */
export const tr = (text: Text): string => text[lang()];

export const otherLang = (l: Lang): Lang => (l === "es" ? "en" : "es");
