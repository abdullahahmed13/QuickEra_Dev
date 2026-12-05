import { notFound } from "next/navigation";
import type { Dictionary } from "./dictionary";
import { getDictionary } from "./dictionary";
import { isLocale, locales, type Locale } from "./locale";

export function localeParams() {
  return locales.map((locale) => ({ locale }));
}

export async function resolvePage(params: Promise<{ locale: string }>): Promise<{ locale: Locale; dict: Dictionary }> {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return { locale, dict: getDictionary(locale) };
}
