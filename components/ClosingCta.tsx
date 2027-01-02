import Link from "next/link";
import type { Dictionary } from "@/lib/dictionary";
import type { Locale } from "@/lib/locale";

export default function ClosingCta({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const buttonLabel = locale === "ar" ? "تواصل معنا" : "Contact us";

  return (
    <section className="closing-cta" aria-labelledby="closing-cta-title" lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
      <div className="wrap closing-cta-inner">
        <div className="closing-cta-copy">
          <p className="closing-cta-eyebrow">{dict.contact.eyebrow}</p>
          <h2 id="closing-cta-title" className="closing-cta-title">{dict.contact.title}</h2>
          <p className="closing-cta-body">{dict.contact.lead}</p>
        </div>
        <Link href={`/${locale}/contact#form`} className="closing-cta-btn">
          {buttonLabel}
          <span aria-hidden className="rtl-flip-inline">→</span>
        </Link>
      </div>
    </section>
  );
}
