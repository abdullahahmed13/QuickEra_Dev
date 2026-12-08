import { aboutContent } from "@/lib/about";
import type { Locale } from "@/lib/locale";
import styles from "./AboutSection.module.css";

const LATIN_NAMES = /\b(QUICK ERA DEVELOPMENTS|KUWAIT ERA GROUP|GOLDEN ERA PLAZA|ERA PLAZA)\b/g;
const LATIN_SET = new Set(["QUICK ERA DEVELOPMENTS", "KUWAIT ERA GROUP", "GOLDEN ERA PLAZA", "ERA PLAZA"]);

function withLatinNames(text: string) {
  return text.split(LATIN_NAMES).map((part, index) =>
    LATIN_SET.has(part) ? (
      <span key={index} className={styles.zarid}>{part}</span>
    ) : (
      part
    ),
  );
}

export default function AboutSection({ locale }: { locale: Locale }) {
  const content = aboutContent[locale];
  const dir = locale === "ar" ? "rtl" : "ltr";

  return (
    <section className={`${styles.section} ${locale === "en" ? styles.en : ""}`} lang={locale} dir={dir}>
      <div className={styles.spread}>
        <header className={styles.header}>
          <img
            src="/images/brand/quick-era-logo-light.png"
            alt={content.logoAlt}
            width={1406}
            height={385}
            className={styles.logo}
            loading="eager"
          />
          <span aria-hidden className={styles.headerRule} />
          <img
            src="/images/brand/star.svg"
            alt=""
            aria-hidden
            width={20}
            height={20}
            className={styles.star}
            loading="eager"
          />
        </header>

        <span aria-hidden className={styles.gutter} />

        <figure className={styles.photo}>
          <img
            src="/images/about/01-gate.webp"
            alt={content.imageAlt}
            width={1600}
            height={825}
            className={styles.photoImg}
            loading="eager"
          />
          <figcaption className={styles.caption}>{content.caption}</figcaption>
        </figure>

        <div className={styles.titleWrap}>
          <h1 className={styles.title}>{content.title}</h1>
          <span aria-hidden className={styles.titleRule} />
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
