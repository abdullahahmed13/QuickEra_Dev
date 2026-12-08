"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export default function MapViewer({ src, alt, label, closeLabel }: { src: string; alt: string; label: string; closeLabel: string }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="group relative block aspect-[1414/1000] w-full overflow-hidden border border-beige/20 bg-ink text-start"
        aria-label={label}
      >
        <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 900px, 100vw" className="object-contain" unoptimized quality={100} />
        <span className="absolute bottom-3 end-3 inline-flex items-center gap-2 border border-beige/30 bg-ink/90 px-3 py-2 text-[0.68rem] font-medium text-beige transition-colors group-hover:bg-beige group-hover:text-ink">
          {label}
          <span aria-hidden className="rtl-flip-inline">↗</span>
        </span>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[100] flex items-start justify-center overflow-auto bg-ink/95 p-4 sm:items-center sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={alt}
          onClick={() => setOpen(false)}
        >
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label={closeLabel}
            className="fixed end-4 top-4 z-10 flex h-11 w-11 items-center justify-center border border-beige/30 bg-beige/10 text-beige"
          >
            ✕
          </button>
          <div className="w-full max-w-7xl" onClick={(event) => event.stopPropagation()}>
            <Image
              src={src}
              alt={alt}
              width={2400}
              height={1697}
              sizes="(min-width: 1024px) 1200px, 1200px"
              className="h-auto w-[1200px] max-w-none md:w-full md:max-w-full"
              unoptimized
              quality={100}
            />
          </div>
        </div>
      )}
    </>
  );
}
