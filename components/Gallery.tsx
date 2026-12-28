"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import type { Dictionary } from "@/lib/dictionary";
import type { Locale } from "@/lib/locale";
import type { L } from "@/lib/projects";
import Icon from "./Icon";
import SiteImage from "./SiteImage";

export default function Gallery({
  items,
  images,
  thumbs,
  locale,
  dict,
  note,
  variant = "default",
}: {
  items: L[];
  images: string[];
  thumbs?: string[];
  locale: Locale;
  dict: Dictionary;
  note?: string;
  variant?: "default" | "spreadLight" | "spreadDark";
}) {
  const [open, setOpen] = useState<number | null>(null);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [visibleCount, setVisibleCount] = useState(6);
  const [mounted, setMounted] = useState(false);
  const count = items.length;
  const spread = variant !== "default";
  const dark = variant === "spreadDark";

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    const query = window.matchMedia("(max-width: 767px)");
    const apply = () => setVisibleCount(query.matches ? 4 : 6);
    apply();
    query.addEventListener("change", apply);
    return () => query.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    if (!galleryOpen) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setGalleryOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKey); };
  }, [galleryOpen]);

  useEffect(() => {
    if (open === null) return;
    [open + 1, open - 1].forEach((idx) => {
      const img = new window.Image();
      img.src = images[(idx + count) % count];
    });
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((p) => (p === null ? null : (p + 1) % count));
      if (e.key === "ArrowLeft") setOpen((p) => (p === null ? null : (p - 1 + count) % count));
    };
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKey); };
  }, [open, count]);

  return (
    <>
      <div className={spread ? "grid grid-cols-2 gap-x-4 gap-y-5 md:grid-cols-3 md:gap-x-5 md:gap-y-6" : "grid grid-cols-2 gap-3 md:grid-cols-3"}>
        {items.slice(0, visibleCount).map((item, idx) => (
          <button
            key={`${item[locale]}-${idx}`}
            type="button"
            onClick={() => setOpen(idx)}
            aria-label={`${dict.common.openGallery}: ${item[locale]}`}
            className="group block text-start"
          >
            <SiteImage
              src={thumbs?.[idx] ?? images[idx] ?? images[0]}
              alt={item[locale]}
              className="aspect-[4/3] transition-opacity group-hover:opacity-90"
              sizes="(min-width: 768px) 33vw, 50vw"
            />
            {spread && (
              <span className={`mt-2 block text-[0.9rem] leading-relaxed ${dark ? "text-beige/70" : "text-ink/70"}`}>{item[locale]}</span>
            )}
          </button>
        ))}
      </div>

      {count > visibleCount && (
        <div className={spread ? "mt-8 flex justify-center" : "mt-6 flex justify-center"}>
          <button
            type="button"
            onClick={() => setGalleryOpen(true)}
            className={spread
              ? `inline-flex min-h-11 items-center justify-center gap-2 border px-6 py-3 text-[0.85rem] font-medium transition-colors ${dark ? "border-beige/35 text-beige hover:border-gold hover:bg-gold hover:text-ink" : "border-ink/35 text-ink hover:border-ink hover:bg-ink hover:text-beige"}`
              : "inline-flex min-h-11 items-center justify-center gap-2 border border-ink/25 bg-beige px-5 py-2.5 text-[0.8rem] font-medium text-ink transition-colors hover:bg-ink hover:text-beige"}
          >
            {dict.common.showMore}
            <span className="text-[0.7rem] tabular-nums opacity-60">+{count - visibleCount}</span>
          </button>
        </div>
      )}

      {mounted && galleryOpen && createPortal(
        <div
          className="section-dark fixed inset-0 z-[120] overflow-y-auto bg-ink p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={dict.common.viewGallery}
          onClick={() => setGalleryOpen(false)}
        >
          <div className="mx-auto max-w-6xl" onClick={(event) => event.stopPropagation()}>
            <div className="mb-5 flex items-center justify-between gap-4">
              <h2 className="display-3 text-beige">{dict.common.viewGallery}</h2>
              <button
                type="button"
                onClick={() => setGalleryOpen(false)}
                aria-label={dict.common.closeGallery}
                className="flex h-11 w-11 items-center justify-center border border-beige/30 bg-beige/10 text-beige"
              >
                ✕
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3 pb-4 md:grid-cols-3 lg:grid-cols-4">
              {items.map((item, idx) => (
                <button
                  key={`${item[locale]}-gallery-${idx}`}
                  type="button"
                  onClick={() => { setGalleryOpen(false); setOpen(idx); }}
                  className="group block text-start"
                  aria-label={`${dict.common.openGallery}: ${item[locale]}`}
                >
                  <SiteImage
                    src={thumbs?.[idx] ?? images[idx] ?? images[0]}
                    alt={item[locale]}
                    className="aspect-[4/3] transition-opacity group-hover:opacity-90"
                    sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                  />
                  <span className="mt-2 block text-[0.72rem] text-beige/70">{item[locale]}</span>
                </button>
              ))}
            </div>
          </div>
        </div>,
        document.body,
      )}

      {mounted && open !== null && createPortal(
        <div className="section-dark fixed inset-0 z-[130] flex items-center justify-center bg-ink p-4" role="dialog" aria-modal="true" aria-label={dict.common.viewGallery} onClick={() => setOpen(null)}>
          <button type="button" onClick={() => setOpen(null)} aria-label={dict.common.closeGallery} className="absolute end-4 top-4 z-10 flex h-11 w-11 items-center justify-center border border-beige/30 bg-beige/10 text-beige">✕</button>
          <button type="button" onClick={(e) => { e.stopPropagation(); setOpen((open - 1 + count) % count); }} aria-label={dict.common.previous} className="absolute start-3 z-10 flex h-12 w-12 items-center justify-center border border-beige/30 bg-beige/10 text-beige sm:start-6">
            <span aria-hidden className="rtl-flip-inline">←</span>
          </button>
          <div className="w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <SiteImage src={images[open] ?? images[0]} alt={items[open][locale]} className="aspect-[16/10] w-full" sizes="(min-width: 1024px) 80vw, 100vw" />
            <div className="mt-3 flex items-center justify-between gap-4 text-[0.8rem] text-beige/65">
              <span>{items[open][locale]}</span>
              <span dir="ltr" className="tabular-nums">{open + 1} / {count}</span>
            </div>
          </div>
          <button type="button" onClick={(e) => { e.stopPropagation(); setOpen((open + 1) % count); }} aria-label={dict.common.next} className="absolute end-3 z-10 flex h-12 w-12 items-center justify-center border border-beige/30 bg-beige/10 text-beige sm:end-6">
            <span aria-hidden className="rtl-flip-inline">→</span>
          </button>
        </div>,
        document.body,
      )}
      {(note ?? dict.projects.galleryNote) && (
        <p className={spread ? `mt-5 flex items-start gap-2 text-[0.86rem] leading-relaxed ${dark ? "text-beige/65" : "text-ink/70"}` : "mt-4 flex items-center gap-2 text-[0.8rem] text-ink/75"}>
          <Icon name="building" className={spread ? "mt-0.5 h-4 w-4 shrink-0 text-gold" : "h-4 w-4 text-olive"} />
          {note ?? dict.projects.galleryNote}
        </p>
      )}
    </>
  );
}
