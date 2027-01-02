import type { Metadata } from "next";
import CTAButton from "@/components/CTAButton";
import ExperienceSpreads from "@/components/ExperienceSpreads";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import SiteImage from "@/components/SiteImage";
import { config } from "@/lib/config";
import { groupClients, groupCompanies, groupProjects, quickEraCompany } from "@/lib/group";
import { localeParams, resolvePage } from "@/lib/page";
import { pageMetadata } from "@/lib/seo";

export const generateStaticParams = localeParams;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale, dict } = await resolvePage(params);
  return pageMetadata({ locale, path: "/experience", title: dict.experience.title, description: dict.experience.lead });
}

export default async function ExperiencePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale, dict } = await resolvePage(params);
  const base = `/${locale}`;
  const companies = [...groupCompanies, quickEraCompany];

  return (
    <>
      {locale === "ar" && (
        <>
          <header className="experience-page-header" lang="ar" dir="rtl">
            <div className="wrap experience-page-header-inner">
              <div className="experience-page-header-lead">
                <p className="experience-page-header-title">تجربة كويك إيرا</p>
                <p className="experience-page-header-brand" lang="en" dir="ltr">
                  A foundation of experience, built across specialist businesses and diverse industries.
                </p>
              </div>
              <span aria-hidden className="experience-page-header-rule" />
              <p className="experience-page-header-tagline">خبرات متنوعة، تشكّلت عبر شركات متخصصة ومجالات أعمال متعددة.</p>
            </div>
          </header>
          <ExperienceSpreads />
        </>
      )}

      {locale !== "ar" && (
        <>
      <PageHero eyebrow={dict.experience.eyebrow} title={dict.experience.title} lead={dict.experience.lead} imageLabel={dict.experience.imageLabel} image="/images/experience/construction.jpg" />

      <section className="bg-grey py-20 sm:py-24 lg:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal>
            <SectionHeading eyebrow={dict.experience.heritageEyebrow} title={dict.experience.heritageTitle} />
          </Reveal>
          <Reveal delay={80}>
            <p className="body-copy max-w-2xl text-ink/80">{dict.experience.heritageBody}</p>
            <p className="body-copy mt-5 max-w-2xl text-ink/75">{dict.experience.heritageBody2}</p>
            <dl className="mt-9 grid grid-cols-2 gap-px border border-white/40 bg-ink/10 sm:grid-cols-4">
              {dict.experience.stats.map((stat) => (
                <div key={stat.label} className="bg-beige/90 p-4">
                  <dt className="text-[0.68rem] uppercase tracking-[0.06em] text-ink/70">{stat.label}</dt>
                  <dd className="mt-2 font-display text-[1.6rem] text-burgundy">{stat.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      <section className="section-dark bg-ink py-20 text-beige sm:py-24 lg:py-28">
        <div className="wrap">
          <SectionHeading eyebrow={dict.experience.companiesEyebrow} title={dict.experience.companiesTitle} body={dict.experience.companiesBody} tone="dark" />
          <div className="mt-12 border-t border-beige/15">
            {companies.map((company, idx) => (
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
                          className={`p-1.5 ${company.logo.includes("white") || company.logo.includes("logo-light") || company.logo.includes("kuwait-era") || company.logo.includes("center-claimer") ? "h-16 w-28 !bg-transparent" : "h-12 w-20 bg-grey/95"}`}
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

      <section className="bg-grey py-20 sm:py-24 lg:py-28">
        <div className="wrap">
          <SectionHeading eyebrow={dict.experience.disciplinesEyebrow} title={dict.experience.disciplinesTitle} body={dict.experience.disciplinesBody} />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {dict.experience.disciplines.map((discipline, idx) => (
              <Reveal key={discipline.title} delay={idx * 50}>
                <article className="h-full border border-ink/15 bg-beige/90 p-6">
                  <span className="text-[0.7rem] font-medium tabular-nums text-ink/70">0{idx + 1}</span>
                  <h3 className="display-4 mt-4 text-burgundy">{discipline.title}</h3>
                  <p className="mt-3 text-[0.86rem] leading-relaxed text-ink/75">{discipline.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-grey py-20 sm:py-24 lg:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal>
            <SiteImage src="/images/about/chairman.jpg" alt={dict.story.chairman.name} className="aspect-[4/5]" sizes="(min-width: 1024px) 40vw, 100vw" position="top" />
          </Reveal>
          <Reveal delay={80} className="flex flex-col justify-center">
            <SectionHeading eyebrow={dict.experience.peopleEyebrow} title={dict.experience.peopleTitle} body={dict.experience.peopleBody} />
            <ul className="mt-8 grid gap-5 sm:grid-cols-3">
              {dict.experience.peopleItems.map((item) => (
                <li key={item.title} className="border-t border-ink/20 pt-4">
                  <h3 className="text-[0.95rem] font-medium text-burgundy">{item.title}</h3>
                  <p className="mt-2 text-[0.82rem] leading-relaxed text-ink/70">{item.body}</p>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-[0.72rem] text-ink/60">{dict.experience.peopleNote}</p>
          </Reveal>
        </div>
      </section>

      <section className="bg-grey py-20 sm:py-24 lg:py-28">
        <div className="wrap">
          <SectionHeading eyebrow={dict.foundation.portfolioEyebrow} title={dict.foundation.portfolioTitle} body={dict.foundation.portfolioBody} />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {groupProjects.map((project, idx) => (
              <Reveal key={project.slug} delay={(idx % 3) * 60}>
                <article className="flex h-full flex-col overflow-hidden border border-ink/15 bg-beige/90">
                  <SiteImage src={project.image} alt={project.name[locale]} className="aspect-[4/3]" sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-[1rem] font-medium leading-snug text-burgundy">{project.name[locale]}</h3>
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
        </div>
      </section>

      <section className="bg-grey py-20 sm:py-24 lg:py-28">
        <div className="wrap">
          <SectionHeading eyebrow={dict.foundation.clientsEyebrow} title={dict.foundation.clientsTitle} body={dict.foundation.clientsBody} />
          <div className="mt-10 grid grid-cols-2 gap-px border border-ink/15 bg-ink/15 sm:grid-cols-3 lg:grid-cols-4">
            {groupClients.map((client) => (
              <div key={client.name} className="flex h-24 items-center justify-center bg-white/60 p-5">
                <SiteImage src={client.src} alt={client.name} fit="contain" className="h-full w-full !bg-transparent opacity-85 transition-all duration-300 hover:scale-[1.04] hover:opacity-100" sizes="(min-width: 1024px) 25vw, 50vw" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-dark bg-ink py-20 text-beige sm:py-24 lg:py-28">
        <div className="wrap flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading title={dict.experience.closingTitle} body={dict.experience.closingBody} tone="dark" />
          <div className="flex flex-wrap gap-3">
            <CTAButton href={`${base}/projects`}>{dict.common.exploreProjects}</CTAButton>
            <CTAButton href={`${base}/register`} variant="outline" className="!border-beige/40 !text-beige hover:!border-beige hover:!bg-beige hover:!text-ink">{dict.common.register}</CTAButton>
          </div>
        </div>
      </section>
        </>
      )}
    </>
  );
}
