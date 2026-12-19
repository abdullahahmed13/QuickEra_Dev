import { notFound } from "next/navigation";
import type { Dictionary } from "./dictionary";
import { getDictionary } from "./dictionary";
import { enabledLocales, isLocale, type Locale } from "./locale";

export function localeParams() {
  return enabledLocales.map((locale) => ({ locale }));
}

export async function resolvePage(params: Promise<{ locale: string }>): Promise<{ locale: Locale; dict: Dictionary }> {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return { locale, dict: getDictionary(locale) };
}
