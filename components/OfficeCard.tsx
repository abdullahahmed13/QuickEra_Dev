import { ltrIsolate } from "@/lib/bidi";
import { config } from "@/lib/config";
import type { Dictionary } from "@/lib/dictionary";
import type { Locale } from "@/lib/locale";
import TrackedLink from "./TrackedLink";
import Icon from "./Icon";

type Office = (typeof config.offices)[number];

export default function OfficeCard({ office, locale, dict }: { office: Office; locale: Locale; dict: Dictionary }) {
  return (
    <article className="overflow-hidden border border-white/40 bg-white/30 shadow-[0_40px_90px_-62px_rgba(72,9,2,0.45)] backdrop-blur-md">
      <a
        href={office.mapUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex aspect-[16/9] items-center justify-center overflow-hidden border-b border-ink/15 bg-grey/70"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(72,9,2,.07) 1px, transparent 1px), linear-gradient(rgba(72,9,2,.07) 1px, transparent 1px), linear-gradient(115deg, transparent 46%, rgba(184,150,46,.4) 46%, rgba(184,150,46,.4) 48%, transparent 48%)",
          backgroundSize: "34px 34px, 34px 34px, 100% 100%",
        }}
      >
        <span className="relative inline-flex items-center gap-2 border border-ink/20 bg-beige/95 px-4 py-2.5 text-[0.72rem] font-medium text-ink transition-colors group-hover:bg-ink group-hover:text-beige">
          <Icon name="pin" className="h-4 w-4" />
          {dict.common.openMap}
          <span aria-hidden className="rtl-flip-inline">↗</span>
        </span>
      </a>
      <div className="p-6 sm:p-8">
        <h3 className="display-4">{office.name[locale]}</h3>
        <ul className="mt-5 space-y-3 text-[0.9375rem] text-ink/75">
          <li className="flex gap-3"><Icon name="pin" className="mt-0.5 h-5 w-5 shrink-0 text-olive" /><span>{office.address[locale]}</span></li>
          <li className="flex gap-3">
            <Icon name="phone" className="mt-0.5 h-5 w-5 shrink-0 text-olive" />
            <TrackedLink href={`tel:${office.phone.replace(/\s/g, "")}`} event="call_click" locale={locale} className="link-underline">{ltrIsolate(office.phone)}</TrackedLink>
          </li>
          <li className="flex gap-3"><Icon name="mail" className="mt-0.5 h-5 w-5 shrink-0 text-olive" /><a href={`mailto:${office.email}`} className="link-underline">{office.email}</a></li>
          <li className="flex gap-3"><Icon name="clock" className="mt-0.5 h-5 w-5 shrink-0 text-olive" /><span>{config.hours[locale]}</span></li>
        </ul>
      </div>
    </article>
  );
}
