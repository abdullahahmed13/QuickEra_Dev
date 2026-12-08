import type { Metadata } from "next";
import CTAButton from "@/components/CTAButton";
import FoundationSpreads from "@/components/FoundationSpreads";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import SiteImage from "@/components/SiteImage";
import { localeParams, resolvePage } from "@/lib/page";
import { pageMetadata } from "@/lib/seo";

export const generateStaticParams = localeParams;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale, dict } = await resolvePage(params);
  return pageMetadata({ locale, path: "/foundation", title: dict.foundation.title, description: dict.foundation.lead });
}

export default async function FoundationPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale, dict } = await resolvePage(params);
  const base = `/${locale}`;
  const commitments = dict.foundation.blocks.slice(2);

  return (
    <>
      {locale === "ar" && <FoundationSpreads />}

      {locale !== "ar" && (
        <>
      <PageHero eyebrow={dict.foundation.eyebrow} title={dict.foundation.title} lead={dict.foundation.lead} imageLabel={dict.foundation.imageLabel} image="/images/experience/future.jpg" />

      <section className="bg-grey py-20 sm:py-24 lg:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <Reveal>
            <SectionHeading eyebrow={dict.foundation.philosophy.eyebrow} title={dict.foundation.philosophy.title} />
            <SiteImage src="/images/textures/stone.jpg" alt={dict.foundation.philosophy.eyebrow} className="mt-9 aspect-[4/3]" sizes="(min-width: 1024px) 38vw, 100vw" />
          </Reveal>
          <Reveal delay={80} className="flex flex-col justify-center">
            <div className="space-y-5">
              {dict.foundation.philosophy.paragraphs.map((paragraph) => (
                <p key={paragraph} className="body-copy max-w-2xl text-ink/75">{paragraph}</p>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-grey py-20 sm:py-24 lg:py-28">
        <div className="wrap">
          <div className="grid gap-px border border-white/40 bg-ink/10 lg:grid-cols-2">
            <Reveal className="bg-beige/90 p-7 sm:p-10">
              <p className="eyebrow text-ink/75">{dict.story.vision.eyebrow}</p>
              <h2 className="display-3 mt-4 text-burgundy">{dict.story.vision.title}</h2>
              <p className="body-copy mt-5 text-ink/75">{dict.story.vision.body}</p>
            </Reveal>
            <Reveal className="bg-beige/90 p-7 sm:p-10" delay={80}>
              <p className="eyebrow text-ink/75">{dict.story.mission.eyebrow}</p>
              <h2 className="display-3 mt-4 text-burgundy">{dict.story.mission.title}</h2>
              <p className="body-copy mt-5 text-ink/75">{dict.story.mission.body}</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-grey py-20 sm:py-24 lg:py-28">
        <div className="wrap">
          <SectionHeading eyebrow={dict.story.values.eyebrow} title={dict.story.values.title} body={dict.story.values.body} />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {dict.story.valuesItems.map((value, idx) => (
              <Reveal key={value.title} delay={idx * 50}>
                <article className="h-full border border-ink/15 bg-beige/90 p-6">
                  <span className="text-[0.7rem] font-medium tabular-nums text-ink/70">0{idx + 1}</span>
                  <h3 className="display-4 mt-4 text-burgundy">{value.title}</h3>
                  <p className="mt-3 text-[0.85rem] leading-relaxed text-ink/75">{value.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-dark bg-ink py-20 text-beige sm:py-24 lg:py-28">
        <div className="wrap">
          <SectionHeading eyebrow={dict.foundation.commitmentsEyebrow} title={dict.foundation.commitmentsTitle} tone="dark" />
          <div className="mt-10 grid gap-px border border-beige/15 bg-beige/15 md:grid-cols-2">
            {commitments.map((block) => (
              <article key={block.title} className="bg-ink p-7 sm:p-9">
                <p className="eyebrow text-gold">{block.eyebrow}</p>
                <h3 className="display-3 mt-4 text-beige">{block.title}</h3>
                <p className="mt-4 text-[0.9rem] leading-relaxed text-beige/70">{block.body}</p>
              </article>
            ))}
          </div>
          <div className="mt-12 flex flex-wrap gap-3">
            <CTAButton href={`${base}/experience`}>{dict.nav.experience}</CTAButton>
            <CTAButton href={`${base}/projects`} variant="outline" className="!border-beige/40 !text-beige hover:!border-beige hover:!bg-beige hover:!text-ink">{dict.common.exploreProjects}</CTAButton>
          </div>
        </div>
      </section>
        </>
      )}
    </>
  );
}
