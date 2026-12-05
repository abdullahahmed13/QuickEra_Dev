import type { Metadata } from "next";
import CTAButton from "@/components/CTAButton";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import SiteImage from "@/components/SiteImage";
import { config } from "@/lib/config";
import { groupClients, groupCompanies, groupProjects } from "@/lib/group";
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
  const images = [
    "/images/textures/stone.jpg",
    "/images/textures/wall.jpg",
    "/images/group/one-sharq.jpg",
    "/images/textures/palm.jpg",
  ];

  return (
    <>
      <PageHero eyebrow={dict.foundation.eyebrow} title={dict.foundation.title} lead={dict.foundation.lead} imageLabel={dict.foundation.imageLabel} image="/images/experience/future.jpg" />

      <section className="bg-beige py-20 sm:py-24 lg:py-28">
        <div className="wrap space-y-12 lg:space-y-16">
          {dict.foundation.blocks.map((block, idx) => (
            <Reveal key={block.title}>
              <div className="grid items-center gap-8 border-b border-ink/15 pb-12 last:border-0 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
                <SiteImage src={images[idx]} alt={`${block.eyebrow} — ${block.title}`} className="aspect-[16/10]" sizes="(min-width: 1024px) 45vw, 100vw" />
                <div>
                  <p className="eyebrow flex items-center gap-3 text-ink/75"><span aria-hidden className="h-px w-8 bg-olive" />0{idx + 1} · {block.eyebrow}</p>
                  <h2 className="display-3 mt-4">{block.title}</h2>
                  <p className="body-copy mt-5 max-w-2xl text-ink/75">{block.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-ink py-20 text-beige sm:py-24 lg:py-28">
        <div className="wrap">
          <Reveal>
            <div className="max-w-3xl">
              <p className="eyebrow flex items-center gap-3 text-gold"><span aria-hidden className="h-px w-8 bg-gold" />{dict.foundation.groupEyebrow}</p>
              <h2 className="display-2 mt-5 text-beige">{dict.foundation.groupTitle}</h2>
              <p className="lead mt-5 text-beige/70">{dict.foundation.groupBody}</p>
              <a href={config.group.url} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-2 text-[0.85rem] font-medium text-gold underline decoration-gold/50 underline-offset-4 hover:text-beige">
                {dict.foundation.groupCta} <span aria-hidden className="rtl-flip-inline">→</span>
              </a>
            </div>
          </Reveal>
          <div className="mt-12 border-t border-beige/15">
            {groupCompanies.map((company, idx) => (
              <Reveal key={company.id} delay={idx * 40}>
                <article className="grid gap-8 border-b border-beige/15 py-10 lg:grid-cols-[0.52fr_0.9fr_1.15fr] lg:gap-10">
                  {company.image && (
                    <SiteImage src={company.image} alt={company.name[locale]} className="aspect-[4/3] lg:aspect-[4/5]" sizes="(min-width: 1024px) 20vw, 100vw" />
                  )}
                  <div>
                    <div className="flex items-start gap-4">
                      {company.logo ? (
                        <SiteImage
                          src={company.logo}
                          alt={company.name[locale]}
                          fit="contain"
                          className={`p-1.5 ${company.logo.includes("white") ? "h-16 w-28 !bg-transparent" : "h-12 w-20 bg-grey/95"}`}
                          sizes="96px"
                        />
                      ) : (
                        <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-gold/60 font-display text-[0.8rem] tracking-[0.12em] text-gold">{company.monogram}</span>
                      )}
                      <div>
                        <p className="text-[0.7rem] font-medium tabular-nums text-gold">0{idx + 1}</p>
                        <h3 className="display-3 mt-2 text-beige">{company.name[locale]}</h3>
                        <p className="mt-2 text-[0.8rem] text-gold">{company.meta[locale]}</p>
                      </div>
                    </div>
                    <p className="mt-6 text-[1rem] leading-relaxed text-beige/85">{company.tagline[locale]}</p>
                  </div>
                  <div className="flex flex-col justify-between gap-6 lg:border-s lg:border-beige/15 lg:ps-8">
                    <p className="text-[0.9rem] leading-relaxed text-beige/65">{company.description[locale]}</p>
                    {company.url && (
                      <a href={company.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-[0.82rem] font-medium text-gold underline decoration-gold/50 underline-offset-4 hover:text-beige">
                        {dict.foundation.exploreCompany}
                        <span aria-hidden className="rtl-flip-inline">→</span>
                      </a>
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-grey/60 py-20 sm:py-24 lg:py-28">
        <div className="wrap">
          <SectionHeading eyebrow={dict.foundation.portfolioEyebrow} title={dict.foundation.portfolioTitle} body={dict.foundation.portfolioBody} />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {groupProjects.map((project, idx) => (
              <Reveal key={project.slug} delay={(idx % 3) * 60}>
                <article className="flex h-full flex-col overflow-hidden border border-ink/15 bg-beige">
                  <SiteImage src={project.image} alt={project.name[locale]} className="aspect-[4/3]" sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-[1rem] font-medium leading-snug">{project.name[locale]}</h3>
                      <span className={`shrink-0 border px-2 py-1 text-[0.6rem] uppercase tracking-[0.06em] ${project.status === "completed" ? "border-ink/30 text-ink/70" : "border-gold text-ink/80"}`}>
                        {project.status === "completed" ? dict.foundation.statusCompleted : dict.foundation.statusOngoing}
                      </span>
                    </div>
                    <p className="mt-3 text-[0.82rem] text-ink/75">{project.location[locale]}</p>
                    <p className="mt-1 text-[0.78rem] text-ink/70">{project.client[locale]}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          <p className="mt-6 max-w-3xl text-[0.75rem] text-ink/75">{dict.foundation.portfolioNote}</p>
        </div>
      </section>

      <section className="bg-beige py-20 sm:py-24 lg:py-28">
        <div className="wrap">
          <SectionHeading eyebrow={dict.foundation.clientsEyebrow} title={dict.foundation.clientsTitle} body={dict.foundation.clientsBody} />
          <div className="mt-10 grid grid-cols-2 gap-px border border-ink/15 bg-ink/15 sm:grid-cols-3 lg:grid-cols-4">
            {groupClients.map((client) => (
              <div key={client.name} className="flex h-24 items-center justify-center bg-grey/50 p-5">
                <SiteImage src={client.src} alt={client.name} fit="contain" className="h-full w-full !bg-transparent opacity-85 transition-all duration-300 hover:scale-[1.04] hover:opacity-100" sizes="(min-width: 1024px) 25vw, 50vw" />
              </div>
            ))}
          </div>
          <p className="mt-5 text-[0.75rem] text-ink/75">{dict.foundation.clientsNote}</p>
        </div>
      </section>

      <section className="section-dark bg-ink py-20 text-beige sm:py-24 lg:py-28">
        <div className="wrap flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading title={dict.foundation.ctaTitle} body={dict.foundation.ctaBody} tone="dark" />
          <div className="flex flex-wrap gap-3">
            <CTAButton href={`${base}/register`}>{dict.common.registerInterest}</CTAButton>
            <CTAButton href={`${base}/our-story`} variant="outline" className="!border-beige/40 !text-beige hover:!border-beige hover:!bg-beige hover:!text-ink">{dict.nav.story}</CTAButton>
          </div>
        </div>
      </section>
    </>
  );
}
