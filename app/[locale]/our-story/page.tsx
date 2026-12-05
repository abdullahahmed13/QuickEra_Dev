import type { Metadata } from "next";
import CTAButton from "@/components/CTAButton";
import PageHero from "@/components/PageHero";
import SiteImage from "@/components/SiteImage";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { groupCompanies } from "@/lib/group";
import { localeParams, resolvePage } from "@/lib/page";
import { pageMetadata } from "@/lib/seo";

export const generateStaticParams = localeParams;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale, dict } = await resolvePage(params);
  return pageMetadata({ locale, path: "/our-story", title: dict.story.hero.title, description: dict.story.who.paragraphs[0] });
}

export default async function StoryPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale, dict } = await resolvePage(params);
  const base = `/${locale}`;

  return (
    <>
      <PageHero eyebrow={dict.story.hero.eyebrow} title={dict.story.hero.title} lead={dict.story.hero.lead} imageLabel={dict.story.hero.imageLabel} image="/images/brand/roots.jpg" />

      <section className="bg-beige py-20 sm:py-24 lg:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal>
            <SiteImage src="/images/about/chairman.jpg" alt={`${dict.story.chairman.name} — ${dict.story.chairman.role}`} className="aspect-[4/5]" sizes="(min-width: 1024px) 40vw, 100vw" position="top" />
          </Reveal>
          <Reveal delay={100} className="flex flex-col justify-center">
            <p className="eyebrow flex items-center gap-3 text-ink/75"><span aria-hidden className="h-px w-8 bg-olive" />{dict.story.chairman.eyebrow}</p>
            <h2 className="display-2 mt-5 max-w-xl">{dict.story.chairman.title}</h2>
            <div className="mt-7 max-w-2xl space-y-4">
              {dict.story.chairman.paragraphs.map((paragraph) => (
                <p key={paragraph} className="body-copy text-ink/75">{paragraph}</p>
              ))}
            </div>
            <div className="mt-8 flex items-center gap-4 border-t border-ink/15 pt-5">
              <span aria-hidden className="h-px w-10 bg-olive" />
              <div>
                <p className="font-medium text-ink">{dict.story.chairman.name}</p>
                <p className="mt-1 text-[0.82rem] text-ink/70">{dict.story.chairman.role}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-grey/60 py-20 sm:py-24 lg:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          <SectionHeading eyebrow={dict.story.who.eyebrow} title={dict.story.who.title} />
          <div className="space-y-5">
            {dict.story.who.paragraphs.map((p, i) => (
              <Reveal key={i} delay={i * 60}><p className="body-copy max-w-3xl text-ink/75">{p}</p></Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-dark bg-ink py-20 text-beige sm:py-24 lg:py-28">
        <div className="wrap">
          <SectionHeading eyebrow={dict.story.roots.eyebrow} title={dict.story.roots.title} body={dict.story.roots.body} tone="dark" />
          <div className="mt-12 grid gap-px border border-beige/15 bg-beige/15 md:grid-cols-3">
            {groupCompanies.map((company, idx) => (
              <Reveal key={company.id} delay={idx * 60}>
                <article className="h-full bg-ink p-7">
                  {company.logo ? (
                    <SiteImage
                      src={company.logo}
                      alt={company.name[locale]}
                      fit="contain"
                      className={`mb-5 p-1.5 ${company.logo.includes("white") ? "h-14 w-24 !bg-transparent" : "h-14 w-14 bg-grey/90"}`}
                      sizes="96px"
                    />
                  ) : (
                    <span className="mb-5 flex h-14 w-14 items-center justify-center border border-gold/60 font-display text-[0.7rem] tracking-[0.12em] text-gold">{company.monogram}</span>
                  )}
                  <span className="text-[0.7rem] font-medium tabular-nums tracking-[0.08em] text-beige/70">0{idx + 1}</span>
                  <h3 className="display-4 mt-4">{company.name[locale]}</h3>
                  <p className="mt-2 text-[0.85rem] text-beige/60">{company.meta[locale]}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-beige py-20 sm:py-24 lg:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <SectionHeading eyebrow={dict.story.philosophy.eyebrow} title={dict.story.philosophy.title} body={dict.story.philosophy.body} />
          </Reveal>
          <div className="grid gap-px border border-ink/15 bg-ink/15">
            <Reveal className="bg-beige p-7">
              <p className="eyebrow text-ink/75">{dict.story.vision.eyebrow}</p>
              <h3 className="display-3 mt-3">{dict.story.vision.title}</h3>
              <p className="mt-4 text-ink/75">{dict.story.vision.body}</p>
            </Reveal>
            <Reveal className="bg-beige p-7" delay={80}>
              <p className="eyebrow text-ink/75">{dict.story.mission.eyebrow}</p>
              <h3 className="display-3 mt-3">{dict.story.mission.title}</h3>
              <p className="mt-4 text-ink/75">{dict.story.mission.body}</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-grey/60 py-20 sm:py-24 lg:py-28">
        <div className="wrap">
          <SectionHeading eyebrow={dict.story.values.eyebrow} title={dict.story.values.title} body={dict.story.values.body} />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {dict.story.valuesItems.map((v, idx) => (
              <Reveal key={v.title} delay={idx * 50}>
                <article className="h-full border border-ink/15 bg-beige p-6">
                  <span className="text-[0.7rem] font-medium tabular-nums text-ink/75">0{idx + 1}</span>
                  <h3 className="display-4 mt-4">{v.title}</h3>
                  <p className="mt-3 text-[0.85rem] leading-relaxed text-ink/70">{v.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <CTAButton href={`${base}/foundation`} variant="outline">{dict.nav.foundation}</CTAButton>
            <CTAButton href={`${base}/register`}>{dict.common.registerInterest}</CTAButton>
          </div>
        </div>
      </section>
    </>
  );
}
