"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { Dictionary } from "@/lib/dictionary";
import { formatDate } from "@/lib/format";
import type { Locale } from "@/lib/locale";
import { articleCategories, type Article } from "@/lib/media";
import SiteImage from "./SiteImage";
import spread from "./MediaSpreads.module.css";

type Filter = "all" | Article["category"];

export default function MediaGrid({
  articles,
  locale,
  dict,
  variant = "default",
}: {
  articles: Article[];
  locale: Locale;
  dict: Dictionary;
  variant?: "default" | "spread";
}) {
  const [filter, setFilter] = useState<Filter>("all");
  const list = useMemo(() => filter === "all" ? articles : articles.filter((a) => a.category === filter), [filter, articles]);
  const filters: Filter[] = ["all", ...articleCategories.filter((category) => articles.some((article) => article.category === category))];

  if (variant === "spread") {
    return (
      <div>
        <div className={spread.filters} role="group" aria-label={dict.common.labels.category}>
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              aria-pressed={filter === f}
              className={`${spread.filterBtn} ${filter === f ? spread.filterActive : ""}`}
            >
              {dict.media.filters[f]}
            </button>
          ))}
        </div>

        <div className={spread.newsGrid}>
          {list.map((a) => (
            <article key={a.slug} className={spread.articleCard}>
              <Link href={`/${locale}/media/${a.slug}`} className={spread.articleLink}>
                <figure className={spread.articlePhoto}>
                  <img src={a.image} alt={a.imageLabel[locale]} loading="lazy" />
                </figure>
                <div className={spread.articleBody}>
                  <p className={spread.articleMeta}>
                    <span>{dict.media.filters[a.category]}</span>
                    <span aria-hidden>·</span>
                    <time dateTime={a.date} className={spread.articleDate}><bdi>{formatDate(a.date, locale)}</bdi></time>
                  </p>
                  <h3 className={spread.articleTitle}>{a.title[locale]}</h3>
                  <p className={spread.articleExcerpt}>{a.excerpt[locale]}</p>
                  <span className={spread.articleMore}>
                    {dict.common.readMore}
                    <span aria-hidden className="rtl-flip-inline">→</span>
                  </span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label={dict.common.labels.category}>
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            aria-pressed={filter === f}
            className={`min-h-11 border px-4 py-2 text-[0.75rem] font-medium transition-colors ${filter === f ? "border-ink bg-ink text-beige" : "border-ink/25 text-ink/70 hover:border-ink"}`}
          >
            {dict.media.filters[f]}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((a) => (
          <article key={a.slug} className="card-lift group overflow-hidden border border-ink/15 bg-beige/90">
            <Link href={`/${locale}/media/${a.slug}`} className="block">
              <SiteImage src={a.image} alt={a.imageLabel[locale]} className="img-zoom aspect-[16/10] transition-opacity group-hover:opacity-90" sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
              <div className="p-5">
                <div className="flex flex-wrap items-center gap-2 text-[0.68rem] uppercase tracking-[0.06em] text-ink/75">
                  <span className="text-ink/75">{dict.media.filters[a.category]}</span>
                  <span aria-hidden>·</span>
                  <time dateTime={a.date}><bdi>{formatDate(a.date, locale)}</bdi></time>
                </div>
                <h3 className="display-4 mt-3 text-burgundy">{a.title[locale]}</h3>
                <p className="mt-2 line-clamp-3 text-[0.9rem] text-ink/70">{a.excerpt[locale]}</p>
                <span className="mt-4 inline-flex items-center gap-2 text-[0.75rem] font-medium text-ink/80 underline decoration-copper/70 underline-offset-4">
                  {dict.common.readMore} <span aria-hidden className="rtl-flip-inline">→</span>
                </span>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
