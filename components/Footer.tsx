import Image from "next/image";
import Link from "next/link";
import { config } from "@/lib/config";
import type { Dictionary } from "@/lib/dictionary";
import type { Locale } from "@/lib/locale";
import { projects } from "@/lib/projects";
import Icon from "./Icon";
import SocialIcon from "./SocialIcon";
import { ltrIsolate } from "@/lib/bidi";
import TrackedLink from "./TrackedLink";

export default function Footer({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const base = `/${locale}`;
  const mainHref = config.homeEnabled ? base : `${base}/our-story`;
  const mainLabel = config.homeEnabled ? dict.nav.home : dict.nav.story;
  const quick = [
    { label: dict.nav.story, href: "/our-story" },
    { label: dict.nav.experience, href: "/experience" },
    { label: dict.nav.foundation, href: "/foundation" },
    { label: dict.nav.eservices, href: "/e-services" },
    { label: dict.nav.media, href: "/media" },
    { label: dict.nav.contact, href: "/contact" },
  ].filter((item) => item.href !== "/e-services" || config.eservicesEnabled);
  return (
    <footer className="footer-bold section-dark bg-[#272727] pt-16 text-white sm:pt-20">
      <div className="wrap">
        <div className="footer-grid grid gap-x-5 gap-y-12 md:grid-cols-2 xl:grid-cols-[1.2fr_0.7fr_0.8fr_1.5fr_1.15fr]">
          <div className="footer-brand">
            <Link href={mainHref} className="inline-flex" aria-label={`${config.brand.short.en} — ${mainLabel}`}>
              <Image
                src="/images/brand/quick-era-logo-light.png"
                alt={`${config.brand.short.en} ${config.brand.descriptor}`}
                width={1406}
                height={385}
                sizes="200px"
                className="h-11 w-auto brightness-0 invert"
              />
            </Link>
            <div className="mt-6 flex flex-wrap gap-2">
              {config.contactLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  target={link.external ? "_blank" : undefined}
                  rel={link.external ? "noopener noreferrer" : undefined}
                  aria-label={link.label[locale]}
                  title={link.label[locale]}
                  className="flex h-11 items-center gap-2 border border-white/25 px-3 text-[0.76rem] font-medium text-white/75 transition-colors hover:border-white hover:text-white"
                >
                  <Icon name={link.icon} className="h-4 w-4" />
                  <span>{link.short[locale]}</span>
                </a>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {config.social.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  title={social.label}
                  className="flex h-10 w-10 items-center justify-center border border-white/25 text-white/70 transition-colors hover:border-white hover:text-white"
                >
                  <SocialIcon name={social.id} className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <nav className="footer-col footer-quick" aria-label={dict.common.footer.quickLinks}>
            <h2 className="eyebrow text-white/55">{dict.common.footer.quickLinks}</h2>
            <ul className="mt-5 space-y-2.5 text-[0.9rem] text-white/75">
              {config.homeEnabled && <li><Link className="hover:text-white" href={base}>{dict.nav.home}</Link></li>}
              {quick.map((q) => <li key={q.href}><Link className="hover:text-white" href={`${base}${q.href}`}>{q.label}</Link></li>)}
              <li><Link className="hover:text-white" href={`${base}/register`}>{dict.common.register}</Link></li>
            </ul>
          </nav>

          <nav className="footer-col footer-projects" aria-label={dict.common.footer.ourProjects}>
            <h2 className="eyebrow text-white/55">{dict.common.footer.ourProjects}</h2>
            <ul className="mt-5 space-y-2.5 text-[0.9rem] text-white/75">
              {projects.map((p) => (
                <li key={p.slug}><Link className="hover:text-white" href={`${base}/projects/${p.slug}`}>{p.name[locale]}</Link></li>
              ))}
              <li><Link className="hover:text-white" href={`${base}/projects`}>{dict.common.viewAll}</Link></li>
            </ul>
          </nav>

          <div className="footer-col footer-offices">
            <h2 className="eyebrow text-white/55">{dict.common.footer.offices}</h2>
            <ul className="mt-5 space-y-5 text-[0.9rem] text-white/75">
              {config.offices.map((office) => (
                <li key={office.id}>
                  <a
                    href={office.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex gap-2.5 transition-colors hover:text-white"
                  >
                    <Icon name="pin" className="mt-0.5 h-4.5 w-4.5 shrink-0 text-white" />
                    <span className="whitespace-pre-line">{`${office.name[locale]}\n${office.address[locale]}`}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col footer-contact">
            <h2 className="eyebrow text-white/55">{dict.common.footer.contact}</h2>
            <ul className="mt-5 space-y-3 text-[0.9rem] text-white/75">
              <li className="flex gap-2.5"><Icon name="phone" className="mt-0.5 h-4.5 w-4.5 shrink-0 text-white" /><TrackedLink href={config.phoneHref} event="call_click" locale={locale} className="hover:text-white">{ltrIsolate(config.phone)}</TrackedLink></li>
              <li className="flex gap-2.5"><Icon name="whatsapp" className="mt-0.5 h-4.5 w-4.5 shrink-0 text-white" /><TrackedLink href={config.whatsappHref} event="whatsapp_click" locale={locale} className="hover:text-white" target="_blank" rel="noopener noreferrer">{ltrIsolate(config.whatsapp)}</TrackedLink></li>
              <li className="flex gap-2.5"><Icon name="mail" className="mt-0.5 h-4.5 w-4.5 shrink-0 text-white" /><a href={`mailto:${config.email}`} className="break-all hover:text-white">{config.email}</a></li>
            </ul>
          </div>
        </div>

      </div>
      <div className="mt-14 border-t border-white/15 bg-[#272727] py-6">
        <div className="footer-bottom wrap flex flex-col gap-4 text-[0.85rem] text-white/60 md:flex-row md:items-center md:justify-between">
          <p>
            {dict.common.footer.groupLine}{" "}
            <a href={config.group.url} target="_blank" rel="noopener noreferrer" className="link-underline text-white/85">{dict.common.footer.groupLink}</a>
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link href={`${base}/privacy`} className="hover:text-white">{dict.common.footer.privacy}</Link>
            <Link href={`${base}/terms`} className="hover:text-white">{dict.common.footer.terms}</Link>
            <span className="text-white/60">{dict.common.footer.copyright}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
