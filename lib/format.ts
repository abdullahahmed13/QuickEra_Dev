import { config } from "./config";
import type { Locale } from "./locale";

/** Western digits in both locales unless config.westernDigits is false. */
export function formatNumber(value: number, locale: Locale, digits = 0) {
  const formatted = new Intl.NumberFormat("en-US", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(value);
  if (config.westernDigits) return formatted;
  const map = "٠١٢٣٤٥٦٧٨٩";
  return formatted.replace(/\d/g, (d) => map[Number(d)]);
}

export function formatCurrency(value: number | null, locale: Locale) {
  if (value === null) return null;
  const n = formatNumber(value, locale, 2);
  return locale === "ar" ? `${n} ج.م` : `EGP ${n}`;
}

export function formatDate(iso: string, locale: Locale) {
  return new Intl.DateTimeFormat(locale === "ar" ? "ar-EG" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: config.timezone,
    numberingSystem: config.westernDigits ? "latn" : "arab",
  }).format(new Date(iso));
}
