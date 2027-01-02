import type { Metadata } from "next";
import { Fragment } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MediaArticleSpreads } from "@/components/MediaSpreads";
import SiteImage from "@/components/SiteImage";
import Reveal from "@/components/Reveal";
import { formatDate } from "@/lib/format";
import { allArticles, getArticle } from "@/lib/media";
import { localeParams, resolvePage } from "@/lib/page";
import { pageMetadata } from "@/lib/seo";

export const generateStaticParams = localeParams;

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale } = await resolvePage(params);
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  return pageMetadata({ locale, path: `/media/${article.slug}`, title: article.title[locale], description: article.excerpt[locale] });
}

export default async function ArticlePage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, dict } = await resolvePage(params);
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();
  if (locale === "ar") return <MediaArticleSpreads locale={locale} dict={dict} article={article} />;
  const base = `/${locale}`;
  const related = allArticles.filter((a) => a.slug !== article.slug).slice(0, 2);

  return (
    <article>
      <header className="section-dark bg-ink pb-12 pt-32 text-beige">
        <div className="wrap">
          <Link href={`${base}/media`} className="inline-flex items-center gap-2 text-[0.78rem] text-beige/65 hover:text-beige">
            <span aria-hidden className="rtl-flip-inline">←</span>{dict.media.articleBack}
          </Link>
          <p className="eyebrow mt-8 text-beige/60">{dict.media.filters[article.category]}</p>
          <h1 className="display-1 mt-4 max-w-4xl text-beige">{article.title[locale]}</h1>
          <p className="mt-5 text-[0.85rem] text-beige/60">{dict.media.published} <time dateTime={article.date}><bdi>{formatDate(article.date, locale)}</bdi></time></p>
        </div>
      </header>
      <div className="bg-grey py-16 sm:py-20">
        <div className="wrap grid gap-10 lg:grid-cols-[1.4fr_0.6fr] lg:gap-16">
          <div>
            <SiteImage src={article.image} alt={article.imageLabel[locale]} className="aspect-[16/9] w-full" sizes="(min-width: 1024px) 60vw, 100vw" priority />
            <div className="mx-auto mt-10 max-w-3xl space-y-5">
              <p className="lead text-ink/80">{article.excerpt[locale]}</p>
              {article.body.map((p, idx) => (
                <Fragment key={idx}>
                  <p className="body-copy text-ink/75">{p[locale]}</p>
                  {article.inlineMedia
                    ?.filter((media) => media.afterParagraph === idx)
                    .map((media, mediaIdx) => (
                      <img
                        key={`${media.src}-${mediaIdx}`}
                        src={media.src}
                        alt={media.alt?.[locale] ?? article.imageLabel[locale]}
                        className="h-auto w-full"
                        loading="lazy"
                      />
                    ))}
                </Fragment>
              ))}
            </div>
          </div>
          <aside className="border-t border-ink/15 pt-6 lg:border-s lg:border-t-0 lg:ps-8 lg:pt-0">
            <h2 className="eyebrow text-ink/75">{dict.media.relatedTitle}</h2>
            <ul className="mt-5 space-y-5">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link href={`${base}/media/${r.slug}`} className="group block">
                    <SiteImage src={r.image} alt={r.imageLabel[locale]} className="aspect-[16/9]" sizes="(min-width: 1024px) 30vw, 100vw" />
                    <p className="mt-3 text-[0.68rem] uppercase tracking-[0.06em] text-ink/75">{dict.media.filters[r.category]}</p>
                    <p className="mt-2 text-[0.95rem] font-medium leading-snug group-hover:underline">{r.title[locale]}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
      <section className="section-dark bg-ink py-14 text-beige">
        <div className="wrap flex flex-wrap items-center justify-between gap-5">
          <p className="display-3 max-w-xl">{dict.media.mediaKitTitle}</p>
          <Link href={`${base}/media`} className="inline-flex min-h-11 items-center gap-2 border border-beige/30 px-5 py-2.5 text-[0.8rem] font-medium hover:bg-beige hover:text-ink">
            {dict.media.articleBack} <span aria-hidden className="rtl-flip-inline">→</span>
          </Link>
        </div>
      </section>
    </article>
  );
}
