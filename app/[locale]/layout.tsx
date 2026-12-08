import type { Metadata } from "next";
import { notFound } from "next/navigation";
import "../globals.css";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import WhatsAppButton from "@/components/WhatsAppButton";
import StarLoader from "@/components/StarLoader";
import ScrollToTop from "@/components/ScrollToTop";
import { SITE_URL } from "@/lib/config";
import { getDictionary } from "@/lib/dictionary";
import { dir, isLocale, locales, type Locale } from "@/lib/locale";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const safe: Locale = isLocale(locale) ? locale : "ar";
  const dict = getDictionary(safe);
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: `${dict.meta.siteName} — ${dict.meta.tagline}`, template: `%s · ${dict.meta.siteName}` },
    description: dict.meta.description,
    icons: { icon: "/favicon-star-v2.svg", shortcut: "/favicon-star-v2.svg", apple: "/favicon-star-v2.svg" },
    openGraph: {
      siteName: dict.meta.siteName,
      title: dict.meta.siteName,
      description: dict.meta.description,
      locale: safe === "ar" ? "ar_EG" : "en_EG",
      type: "website",
      images: [{ url: "/og-star.jpg", width: 1200, height: 630 }],
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const fonts = locale === "ar"
    ? ["/fonts/abdojoody-700.woff2", "/fonts/baghdad-400.woff2"]
    : ["/fonts/butler-300.woff2", "/fonts/dxrigraf-400.woff2"];

  return (
    <html lang={locale} dir={dir(locale)}>
      <head>
        {fonts.map((f) => (
          <link key={f} rel="preload" href={f} as="font" type="font/woff2" crossOrigin="anonymous" />
        ))}
      </head>
      <body>
        <StarLoader />
        <a href="#main" className="sr-only z-[100] bg-ink px-4 py-3 text-beige focus:not-sr-only focus:fixed focus:start-4 focus:top-4">
          {dict.common.skipToContent}
        </a>
        <Header locale={locale} dict={dict} />
        <main id="main">{children}</main>
        <Footer locale={locale} dict={dict} />
        <WhatsAppButton locale={locale} label={`${dict.common.whatsapp}: ${dict.meta.siteName}`} />
        <ScrollToTop />
      </body>
    </html>
  );
}
