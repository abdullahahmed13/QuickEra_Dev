"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { usePathname } from "next/navigation";
import LeadForm from "./LeadForm";
import type { Dictionary } from "@/lib/dictionary";
import type { Locale } from "@/lib/locale";

export default function ClosingCta({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const buttonLabel = locale === "ar" ? "تواصل معنا" : "Contact us";
  const isContactPage = pathname === `/${locale}/contact` || pathname.startsWith(`/${locale}/contact/`);

  useEffect(() => {
    setMounted(true);
  }, []);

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

  if (isContactPage) return null;

  return (
    <>
      <section className="closing-cta" aria-labelledby="closing-cta-title" lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
        <div className="wrap closing-cta-inner">
          <div className="closing-cta-copy">
            <p className="closing-cta-eyebrow">{dict.contact.eyebrow}</p>
            <h2 id="closing-cta-title" className="closing-cta-title">{dict.contact.title}</h2>
            <p className="closing-cta-body">{dict.contact.lead}</p>
          </div>
          <button type="button" onClick={() => setOpen(true)} className="closing-cta-btn">
            {buttonLabel}
            <span aria-hidden className="rtl-flip-inline">→</span>
          </button>
        </div>
      </section>

      {mounted && open && createPortal(
        <div
          className="closing-cta-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="closing-cta-form-title"
          lang={locale}
          dir={locale === "ar" ? "rtl" : "ltr"}
          onClick={() => setOpen(false)}
        >
          <div className="closing-cta-modal-panel" onClick={(event) => event.stopPropagation()}>
            <div className="closing-cta-modal-head">
              <div>
                <p className="closing-cta-modal-eyebrow">{dict.contact.eyebrow}</p>
                <h2 id="closing-cta-form-title" className="closing-cta-modal-title">{dict.contact.formTitle}</h2>
                <p className="closing-cta-modal-body">{dict.contact.formBody}</p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={dict.common.close}
                className="closing-cta-modal-close"
              >
                ✕
              </button>
            </div>
            <div className="closing-cta-modal-form">
              <LeadForm type="contact" locale={locale} dict={dict} />
            </div>
          </div>
        </div>,
        document.body,
      )}
    </>
  );
}
