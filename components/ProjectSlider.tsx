"use client";

import Link from "next/link";
import { useCallback, useRef, useState } from "react";
import type { Dictionary } from "@/lib/dictionary";
import { dir, type Locale } from "@/lib/locale";
import { type Project } from "@/lib/projects";
import SiteImage from "./SiteImage";

export default function ProjectSlider({ projects, locale, dict }: { projects: Project[]; locale: Locale; dict: Dictionary }) {
  const [i, setI] = useState(0);
  const startX = useRef<number | null>(null);
  const rtl = dir(locale) === "rtl";
  const count = projects.length;
  const go = useCallback((n: number) => setI((n + count) % count), [count]);
  const next = () => go(i + 1);
  const prev = () => go(i - 1);

  const onKey = (e: React.KeyboardEvent) => {
    const forward = rtl ? "ArrowLeft" : "ArrowRight";
    const back = rtl ? "ArrowRight" : "ArrowLeft";
    if (e.key === forward) { e.preventDefault(); next(); }
    if (e.key === back) { e.preventDefault(); prev(); }
  };

  const onTouchStart = (e: React.TouchEvent) => { startX.current = e.touches[0]?.clientX ?? null; };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (startX.current === null) return;
    const delta = (e.changedTouches[0]?.clientX ?? startX.current) - startX.current;
    startX.current = null;
    if (Math.abs(delta) < 45) return;
    const swipeLeft = delta < 0;
    if ((swipeLeft && !rtl) || (!swipeLeft && rtl)) next(); else prev();
  };

  const project = projects[i];

  return (
    <section
      className="relative bg-ink text-beige"
      aria-roledescription="carousel"
      aria-label={dict.nav.projects}
      tabIndex={0}
      onKeyDown={onKey}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div className="relative h-[72svh] min-h-[520px] w-full overflow-hidden">
        {projects.map((p, idx) => (
          <div key={p.slug} className={`absolute inset-0 transition-opacity duration-700 ${idx === i ? "opacity-100" : "pointer-events-none opacity-0"}`} aria-hidden={idx !== i}>
            <SiteImage src={p.hero} alt={p.heroLabel[locale]} className="absolute inset-0 h-full w-full" sizes="100vw" priority={idx === 0} />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/20" />
          </div>
        ))}
        <div className="wrap relative z-10 flex h-full flex-col justify-end pb-10">
          <div aria-live="polite" className="max-w-3xl">
            <p className="eyebrow text-beige/65">{project.location[locale]}</p>
            <h2 className="display-1 mt-4">{project.name[locale]}</h2>
            <p className="lead mt-4 max-w-xl text-beige/75">{project.tagline[locale]}</p>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Link href={`/${locale}/projects/${project.slug}`} className="inline-flex min-h-12 items-center gap-3 bg-gold px-6 py-3 text-[0.8125rem] font-medium text-ink transition-colors hover:bg-ink hover:text-beige">
                {dict.common.viewProject}
                <span aria-hidden className="rtl-flip-inline">→</span>
              </Link>
              <span className="text-[0.8rem] text-beige/55">{dict.common.unitTypes}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="wrap flex flex-col gap-4 border-t border-beige/15 py-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[0.75rem] text-beige/55">{dict.projects.sliderHint}</p>
        <div className="flex items-center gap-3">
          <span className="me-2 text-[0.75rem] tabular-nums text-beige/55">{i + 1} / {count}</span>
          <div className="flex gap-1.5">
            {projects.map((p, idx) => (
              <button key={p.slug} type="button" onClick={() => go(idx)} aria-label={`${p.name[locale]} (${idx + 1})`} aria-current={idx === i} className={`h-1.5 transition-all ${idx === i ? "w-8 bg-olive" : "w-3 bg-beige/25 hover:bg-beige/50"}`} />
            ))}
          </div>
          <button type="button" onClick={prev} aria-label={dict.common.previous} className="ms-2 flex h-11 w-11 items-center justify-center border border-beige/25 transition-colors hover:border-beige">
            <span aria-hidden className="rtl-flip-inline">←</span>
          </button>
          <button type="button" onClick={next} aria-label={dict.common.next} className="flex h-11 w-11 items-center justify-center border border-beige/25 transition-colors hover:border-beige">
            <span aria-hidden className="rtl-flip-inline">→</span>
          </button>
        </div>
      </div>
    </section>
  );
}
