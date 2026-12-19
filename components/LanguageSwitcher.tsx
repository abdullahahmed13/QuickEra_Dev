"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/lib/locale";
import { enabledLocales } from "@/lib/locale";

export default function LanguageSwitcher({ locale, label }: { locale: Locale; label: string }) {
  const pathname = usePathname() || `/${locale}`;
  if (enabledLocales.length < 2) return null;
  const rest = pathname.replace(/^\/(ar|en)(?=\/|$)/, "") || "";
  return (
    <nav aria-label={label} className="flex items-center gap-1 text-[0.75rem] font-medium tracking-[0.08em]">
      {enabledLocales.map((l, i) => (
        <span key={l} className="flex items-center gap-1">
          {i > 0 && <span aria-hidden className="opacity-30">/</span>}
          <Link
            href={`/${l}${rest}`}
            hrefLang={l}
            aria-current={l === locale ? "true" : undefined}
            className={`px-1 py-2 uppercase transition-opacity ${l === locale ? "underline underline-offset-4 opacity-100" : "opacity-80 hover:opacity-100"}`}
          >
            {l}
          </Link>
        </span>
      ))}
    </nav>
  );
}
