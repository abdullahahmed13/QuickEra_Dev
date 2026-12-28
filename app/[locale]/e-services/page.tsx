import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import CTAButton from "@/components/CTAButton";
import Icon from "@/components/Icon";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { config } from "@/lib/config";
import { localeParams, resolvePage } from "@/lib/page";
import { pageMetadata } from "@/lib/seo";

export const generateStaticParams = localeParams;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale, dict } = await resolvePage(params);
  return pageMetadata({ locale, path: "/e-services", title: dict.eservices.title, description: dict.eservices.lead });
}

export default async function EServicesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale, dict } = await resolvePage(params);
  const base = `/${locale}`;
  if (!config.eservicesEnabled) redirect(base);
  const links: (string | null)[] = [
    `${base}/contact?type=enquiry`,
    `${base}/register`,
    `${base}/contact?type=enquiry`,
    `${base}/contact?type=brochure`,
    null,
    null,
  ];
  const icons = ["mail", "building", "pin", "download", "phone", "settings"];

  return (
    <>
      <PageHero eyebrow={dict.eservices.eyebrow} title={dict.eservices.title} lead={dict.eservices.lead} imageLabel={dict.eservices.imageLabel} image="/images/textures/wall.jpg" />
      <section className="bg-grey py-20 sm:py-24 lg:py-28">
        <div className="wrap">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {dict.eservices.cards.map((card, idx) => {
              const href = links[idx];
              const content = (
                <>
                  <div className="flex items-start justify-between gap-4">
                    <Icon name={icons[idx]} className="h-7 w-7 text-olive" />
                    {!href && <span className="border border-ink/25 px-2 py-1 text-[0.62rem] uppercase tracking-[0.06em] text-ink/75">{dict.common.comingSoon}</span>}
                  </div>
                  <h2 className="display-4 mt-6 text-burgundy">{card.title}</h2>
                  <p className="mt-3 text-[0.9rem] leading-relaxed text-ink/70">{card.body}</p>
                  {href && <span className="mt-6 inline-flex items-center gap-2 text-[0.78rem] font-medium text-ink/80 underline decoration-copper/70 underline-offset-4">{dict.common.learnMore} <span aria-hidden className="rtl-flip-inline">→</span></span>}
                </>
              );
              return (
                <Reveal key={card.title} delay={idx * 50}>
                  {href ? (
                    <Link href={href} className="group flex h-full flex-col border border-ink/15 bg-beige/90 p-6 transition-colors hover:border-gold/60">{content}</Link>
                  ) : (
                    <div className="flex h-full flex-col border border-white/30 bg-beige/40 p-6 opacity-70">{content}</div>
                  )}
                </Reveal>
              );
            })}
          </div>
          <div className="mt-10 flex flex-col gap-4 border-t border-ink/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-2xl text-[0.85rem] text-ink/75">{dict.eservices.note}</p>
            <div className="flex flex-wrap gap-3">
              <CTAButton href={`${base}/contact`} variant="outline">{dict.nav.contact}</CTAButton>
              <CTAButton href={`${base}/register`}>{dict.common.register}</CTAButton>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
