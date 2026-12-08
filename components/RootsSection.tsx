import { rootsContent } from "@/lib/roots";
import type { Locale } from "@/lib/locale";
import styles from "./RootsSection.module.css";

const LATIN_NAMES = /\b(QUICK ERA DEVELOPMENTS|KUWAIT ERA GROUP|KUWAIT ERA|QUICK ERA|HOPES INTERNATIONAL|CENTER CLAIMER|Best Crane)\b/g;
const LATIN_SET = new Set(["QUICK ERA DEVELOPMENTS", "KUWAIT ERA GROUP", "KUWAIT ERA", "QUICK ERA", "HOPES INTERNATIONAL", "CENTER CLAIMER", "Best Crane"]);

function withLatinNames(text: string) {
  return text.split(LATIN_NAMES).map((part, index) =>
    LATIN_SET.has(part) ? (
      <span key={index} className={styles.zarid}>{part}</span>
    ) : (
      part
    ),
  );
}

export default function RootsSection({ locale }: { locale: Locale }) {
  const content = rootsContent[locale];
  const dir = locale === "ar" ? "rtl" : "ltr";

  return (
    <section className={`${styles.section} ${locale === "en" ? styles.en : ""}`} lang={locale} dir={dir}>
      <div className={styles.spread}>
        <header className={styles.header}>
          <img
            src="/images/brand/quick-era-logo-ink.png"
            alt={content.brandAlt}
            width={1406}
            height={385}
            className={styles.logo}
            loading="eager"
          />
          <span aria-hidden className={styles.headerRule} />
          <img
            src="/images/brand/star-roots.svg"
            alt=""
            aria-hidden
            width={148}
            height={148}
            className={styles.star}
            loading="eager"
          />
        </header>

        <span aria-hidden className={styles.gutter} />

        <div className={styles.photoBlock}>
          <figure className={styles.photo}>
            <img
              src="/images/about/03-roots.webp"
              alt={content.imageAlt}
              width={1200}
              height={672}
              className={styles.photoImg}
              loading="eager"
            />
          </figure>

          <div className={styles.titleWrap}>
            <h1 className={styles.title}>
              {content.title[0]}
              <br />
              {content.title[1]}
            </h1>
          </div>

          <span aria-hidden className={styles.titleRule} />

          <img
            src="/images/brand/kuwait-era-logo.svg"
            alt={content.logoAlt}
            width={196}
            height={286}
            className={styles.kwgLogo}
            loading="eager"
          />
        </div>

        <h2 className={styles.subhead}>{content.subhead}</h2>

        <div className={`${styles.body} ${locale === "en" ? styles.bodyEn : ""}`}>
          {content.paragraphs.map((paragraph) => (
            <p key={paragraph}>{withLatinNames(paragraph)}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
