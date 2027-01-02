import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AmenityGrid from "@/components/AmenityGrid";
import CTAButton from "@/components/CTAButton";
import FloorPlanTabs from "@/components/FloorPlanTabs";
import Gallery from "@/components/Gallery";
import Icon from "@/components/Icon";
import LeadForm from "@/components/LeadForm";
import MapViewer from "@/components/MapViewer";
import GoogleMap from "@/components/GoogleMap";
import PageHero from "@/components/PageHero";
import ProjectDetailSpreads from "@/components/ProjectDetailSpreads";
import ProjectPricing from "@/components/ProjectPricing";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import TrackedLink from "@/components/TrackedLink";
import { ltrIsolate } from "@/lib/bidi";
import UnitTable from "@/components/UnitTable";
import { config } from "@/lib/config";
import { localeParams, resolvePage } from "@/lib/page";
import { getProject, projects, unitTypes } from "@/lib/projects";
import { pageMetadata } from "@/lib/seo";
import { enabledLocales } from "@/lib/locale";

export function generateStaticParams() {
  return enabledLocales.flatMap((locale) => projects.map((project) => ({ locale, slug: project.slug })));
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
  if (locale === "ar") {
    const index = projects.findIndex((item) => item.slug === project.slug);
    return <ProjectDetailSpreads locale={locale} dict={dict} project={project} projectIndex={index < 0 ? 0 : index} />;
  }
  const base = `/${locale}`;
  const sections = dict.common.projectSections;
  const nav = [
    ["video", sections.video],
    ["overview", sections.overview],
    ["gallery", sections.gallery],
    ["floor-plans", sections.floorPlans],
    ["site-map", sections.siteMap],
    ["commercial", sections.commercial],
    ["medical", sections.medical],
    ["pricing", sections.pricing],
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

      <section id="video" className="scroll-mt-32 bg-grey py-16 sm:py-20 lg:py-24">
        <div className="wrap">
          <SectionHeading eyebrow={sections.video} title={project.videoLabel[locale]} body={dict.projects.videoNote} />
          <div className="relative mt-8 aspect-video w-full overflow-hidden border border-ink/15 bg-ink">
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${project.videoId}?rel=0`}
              title={`${project.name[locale]} — ${project.videoLabel[locale]}`}
              className="h-full w-full border-0"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        </div>
      </section>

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
          <div className="mt-8"><Gallery items={project.renderLabels} images={project.renderImages} thumbs={project.renderImages.map((src) => src.replace(".webp", "-thumb.webp"))} locale={locale} dict={dict} note="" /></div>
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
          <div className="mx-auto max-w-5xl">
            <SectionHeading align="center" eyebrow={dict.projects.siteMapEyebrow} title={dict.projects.siteMapTitle} body={dict.projects.siteMapBody} tone="dark" />
            <div className="mt-8">
              <MapViewer src={project.mapImage} alt={`${project.name[locale]} — ${sections.siteMap}`} label={dict.common.viewMap} closeLabel={dict.common.closeGallery} />
            </div>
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

      <section id="pricing" className="scroll-mt-32 bg-grey py-16 sm:py-20 lg:py-24">
        <div className="wrap">
          <SectionHeading eyebrow={dict.projects.pricingEyebrow} title={dict.projects.pricingTitle} body={dict.projects.pricingBody} />
          <ProjectPricing pricing={project.pricing} locale={locale} dict={dict} variant="default" />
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
            <div className="mt-8">
              <GoogleMap lat={project.lat} lng={project.lng} zoom={15} label={`${project.name[locale]} — ${sections.location}`} loadingLabel={dict.common.loadingMap} fallbackHref={project.mapUrl} darkModeLabel={dict.common.mapDarkMode} lightModeLabel={dict.common.mapLightMode} toggleLabel={dict.common.mapToggleLabel} className="aspect-[16/10] w-full" />
              <a href={project.mapUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-2 text-[0.75rem] font-medium text-ink/80 underline decoration-copper/70 underline-offset-4 hover:text-ink">
                <Icon name="pin" className="h-4 w-4" />
                {dict.common.openMap}
                <span aria-hidden className="rtl-flip-inline">↗</span>
              </a>
            </div>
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
