import type { Dictionary } from "@/lib/dictionary";
import { formatCurrency } from "@/lib/format";
import type { Locale } from "@/lib/locale";
import type { Unit } from "@/lib/projects";
import Link from "next/link";

export default function UnitTable({
  units,
  locale,
  dict,
  projectSlug,
  variant = "default",
}: {
  units: Unit[];
  locale: Locale;
  dict: Dictionary;
  projectSlug: string;
  variant?: "default" | "spreadLight" | "spreadDark";
}) {
  const spread = variant !== "default";
  const dark = variant === "spreadDark";
  const headPadding = spread ? "pb-4 pe-5" : "pb-3 pe-4";
  const cellPadding = spread ? "py-5 pe-5" : "py-4 pe-4";
  const rowClass = spread
    ? `border-b text-[1rem] ${dark ? "border-beige/15" : "border-ink/15"}`
    : "border-b border-ink/10 text-[0.9rem]";
  const headRowClass = spread
    ? `border-b text-[0.82rem] uppercase tracking-[0.08em] ${dark ? "border-beige/25 text-beige/70" : "border-ink/30 text-burgundy/85"}`
    : "border-b border-ink/20 text-[0.7rem] uppercase tracking-[0.08em] text-ink/75";
  const mutedCell = dark ? "text-beige/75" : "text-ink/75";
  const statusCell = dark ? "text-beige/70" : spread ? "text-ink/65" : "text-ink/70";
  const typeCell = dark ? "text-beige" : spread ? "text-burgundy" : "";
  const linkClass = spread
    ? `whitespace-nowrap text-[0.88rem] font-medium underline underline-offset-4 ${dark ? "text-beige decoration-gold/80 hover:text-gold" : "text-burgundy decoration-gold hover:text-ink"}`
    : "whitespace-nowrap text-[0.75rem] font-medium text-ink/80 underline decoration-copper/70 underline-offset-4 hover:text-ink";
  const listClass = spread
    ? `divide-y md:hidden ${dark ? "divide-beige/15 border-y border-beige/15" : "divide-ink/15 border-y border-ink/20"}`
    : "divide-y divide-ink/15 border-y border-ink/15 md:hidden";
  const itemPadding = spread ? "py-5" : "py-4";
  const statusBadge = dark ? "border border-beige/30 px-2 py-1 text-[0.72rem] text-beige/70" : "border border-ink/20 px-2 py-1 text-[0.72rem] text-ink/75";

  return (
    <>
      <div className="no-bar hidden min-w-0 max-w-full overflow-x-auto md:block">
        <table className="w-full min-w-[38rem] border-collapse text-start">
          <caption className="sr-only">{dict.common.units.type}</caption>
          <thead>
            <tr className={headRowClass}>
              <th scope="col" className={`${headPadding} text-start font-medium`}>{dict.common.units.type}</th>
              <th scope="col" className={`${headPadding} text-start font-medium`}>{dict.common.units.size}</th>
              <th scope="col" className={`${headPadding} text-start font-medium`}>{dict.common.units.price}</th>
              <th scope="col" className={`${headPadding} text-start font-medium`}>{dict.common.units.status}</th>
              <th scope="col" className={`${spread ? "pb-4" : "pb-3"} text-end font-medium`}><span className="sr-only">{dict.common.enquire}</span></th>
            </tr>
          </thead>
          <tbody>
            {units.map((u) => {
              const price = formatCurrency(u.price, locale) ?? dict.common.priceOnRequest;
              return (
                <tr key={u.type[locale]} className={rowClass}>
                  <th scope="row" className={`${cellPadding} text-start font-medium ${typeCell}`}>{u.type[locale]}</th>
                  <td className={`${cellPadding} ${mutedCell}`}>{u.size} {dict.common.labels.sqm}</td>
                  <td className={`${cellPadding} ${mutedCell}`}>{price}</td>
                  <td className={`${cellPadding} ${statusCell}`}>{u.status[locale]}</td>
                  <td className={`${spread ? "py-5" : "py-4"} text-end`}>
                    <Link href={`/${locale}/projects/${projectSlug}#enquire`} className={linkClass}>
                      {dict.common.enquire} <span aria-hidden className="rtl-flip-inline">→</span>
                    </Link>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <ul className={listClass}>
        {units.map((u) => {
          const price = formatCurrency(u.price, locale) ?? dict.common.priceOnRequest;
          return (
            <li key={u.type[locale]} className={itemPadding}>
              <div className="flex items-start justify-between gap-3">
                <h3 className={`${spread ? "text-[1.05rem]" : "text-[0.95rem]"} font-medium ${dark ? "text-beige" : "text-burgundy"}`}>{u.type[locale]}</h3>
                <span className={`shrink-0 ${statusBadge}`}>{u.status[locale]}</span>
              </div>
              <div className={`mt-2 flex flex-wrap gap-x-5 gap-y-1 ${spread ? "text-[0.9rem]" : "text-[0.82rem]"} ${mutedCell}`}>
                <span>{u.size} {dict.common.labels.sqm}</span>
                <span>{price}</span>
              </div>
              <Link href={`/${locale}/projects/${projectSlug}#enquire`} className={`mt-3 inline-flex items-center gap-2 font-medium ${linkClass}`}>
                {dict.common.enquire} <span aria-hidden className="rtl-flip-inline">→</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </>
  );
}
