import { Fragment } from "react";
import Link from "next/link";
import Icon from "./Icon";
import MediaGrid from "./MediaGrid";
import TrackedLink from "./TrackedLink";
import { formatDate } from "@/lib/format";
import { config } from "@/lib/config";
import type { Dictionary } from "@/lib/dictionary";
import type { Locale } from "@/lib/locale";
import { allArticles, articles, type Article } from "@/lib/media";
import shared from "./ProjectSpreads.module.css";
import styles from "./MediaSpreads.module.css";

function SectionHead({
  eyebrow,
  title,
  body,
}: {
  eyebrow: string;
  title: string;
  body?: string;
}) {
  return (
    <div className={shared.sectionHead}>
      <div className={shared.headMain}>
        <p className={shared.eyebrow}><span>{eyebrow}</span></p>
        <h2 className={shared.sTitle}>{title}</h2>
      </div>
      <div className={shared.headAside}>
        <span aria-hidden className={shared.goldRule} />
        {body ? <p className={`${shared.bodyText} ${shared.overviewDescription}`}>{body}</p> : null}
      </div>
    </div>
  );
}

export default function MediaSpreads({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  return (
    <div className={shared.page}>
      {/* Cover spread */}
      <section className={`${shared.section} ${shared.dark}`} lang="ar" dir="rtl">
        <div className={`${shared.spread} ${shared.ratioSpread}`}>
          <div className={`${shared.heroText} ${styles.mediaCover}`}>
            <p className={shared.eyebrow}><span>{dict.media.eyebrow}</span></p>
            <h1 className={`${shared.title} ${shared.heroTitle} ${styles.coverTitle}`}>{dict.media.title}</h1>
            <p className={`${shared.bodyText} ${shared.heroTagline}`}>{dict.media.lead}</p>
            <div className={shared.actions}>
              <Link href={`/${locale}/contact`} className={`${shared.btn} ${shared.btnPrimary}`}>
                {dict.media.contactTitle}
                <span aria-hidden className="rtl-flip-inline">→</span>
              </Link>
              <TrackedLink
                href={config.mediaKitHref}
                download
                event="brochure_download"
                locale={locale}
                className={`${shared.btn} ${shared.btnGhost}`}
              >
                {dict.media.kitCta}
              </TrackedLink>
            </div>
          </div>
          <figure className={shared.heroPhoto}>
            <img
              src="/images/brand/shadow.jpg"
              alt={dict.media.imageLabel}
              width={1600}
              height={900}
              className={shared.photoImg}
              loading="eager"
            />
          </figure>
        </div>
      </section>

      {/* Latest updates spread */}
      <section className={`${shared.section} ${shared.light}`} lang="ar" dir="rtl">
        <div className={`${shared.spread} ${shared.spreadInner}`}>
          <SectionHead eyebrow={dict.media.eyebrow} title={dict.media.latestTitle} />
          <MediaGrid articles={articles} locale={locale} dict={dict} variant="spread" />
        </div>
      </section>
    </div>
  );
}

export function MediaArticleSpreads({
  locale,
  dict,
  article,
}: {
  locale: Locale;
  dict: Dictionary;
  article: Article;
}) {
  const base = `/${locale}`;
  const related = allArticles.filter((a) => a.slug !== article.slug).slice(0, 2);

  return (
    <div className={shared.page}>
      {/* Article cover spread */}
      <section className={`${shared.section} ${shared.dark}`} lang="ar" dir="rtl">
        <div className={`${shared.spread} ${shared.ratioSpread}`}>
          <div className={`${shared.heroText} ${styles.articleHero}`}>
            <p className={shared.eyebrow}>
              <Link href={`${base}/media`} className={shared.crumbLink}>{dict.media.eyebrow}</Link>
              <span aria-hidden className={shared.crumbSep}>·</span>
              <span>{dict.media.filters[article.category]}</span>
            </p>
            <h1 className={`${shared.title} ${shared.heroTitle} ${styles.articleHeroTitle} ${article.title[locale].length > 85 ? styles.articleHeroTitleLong : ""}`}>{article.title[locale]}</h1>
            <p className={styles.articleDateLine}>
              {dict.media.published}{" "}
              <time dateTime={article.date}><bdi>{formatDate(article.date, locale)}</bdi></time>
            </p>
            <div className={shared.actions}>
              <Link href={`${base}/media`} className={`${shared.btn} ${shared.btnGhost}`}>
                <span aria-hidden className="rtl-flip-inline">←</span>
                {dict.media.articleBack}
              </Link>
            </div>
          </div>
          <figure className={shared.heroPhoto}>
            <img
              src={article.image}
              alt={article.imageLabel[locale]}
              width={1600}
              height={900}
              className={shared.photoImg}
              loading="eager"
            />
          </figure>
        </div>
      </section>

      {/* Article body + related spread */}
      <section className={`${shared.section} ${shared.light}`} lang="ar" dir="rtl">
        <div className={`${shared.spread} ${shared.spreadInner}`}>
          <div className={`${styles.storyLayout} ${related.length === 0 ? styles.storyLayoutSingle : ""}`}>
            <div className={styles.articleMain}>
              <p className={styles.articleLead}>{article.excerpt[locale]}</p>
              <span aria-hidden className={styles.articleRule} />
              <div className={styles.articleCopy}>
                {article.body.map((paragraph, idx) => (
                  <Fragment key={idx}>
                    <p>{paragraph[locale]}</p>
                    {article.inlineMedia
                      ?.filter((media) => media.afterParagraph === idx)
                      .map((media, mediaIdx) => (
                        <figure key={`${media.src}-${mediaIdx}`} className={styles.articleFigure}>
                          <img
                            src={media.src}
                            alt={media.alt?.[locale] ?? article.imageLabel[locale]}
                            loading="lazy"
                          />
                        </figure>
                      ))}
                  </Fragment>
                ))}
              </div>
            </div>
            {related.length > 0 && (
              <aside className={styles.relatedAside}>
                <h2 className={styles.relatedTitle}>{dict.media.relatedTitle}</h2>
                <ul className={styles.relatedList}>
                  {related.map((item) => (
                    <li key={item.slug}>
                      <Link href={`${base}/media/${item.slug}`} className={styles.relatedCard}>
                        <figure className={styles.relatedPhoto}>
                          <img
                            src={item.image}
                            alt={item.imageLabel[locale]}
                            width={800}
                            height={500}
                            loading="lazy"
                          />
                        </figure>
                        <p className={styles.relatedMeta}>{dict.media.filters[item.category]}</p>
                        <p className={styles.relatedTitleText}>{item.title[locale]}</p>
                      </Link>
                    </li>
                  ))}
                </ul>
              </aside>
            )}
          </div>
        </div>
      </section>

      {/* Closing spread */}
      <section className={`${shared.section} ${shared.deep}`} lang="ar" dir="rtl">
        <div className={`${shared.spread} ${shared.spreadInner}`}>
          <div className={shared.enquiryGrid}>
            <div className={shared.enquiryMain}>
              <p className={shared.eyebrow}><span>{dict.media.eyebrow}</span></p>
              <h2 className={shared.sTitle}>{dict.media.mediaKitTitle}</h2>
              <p className={shared.bodyText}>{dict.media.mediaKitBody}</p>
            </div>
            <div>
              <div className={shared.actions}>
                <TrackedLink
                  href={config.mediaKitHref}
                  download
                  event="brochure_download"
                  locale={locale}
                  className={`${shared.btn} ${shared.btnPrimary}`}
                >
                  <Icon name="download" className={styles.btnIcon} />
                  {dict.media.kitCta}
                </TrackedLink>
                <Link href={`${base}/media`} className={`${shared.btn} ${shared.btnGhost}`}>
                  {dict.media.articleBack}
                  <span aria-hidden className="rtl-flip-inline">→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
