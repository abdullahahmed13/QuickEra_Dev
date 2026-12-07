"use client";

import { useEffect, useState } from "react";
import type { Dictionary } from "@/lib/dictionary";
import type { Locale } from "@/lib/locale";
import type { L } from "@/lib/projects";
import Icon from "./Icon";
import SiteImage from "./SiteImage";

export default function Gallery({ items, images, thumbs, locale, dict, note }: { items: L[]; images: string[]; thumbs?: string[]; locale: Locale; dict: Dictionary; note?: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const count = items.length;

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
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
        {items.map((item, idx) => (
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
          </button>
        ))}
      </div>

      {open !== null && (
        <div className="section-dark fixed inset-0 z-[90] flex items-center justify-center bg-ink/95 p-4" role="dialog" aria-modal="true" aria-label={dict.common.viewGallery} onClick={() => setOpen(null)}>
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
        </div>
      )}
      {(note ?? dict.projects.galleryNote) && (
        <p className="mt-4 flex items-center gap-2 text-[0.8rem] text-ink/75"><Icon name="building" className="h-4 w-4 text-olive" />{note ?? dict.projects.galleryNote}</p>
      )}
    </>
  );
}
