import { ltrIsolate } from "@/lib/bidi";
import GoogleMap from "./GoogleMap";
import { config } from "@/lib/config";
import type { Dictionary } from "@/lib/dictionary";
import type { Locale } from "@/lib/locale";
import TrackedLink from "./TrackedLink";
import Icon from "./Icon";

type Office = (typeof config.offices)[number];

export default function OfficeCard({ office, locale, dict }: { office: Office; locale: Locale; dict: Dictionary }) {
  return (
    <article className="overflow-hidden border border-ink/15 bg-beige/70">
      <div>
        <GoogleMap lat={office.lat} lng={office.lng} zoom={16} label={office.name[locale]} loadingLabel={dict.common.loadingMap} fallbackHref={office.mapUrl} darkModeLabel={dict.common.mapDarkMode} lightModeLabel={dict.common.mapLightMode} toggleLabel={dict.common.mapToggleLabel} className="aspect-[16/9] w-full border-0 border-b border-ink/15" />
        <a href={office.mapUrl} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 border-b border-ink/15 bg-grey px-4 py-2.5 text-[0.7rem] font-medium text-ink/75 transition-colors hover:bg-ink hover:text-beige">
          {dict.common.openMap}
          <span aria-hidden className="rtl-flip-inline">↗</span>
        </a>
      </div>
      <div className="p-6 sm:p-8">
        <h3 className="display-4 text-burgundy">{office.name[locale]}</h3>
        <ul className="mt-5 space-y-3 text-[0.9375rem] text-ink/75">
          <li className="flex gap-3"><Icon name="pin" className="mt-0.5 h-5 w-5 shrink-0 text-olive" /><span className="whitespace-pre-line">{office.address[locale]}</span></li>
          <li className="flex gap-3">
            <Icon name="phone" className="mt-0.5 h-5 w-5 shrink-0 text-olive" />
            <TrackedLink href={`tel:${office.phone.replace(/\s/g, "")}`} event="call_click" locale={locale} className="link-underline">{ltrIsolate(office.phone)}</TrackedLink>
          </li>
          <li className="flex gap-3"><Icon name="mail" className="mt-0.5 h-5 w-5 shrink-0 text-olive" /><a href={`mailto:${office.email}`} className="link-underline">{office.email}</a></li>
        </ul>
      </div>
    </article>
  );
}
