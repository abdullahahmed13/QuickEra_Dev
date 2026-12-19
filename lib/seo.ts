import type { Metadata } from "next";
import { config, SITE_URL } from "./config";
import { enabledLocales, type Locale } from "./locale";

export function pageMetadata({
  locale,
  path,
  title,
  description,
}: {
  locale: Locale;
  path: string;
  title: string;
  description: string;
}): Metadata {
  const base = `${SITE_URL}/${locale}${path}`;
  const ar = `${SITE_URL}/ar${path}`;
  const en = `${SITE_URL}/en${path}`;
  return {
    title,
    description,
    alternates: {
      canonical: base,
      languages: {
        "ar-EG": ar,
        ...(config.englishEnabled && enabledLocales.includes("en") ? { "en-EG": en } : {}),
        "x-default": ar,
      },
    },
    openGraph: {
      title,
      description,
      url: base,
      siteName: "QUICK ERA DEVELOPMENTS",
      locale: locale === "ar" ? "ar_EG" : "en_EG",
      type: "website",
      images: [{ url: `${SITE_URL}/og-star.jpg`, width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image", title, description },
  };
}
