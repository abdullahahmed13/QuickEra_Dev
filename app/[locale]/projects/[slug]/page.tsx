import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AmenityGrid from "@/components/AmenityGrid";
import CTAButton from "@/components/CTAButton";
import FloorPlanTabs from "@/components/FloorPlanTabs";
import Gallery from "@/components/Gallery";
import Icon from "@/components/Icon";
import LeadForm from "@/components/LeadForm";
import PageHero from "@/components/PageHero";
import SiteImage from "@/components/SiteImage";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import TrackedLink from "@/components/TrackedLink";
import { ltrIsolate } from "@/lib/bidi";
import UnitTable from "@/components/UnitTable";
import { config } from "@/lib/config";
import { localeParams, resolvePage } from "@/lib/page";
import { getProject, projects, unitTypes } from "@/lib/projects";
import { pageMetadata } from "@/lib/seo";
import { locales } from "@/lib/locale";

export function generateStaticParams() {
  return locales.flatMap((locale) => projects.map((project) => ({ locale, slug: project.slug })));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale, dict } = await resolvePage(params);
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return pageMetadata({ locale, path: `/projects/${project.slug}`, title: `${project.name[locale]} — ${project.location[locale]}`, description: project.description[locale] });
}

export default async function ProjectPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, dict } = await resolvePage(params);
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const base = `/${locale}`;
  const sections = dict.common.projectSections;
  const nav = [
    ["overview", sections.overview],
    ["gallery", sections.gallery],
    ["floor-plans", sections.floorPlans],
    ["site-map", sections.siteMap],
    ["commercial", sections.commercial],
    ["medical", sections.medical],
    ["video", sections.video],
    ["amenities", sections.amenities],
    ["location", sections.location],
  ] as const;
  const facts = [
    [dict.projects.facts.plotArea, project.facts.plotArea[locale]],
    [dict.projects.facts.floors, project.facts.floors[locale]],
    [dict.projects.facts.units, project.facts.units[locale]],
    [dict.projects.facts.delivery, project.facts.delivery[locale]],
  ];

  return (
    <div className="pb-16 sm:pb-0">
      <PageHero eyebrow={project.location[locale]} title={project.name[locale]} lead={project.tagline[locale]} imageLabel={project.heroLabel[locale]} image={project.hero}>
        <p className="text-[0.8rem] uppercase tracking-[0.08em] text-beige/65">{unitTypes[locale]}</p>
      </PageHero>

      <nav aria-label={sections.overview} className="sticky top-[76px] z-40 hidden border-b border-ink/10 bg-grey/95 supports-[backdrop-filter]:bg-grey/80 sm:block">
        <div className="wrap flex items-center justify-between gap-4">
          <ul className="no-bar flex min-w-0 flex-1 gap-5 overflow-x-auto py-3 text-[0.78rem] font-medium">
            {nav.map(([id, label]) => (
              <li key={id}><a href={`#${id}`} className="whitespace-nowrap py-2 text-ink/70 transition-colors hover:text-ink">{label}</a></li>
            ))}
          </ul>
          <a href="#enquire" className="hidden min-h-10 shrink-0 items-center gap-2 bg-gold px-4 py-2 text-[0.75rem] font-medium text-ink sm:inline-flex">
            {dict.projects.subnavEnquire} <span aria-hidden className="rtl-flip-inline">→</span>
          </a>
        </div>
      </nav>

      <section id="overview" className="scroll-mt-32 bg-grey py-16 sm:py-20 lg:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <SectionHeading eyebrow={sections.overview} title={project.name[locale]} />
          <div>
            <p className="body-copy max-w-2xl text-ink/75">{project.description[locale]}</p>
            <dl className="mt-8 grid grid-cols-2 gap-px border border-ink/15 bg-ink/15 sm:grid-cols-4">
              {facts.map(([label, value]) => (
                <div key={label} className="bg-beige p-4">
                  <dt className="text-[0.68rem] uppercase tracking-[0.06em] text-ink/75">{label}</dt>
                  <dd className="mt-2 text-[0.95rem] font-medium">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section id="gallery" className="scroll-mt-32 bg-grey py-16 sm:py-20 lg:py-24">
        <div className="wrap">
          <SectionHeading eyebrow={sections.gallery} title={project.name[locale]} />
          <div className="mt-8"><Gallery items={project.renderLabels} images={project.renderImages} locale={locale} dict={dict} note="" /></div>
        </div>
      </section>

      <section id="floor-plans" className="scroll-mt-32 bg-grey py-16 sm:py-20 lg:py-24">
        <div className="wrap">
          <SectionHeading eyebrow={sections.floorPlans} title={sections.floorPlans} />
          <div className="mt-8"><FloorPlanTabs project={project} locale={locale} dict={dict} /></div>
        </div>
      </section>

      <section id="site-map" className="section-dark bg-ink py-16 text-beige sm:py-20 lg:py-24">
        <div className="wrap">
          <SectionHeading eyebrow={dict.projects.siteMapEyebrow} title={dict.projects.siteMapTitle} body={dict.projects.siteMapBody} tone="dark" />
          <div className="mt-8 lg:max-w-6xl">
            <SiteImage
              src={project.mapImage}
              alt={`${project.name[locale]} — ${sections.siteMap}`}
              className="aspect-[1414/1000] w-full border border-beige/15"
              sizes="(min-width: 1024px) 90vw, 100vw"
            />
          </div>
        </div>
      </section>

      <section id="commercial" className="scroll-mt-32 bg-grey py-16 sm:py-20 lg:py-24">
        <div className="wrap">
          <SectionHeading eyebrow={dict.common.labels.commercial} title={sections.commercial} body={dict.projects.commercialIntro} />
          <div className="mt-8"><UnitTable units={project.commercialUnits} locale={locale} dict={dict} projectSlug={project.slug} /></div>
        </div>
      </section>

      <section id="medical" className="scroll-mt-32 bg-grey py-16 sm:py-20 lg:py-24">
        <div className="wrap">
          <SectionHeading eyebrow={dict.common.labels.medical} title={sections.medical} body={dict.projects.medicalIntro} />
          <div className="mt-8"><UnitTable units={project.medicalUnits} locale={locale} dict={dict} projectSlug={project.slug} /></div>
          <p className="mt-4 text-[0.75rem] text-ink/75">{dict.projects.unitsNote}</p>
        </div>
      </section>

      <section id="video" className="scroll-mt-32 bg-grey py-16 sm:py-20 lg:py-24">
        <div className="wrap">
          <SectionHeading eyebrow={sections.video} title={project.videoLabel[locale]} body={dict.projects.videoNote} />
          <div className="relative mt-8">
            <SiteImage src={project.hero} alt={project.videoLabel[locale]} className="aspect-video w-full" sizes="(min-width: 1024px) 80vw, 100vw" />
            <div aria-hidden className="absolute inset-0 bg-ink/45" />
            <span aria-hidden className="absolute inset-0 m-auto flex h-16 w-16 items-center justify-center rounded-full border border-beige/40 bg-ink/40 text-beige">
              <Icon name="play" className="h-6 w-6" />
            </span>
          </div>
        </div>
      </section>

      <section id="amenities" className="scroll-mt-32 bg-grey py-16 sm:py-20 lg:py-24">
        <div className="wrap">
          <SectionHeading eyebrow={sections.amenities} title={sections.amenities} body={dict.projects.amenitiesIntro} />
          <div className="mt-8"><AmenityGrid items={project.amenities} locale={locale} /></div>
        </div>
      </section>

      <section id="location" className="scroll-mt-32 bg-grey py-16 sm:py-20 lg:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <SectionHeading eyebrow={sections.location} title={project.location[locale]} body={dict.projects.locationIntro} />
            <a
              href={project.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative mt-8 flex aspect-[16/10] w-full items-center justify-center overflow-hidden border border-ink/15 bg-grey/70"
              style={{
                backgroundImage:
                  "linear-gradient(90deg, rgba(39,39,38,.08) 1px, transparent 1px), linear-gradient(rgba(39,39,38,.08) 1px, transparent 1px), linear-gradient(115deg, transparent 46%, rgba(184,150,46,.4) 46%, rgba(184,150,46,.4) 48%, transparent 48%)",
                backgroundSize: "34px 34px, 34px 34px, 100% 100%",
              }}
            >
              <span className="inline-flex items-center gap-2 border border-ink/20 bg-beige/95 px-4 py-2.5 text-[0.72rem] font-medium text-ink transition-colors group-hover:bg-ink group-hover:text-beige">
                <Icon name="pin" className="h-4 w-4" />
                {dict.common.openMap}
                <span aria-hidden className="rtl-flip-inline">↗</span>
              </span>
            </a>
          </div>
          <div>
            <h3 className="display-4 text-burgundy">{dict.projects.advantagesTitle}</h3>
            <ul className="mt-5 divide-y divide-ink/15 border-y border-ink/15">
              {project.advantages.map((a) => (
                <li key={a[locale]} className="flex items-start gap-3 py-4 text-[0.92rem] text-ink/80"><Icon name="pin" className="mt-0.5 h-4.5 w-4.5 shrink-0 text-olive" />{a[locale]}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="enquire" className="scroll-mt-32 bg-grey py-16 sm:py-20 lg:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <SectionHeading eyebrow={sections.enquire} title={dict.projects.enquiryTitle} body={dict.projects.enquiryBody} />
            <div className="mt-7 flex flex-wrap items-center gap-5 text-[0.85rem] text-ink/70">
              <TrackedLink href={config.phoneHref} event="call_click" project={project.slug} locale={locale} className="inline-flex items-center gap-2 hover:text-ink"><Icon name="phone" className="h-4 w-4 text-olive" />{ltrIsolate(config.phone)}</TrackedLink>
              <TrackedLink href={config.whatsappHref} event="whatsapp_click" project={project.slug} locale={locale} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-ink"><Icon name="whatsapp" className="h-4 w-4 text-olive" />{dict.common.whatsapp}</TrackedLink>
            </div>
            <div className="mt-7 flex flex-wrap gap-3">
              <CTAButton href={`${base}/projects`} variant="outline">{dict.nav.projects}</CTAButton>
              <CTAButton href={`${base}/register`} variant="outline">{dict.common.register}</CTAButton>
            </div>
          </div>
          <Reveal>
            <div className="border border-ink/15 bg-white/30 p-5 sm:p-8">
              <LeadForm type="enquiry" project={project.slug} locale={locale} dict={dict} />
            </div>
          </Reveal>
        </div>
      </section>

      <div className="section-dark fixed inset-x-0 bottom-0 z-40 border-t border-beige/15 bg-ink/95 p-3 sm:hidden">
        <div className="flex gap-2">
          <TrackedLink href={config.phoneHref} event="call_click" project={project.slug} locale={locale} className="flex min-h-11 flex-1 items-center justify-center border border-beige/25 px-3 text-[0.72rem] font-medium text-beige">{dict.common.call}</TrackedLink>
          <a href="#enquire" className="flex min-h-11 flex-[1.6] items-center justify-center bg-gold px-3 text-[0.72rem] font-medium text-ink">{dict.projects.subnavEnquire}</a>
        </div>
      </div>
    </div>
  );
}
