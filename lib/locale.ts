import { config } from "./config";

export const locales = ["ar", "en"] as const;
export type Locale = (typeof locales)[number];

/** Locales currently open to visitors. English can be switched off in config. */
export const enabledLocales: readonly Locale[] = config.englishEnabled ? locales : locales.filter((l) => l !== "en");

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function dir(locale: Locale) {
  return locale === "ar" ? "rtl" : "ltr";
}

export function otherLocale(locale: Locale): Locale {
  return locale === "ar" ? "en" : "ar";
}

export function href(locale: Locale, path = "") {
  return `/${locale}${path}`;
}
