import type { Dictionary } from "@/lib/dictionary";
import { formatCurrency } from "@/lib/format";
import type { Locale } from "@/lib/locale";
import type { Unit } from "@/lib/projects";
import Link from "next/link";

export default function UnitTable({ units, locale, dict, projectSlug }: { units: Unit[]; locale: Locale; dict: Dictionary; projectSlug: string }) {
  return (
    <>
      <div className="no-bar hidden min-w-0 max-w-full overflow-x-auto md:block">
        <table className="w-full min-w-[38rem] border-collapse text-start">
          <caption className="sr-only">{dict.common.units.type}</caption>
          <thead>
            <tr className="border-b border-ink/20 text-[0.7rem] uppercase tracking-[0.08em] text-ink/75">
              <th scope="col" className="pb-3 pe-4 text-start font-medium">{dict.common.units.type}</th>
              <th scope="col" className="pb-3 pe-4 text-start font-medium">{dict.common.units.size}</th>
              <th scope="col" className="pb-3 pe-4 text-start font-medium">{dict.common.units.price}</th>
              <th scope="col" className="pb-3 pe-4 text-start font-medium">{dict.common.units.status}</th>
              <th scope="col" className="pb-3 text-end font-medium"><span className="sr-only">{dict.common.enquire}</span></th>
            </tr>
          </thead>
          <tbody>
            {units.map((u) => {
              const price = formatCurrency(u.price, locale) ?? dict.common.priceOnRequest;
              return (
                <tr key={u.type[locale]} className="border-b border-ink/10 text-[0.9rem]">
                  <th scope="row" className="py-4 pe-4 text-start font-medium">{u.type[locale]}</th>
                  <td className="py-4 pe-4 text-ink/75">{u.size} {dict.common.labels.sqm}</td>
                  <td className="py-4 pe-4 text-ink/75">{price}</td>
                  <td className="py-4 pe-4 text-ink/70">{u.status[locale]}</td>
                  <td className="py-4 text-end">
                    <Link href={`/${locale}/projects/${projectSlug}#enquire`} className="whitespace-nowrap text-[0.75rem] font-medium text-ink/80 underline decoration-copper/70 underline-offset-4 hover:text-ink">
                      {dict.common.enquire} <span aria-hidden className="rtl-flip-inline">→</span>
                    </Link>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <ul className="divide-y divide-ink/15 border-y border-ink/15 md:hidden">
        {units.map((u) => {
          const price = formatCurrency(u.price, locale) ?? dict.common.priceOnRequest;
          return (
            <li key={u.type[locale]} className="py-4">
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-[0.95rem] font-medium text-burgundy">{u.type[locale]}</h3>
                <span className="shrink-0 border border-ink/20 px-2 py-1 text-[0.62rem] text-ink/75">{u.status[locale]}</span>
              </div>
              <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-[0.82rem] text-ink/75">
                <span>{u.size} {dict.common.labels.sqm}</span>
                <span>{price}</span>
              </div>
              <Link href={`/${locale}/projects/${projectSlug}#enquire`} className="mt-3 inline-flex items-center gap-2 text-[0.75rem] font-medium text-ink/80 underline decoration-copper/70 underline-offset-4 hover:text-ink">
                {dict.common.enquire} <span aria-hidden className="rtl-flip-inline">→</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </>
  );
}
