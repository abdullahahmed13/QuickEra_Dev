import type { Metadata } from "next";
import CTAButton from "@/components/CTAButton";
import Icon from "@/components/Icon";
import LeadForm, { type LeadType } from "@/components/LeadForm";
import OfficeCard from "@/components/OfficeCard";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import TrackedLink from "@/components/TrackedLink";
import { ltrIsolate } from "@/lib/bidi";
import { config } from "@/lib/config";
import { localeParams, resolvePage } from "@/lib/page";
import { pageMetadata } from "@/lib/seo";

export const generateStaticParams = localeParams;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale, dict } = await resolvePage(params);
  return pageMetadata({ locale, path: "/contact", title: dict.contact.title, description: dict.contact.lead });
}

const allowed: LeadType[] = ["enquiry", "register", "call_request", "brochure", "broker", "support", "contact"];

export default async function ContactPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { locale, dict } = await resolvePage(params);
  const sp = await searchParams;
  const requested = typeof sp.type === "string" ? sp.type : "contact";
  const type: LeadType = (allowed as string[]).includes(requested) ? (requested as LeadType) : "contact";

  return (
    <>
      <PageHero eyebrow={dict.contact.eyebrow} title={dict.contact.title} lead={dict.contact.lead} imageLabel={dict.contact.imageLabel} image="/images/group/mariam-tower.jpg" />
      <section className="bg-beige py-16 sm:py-20 lg:py-24">
        <div className="wrap">
          <SectionHeading title={dict.contact.officesTitle} />
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {config.offices.map((office) => <OfficeCard key={office.id} office={office} locale={locale} dict={dict} />)}
          </div>
          <div className="mt-6 grid gap-px border border-ink/15 bg-ink/15 sm:grid-cols-2 lg:grid-cols-4">
            <div className="bg-beige p-5">
              <p className="flex items-center gap-2 text-[0.68rem] uppercase tracking-[0.06em] text-ink/75"><Icon name="phone" className="h-4 w-4 text-olive" />{dict.common.hotline}</p>
              <TrackedLink href={config.phoneHref} event="call_click" locale={locale} className="mt-2 block font-medium hover:underline">{ltrIsolate(config.phone)}</TrackedLink>
            </div>
            <div className="bg-beige p-5">
              <p className="flex items-center gap-2 text-[0.68rem] uppercase tracking-[0.06em] text-ink/75"><Icon name="whatsapp" className="h-4 w-4 text-olive" />{dict.common.whatsapp}</p>
              <TrackedLink href={config.whatsappHref} target="_blank" rel="noopener noreferrer" event="whatsapp_click" locale={locale} className="mt-2 block font-medium hover:underline">{ltrIsolate(config.whatsapp)}</TrackedLink>
            </div>
            <div className="bg-beige p-5">
              <p className="flex items-center gap-2 text-[0.68rem] uppercase tracking-[0.06em] text-ink/75"><Icon name="mail" className="h-4 w-4 text-olive" />{dict.common.email}</p>
              <a href={`mailto:${config.email}`} className="mt-2 block break-all font-medium hover:underline">{config.email}</a>
            </div>
            <div className="bg-beige p-5">
              <p className="flex items-center gap-2 text-[0.68rem] uppercase tracking-[0.06em] text-ink/75"><Icon name="clock" className="h-4 w-4 text-olive" />{dict.common.workingHours}</p>
              <p className="mt-2 font-medium">{config.hours[locale]}</p>
            </div>
          </div>
        </div>
      </section>
      <section id="form" className="scroll-mt-28 bg-grey/60 py-16 sm:py-20 lg:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <div>
            <SectionHeading eyebrow={dict.contact.eyebrow} title={dict.contact.formTitle} body={dict.contact.formBody} />
            <p className="mt-5 text-[0.8rem] text-ink/75">{dict.contact.mapNote}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <CTAButton href={`/${locale}/register`} variant="outline">{dict.common.register}</CTAButton>
              <CTAButton href={`/${locale}/brokers`} variant="outline">{dict.nav.brokers}</CTAButton>
            </div>
          </div>
          <div className="border border-white/45 bg-white/25 p-5 shadow-[0_40px_90px_-62px_rgba(72,9,2,0.45)] backdrop-blur-md sm:p-8">
            <LeadForm type={type} locale={locale} dict={dict} />
          </div>
        </div>
      </section>
    </>
  );
}
