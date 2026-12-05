import type { Metadata } from "next";
import Icon from "@/components/Icon";
import LeadForm from "@/components/LeadForm";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import { ltrIsolate } from "@/lib/bidi";
import { config } from "@/lib/config";
import { localeParams, resolvePage } from "@/lib/page";
import { pageMetadata } from "@/lib/seo";

export const generateStaticParams = localeParams;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale, dict } = await resolvePage(params);
  return pageMetadata({ locale, path: "/register", title: dict.register.title, description: dict.register.lead });
}

export default async function RegisterPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale, dict } = await resolvePage(params);
  return (
    <>
      <PageHero eyebrow={dict.register.eyebrow} title={dict.register.title} lead={dict.register.lead} imageLabel={dict.register.imageLabel} image="/images/textures/stone.jpg" />
      <section className="bg-beige py-16 sm:py-20 lg:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <div>
            <SectionHeading eyebrow={dict.register.eyebrow} title={dict.register.formTitle} />
            <ul className="mt-7 space-y-4 text-[0.9rem] text-ink/75">
              <li className="flex gap-3"><Icon name="check" className="mt-0.5 h-4.5 w-4.5 shrink-0 text-olive" />{dict.common.unitTypes}</li>
              <li className="flex gap-3"><Icon name="check" className="mt-0.5 h-4.5 w-4.5 shrink-0 text-olive" />{config.hours[locale]}</li>
              <li className="flex gap-3"><Icon name="check" className="mt-0.5 h-4.5 w-4.5 shrink-0 text-olive" />{dict.common.form.privacyNote}</li>
            </ul>
            <div className="mt-7 border-t border-ink/15 pt-5 text-[0.85rem] text-ink/65">
              <p>{ltrIsolate(config.phone)}</p>
              <p className="mt-1">{config.email}</p>
            </div>
          </div>
          <div className="border border-white/45 bg-white/25 p-5 shadow-[0_40px_90px_-62px_rgba(72,9,2,0.45)] backdrop-blur-md sm:p-8">
            <LeadForm type="register" locale={locale} dict={dict} heading={dict.register.formTitle} />
          </div>
        </div>
      </section>
    </>
  );
}
