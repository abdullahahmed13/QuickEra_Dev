import type { Metadata } from "next";
import Icon from "@/components/Icon";
import LeadForm from "@/components/LeadForm";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { localeParams, resolvePage } from "@/lib/page";
import { pageMetadata } from "@/lib/seo";

export const generateStaticParams = localeParams;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale, dict } = await resolvePage(params);
  return pageMetadata({ locale, path: "/brokers", title: dict.brokers.title, description: dict.brokers.lead });
}

export default async function BrokersPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale, dict } = await resolvePage(params);
  const icons = ["shield", "mail", "check", "building"];
  return (
    <>
      <PageHero eyebrow={dict.brokers.eyebrow} title={dict.brokers.title} lead={dict.brokers.lead} imageLabel={dict.brokers.imageLabel} image="/images/experience/planning.jpg" />
      <section className="bg-beige py-20 sm:py-24 lg:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeading eyebrow={dict.brokers.eyebrow} title={dict.brokers.introTitle} />
          <p className="body-copy max-w-2xl text-ink/75">{dict.brokers.introBody}</p>
        </div>
      </section>
      <section className="bg-grey/60 py-20 sm:py-24 lg:py-28">
        <div className="wrap">
          <SectionHeading title={dict.brokers.benefitsTitle} />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {dict.brokers.benefits.map((b, idx) => (
              <Reveal key={b.title} delay={idx * 60}>
                <article className="h-full border border-ink/15 bg-beige p-6">
                  <Icon name={icons[idx]} className="h-6 w-6 text-olive" />
                  <h3 className="display-4 mt-5">{b.title}</h3>
                  <p className="mt-3 text-[0.88rem] leading-relaxed text-ink/70">{b.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <div className="mt-16">
            <SectionHeading title={dict.brokers.stepsTitle} />
            <ol className="mt-8 grid gap-px border border-ink/15 bg-ink/15 md:grid-cols-3">
              {dict.brokers.steps.map((s, idx) => (
                <li key={s.title} className="bg-beige p-6">
                  <span className="text-[0.72rem] font-medium tabular-nums text-ink/75">0{idx + 1}</span>
                  <h3 className="display-4 mt-3">{s.title}</h3>
                  <p className="mt-3 text-[0.88rem] leading-relaxed text-ink/70">{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
      <section id="form" className="scroll-mt-28 bg-beige py-20 sm:py-24 lg:py-28">
        <div className="wrap grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <SectionHeading eyebrow={dict.brokers.eyebrow} title={dict.brokers.formTitle} body={dict.brokers.formBody} />
          <div className="border border-white/45 bg-white/25 p-5 shadow-[0_40px_90px_-62px_rgba(72,9,2,0.45)] backdrop-blur-md sm:p-8">
            <LeadForm type="broker" locale={locale} dict={dict} />
          </div>
        </div>
      </section>
    </>
  );
}
