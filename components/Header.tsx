"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { config } from "@/lib/config";
import type { Dictionary } from "@/lib/dictionary";
import type { Locale } from "@/lib/locale";
import { projects } from "@/lib/projects";
import CTAButton from "./CTAButton";
import LanguageSwitcher from "./LanguageSwitcher";

export default function Header({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const [open, setOpen] = useState(false);
  const [projectsOpen, setProjectsOpen] = useState(false);
  const projectsMenuRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const base = `/${locale}`;
  const mainHref = config.homeEnabled ? base : `${base}/our-story`;
  const mainLabel = config.homeEnabled ? dict.nav.home : dict.nav.story;
  const items = [
    ...(config.homeEnabled ? [{ label: dict.nav.home, href: "" }] : []),
    { label: dict.nav.story, href: "/our-story" },
    { label: dict.nav.experience, href: "/experience" },
    { label: dict.nav.foundation, href: "/foundation" },
    { label: dict.nav.eservices, href: "/e-services" },
    { label: dict.nav.media, href: "/media" },
    { label: dict.nav.contact, href: "/contact" },
  ].filter((item) => item.href !== "/e-services" || config.eservicesEnabled);
  const leadingCount = config.homeEnabled ? 4 : 3;

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    setProjectsOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!projectsOpen) return;
    const onPointerDown = (event: MouseEvent | TouchEvent) => {
      if (projectsMenuRef.current && !projectsMenuRef.current.contains(event.target as Node)) {
        setProjectsOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setProjectsOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("touchstart", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("touchstart", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [projectsOpen]);

  const navText = locale === "ar"
    ? "font-display text-[0.9rem]"
    : "font-body text-[0.9rem] font-semibold";

  const isActive = (href: string) => href === "" ? pathname === base : pathname.startsWith(`${base}${href}`);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-ink/10 bg-grey">
        <div className="wrap flex h-[76px] items-center justify-between gap-6">
          <Link href={mainHref} className="flex items-center" aria-label={`${config.brand.short.en} — ${mainLabel}`}>
            <Image
              src="/images/brand/quick-era-logo-ink.png"
              alt={`${config.brand.short.en} ${config.brand.descriptor}`}
              width={1406}
              height={385}
              priority
              sizes="180px"
              className="h-9 w-auto sm:h-10"
            />
          </Link>

          <nav aria-label={dict.common.menu} className="hidden items-center gap-5 min-[1400px]:flex">
            {items.slice(0, leadingCount).map((item) => (
              <Link key={item.href} href={`${base}${item.href}`} className={`link-underline py-2 ${navText} font-bold transition-colors ${isActive(item.href) ? "text-burgundy underline decoration-burgundy/60 decoration-2 underline-offset-4" : "text-ink/80 hover:text-ink"}`}>
                {item.label}
              </Link>
            ))}
            <div ref={projectsMenuRef} className="relative">
              <details
                className="group"
                open={projectsOpen}
                onToggle={(event) => setProjectsOpen(event.currentTarget.open)}
              >
                <summary className={`flex cursor-pointer list-none items-center gap-1.5 py-2 ${navText} font-bold ${pathname.startsWith(`${base}/projects`) ? "text-burgundy underline decoration-burgundy/60 decoration-2 underline-offset-4" : "text-ink/80"}`}>
                  {dict.nav.projects}
                  <span aria-hidden className="text-[0.6rem] transition-transform group-open:rotate-180">▾</span>
                </summary>
                <div className="absolute start-0 top-full z-50 mt-2 w-64 border border-ink/15 bg-grey p-2">
                  <Link href={`${base}/projects`} onClick={() => setProjectsOpen(false)} className="block px-3 py-2.5 text-[0.8125rem] hover:bg-ink hover:text-beige">{dict.nav.projects}</Link>
                  {projects.map((p) => (
                    <Link key={p.slug} href={`${base}/projects/${p.slug}`} onClick={() => setProjectsOpen(false)} className="block px-3 py-2.5 text-[0.8125rem] hover:bg-ink hover:text-beige">
                      {p.name[locale]}
                    </Link>
                  ))}
                </div>
              </details>
            </div>
            {items.slice(leadingCount).map((item) => (
              <Link key={item.href} href={`${base}${item.href}`} className={`link-underline py-2 ${navText} font-bold transition-colors ${isActive(item.href) ? "text-burgundy underline decoration-burgundy/60 decoration-2 underline-offset-4" : "text-ink/80 hover:text-ink"}`}>
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3 sm:gap-5">
            <div className="hidden sm:block"><LanguageSwitcher locale={locale} label={dict.common.language} /></div>
            <CTAButton href={`${base}/register`} arrow={false} className="!min-h-11 !px-4 !text-[0.75rem] max-[379px]:hidden lg:!px-5">{dict.common.register}</CTAButton>
            <button type="button" onClick={() => setOpen(true)} aria-expanded={open} aria-controls="mobile-menu" className="flex min-h-11 items-center gap-2 py-2 text-[0.75rem] font-medium uppercase tracking-[0.08em] min-[1400px]:hidden">
              <span aria-hidden className="flex w-5 flex-col gap-1"><span className="h-px w-full bg-ink" /><span className="h-px w-full bg-ink" /><span className="h-px w-full bg-ink" /></span>
              <span className="sr-only">{dict.common.menu}</span>
            </button>
          </div>
        </div>
      </header>

      <div id="mobile-menu" inert={!open} className={`section-dark fixed inset-0 z-[80] bg-ink text-beige transition-opacity duration-300 min-[1400px]:hidden ${open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"}`} aria-hidden={!open}>
        <div className="wrap flex h-[76px] items-center justify-between">
          <Image src="/images/brand/quick-era-logo-light.png" alt={`${config.brand.short.en} ${config.brand.descriptor}`} width={1406} height={385} sizes="160px" className="h-9 w-auto" />
          <button type="button" onClick={() => setOpen(false)} className="px-2 py-3 text-[0.75rem] uppercase tracking-[0.08em]">{dict.common.close} ✕</button>
        </div>
        <nav aria-label={dict.common.menu} className="wrap mt-6 flex h-[calc(100svh-110px)] flex-col overflow-y-auto pb-16">
          {items.slice(0, leadingCount).map((item) => (
            <Link key={item.href} href={`${base}${item.href}`} onClick={() => setOpen(false)} className="border-b border-beige/15 py-4 font-display text-[1.6rem] leading-tight">
              {item.label}
            </Link>
          ))}
          <Link href={`${base}/projects`} onClick={() => setOpen(false)} className="border-b border-beige/15 py-4 font-display text-[1.6rem] leading-tight">{dict.nav.projects}</Link>
          {projects.map((p) => (
            <Link key={p.slug} href={`${base}/projects/${p.slug}`} onClick={() => setOpen(false)} className="border-b border-beige/10 py-3 ps-5 text-[0.9rem] text-beige/75">
              {p.name[locale]}
            </Link>
          ))}
          {items.slice(leadingCount).map((item) => (
            <Link key={item.href} href={`${base}${item.href}`} onClick={() => setOpen(false)} className="border-b border-beige/15 py-4 font-display text-[1.6rem] leading-tight">
              {item.label}
            </Link>
          ))}
          <div className="mt-8 flex items-center justify-between gap-4">
            <LanguageSwitcher locale={locale} label={dict.common.language} />
            <CTAButton href={`${base}/register`} arrow={false} className="!bg-gold !text-ink hover:!bg-ink hover:!text-beige">{dict.common.register}</CTAButton>
          </div>
        </nav>
      </div>
    </>
  );
}
