import ar from "@/messages/ar.json";
import en from "@/messages/en.json";
import type { Locale } from "./locale";

export type Dictionary = typeof en;

const dictionaries: Record<Locale, Dictionary> = {
  ar: ar as Dictionary,
  en,
};

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
