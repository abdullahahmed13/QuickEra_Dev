import Link from "next/link";
import AmenityGrid from "./AmenityGrid";
import FloorPlanTabs from "./FloorPlanTabs";
import Gallery from "./Gallery";
import GoogleMap from "./GoogleMap";
import Icon from "./Icon";
import LeadForm from "./LeadForm";
import MapViewer from "./MapViewer";
import ProjectPricing from "./ProjectPricing";
import TrackedLink from "./TrackedLink";
import UnitTable from "./UnitTable";
import { ltrIsolate } from "@/lib/bidi";
import { config } from "@/lib/config";
import type { Dictionary } from "@/lib/dictionary";
import type { Locale } from "@/lib/locale";
import { unitTypes, type Project } from "@/lib/projects";
import styles from "./ProjectSpreads.module.css";

function SectionHead({
  eyebrow,
  title,
  body,
}: {
  eyebrow: string;
  title: string;
  body?: string;
}) {
  return (
    <div className={styles.sectionHead}>
      <div className={styles.headMain}>
        <p className={styles.eyebrow}><span>{eyebrow}</span></p>
        <h2 className={styles.sTitle}>{title}</h2>
      </div>
      <div className={styles.headAside}>
        <span aria-hidden className={styles.goldRule} />
        {body ? <p className={`${styles.bodyText} ${styles.overviewDescription}`}>{body}</p> : null}
      </div>
    </div>
  );
}

export default function ProjectDetailSpreads({
  locale,
  dict,
  project,
  projectIndex,
}: {
  locale: Locale;
  dict: Dictionary;
  project: Project;
  projectIndex: number;
}) {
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
  const heroImage = project.renderImages[0] ?? project.hero;
  const heroImageLabel = project.renderLabels[0]?.[locale] ?? project.heroLabel[locale];
  const index = String(projectIndex + 1).padStart(2, "0");

  return (
    <div className={`${styles.page} ${styles.detailPage}`}>
      <nav aria-label={sections.overview} className={styles.subnav}>
        <div className={styles.subnavInner}>
          <ul className={styles.subnavList}>
            {nav.map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`} className={styles.subnavLink}>{label}</a>
              </li>
            ))}
          </ul>
          <a href="#enquire" className={styles.subnavCta}>
            {dict.projects.subnavEnquire}
            <span aria-hidden className="rtl-flip-inline">→</span>
          </a>
        </div>
      </nav>

      {/* Hero spread */}
      <section className={`${styles.section} ${styles.dark}`} lang="ar" dir="rtl">
        <div className={`${styles.spread} ${styles.ratioSpread} ${styles.heroSpread}`}>
          <div className={styles.heroText}>
            <p className={styles.eyebrow}>
              <Link href={`${base}/projects`} className={styles.crumbLink}>{dict.nav.projects}</Link>
              <span aria-hidden className={styles.crumbSep}>·</span>
              <span dir="ltr">{index}</span>
            </p>
            <h1 className={`${styles.title} ${styles.heroTitle}`}>{project.name[locale]}</h1>
            <p className={styles.latinName} lang="en" dir="ltr">{project.name.en}</p>
            <p className={`${styles.bodyText} ${styles.heroTagline}`}>{project.tagline[locale]}</p>
            <p className={styles.metaLine}>
              <span>{project.location[locale]}</span>
              <span aria-hidden className={styles.metaDot}>•</span>
              <span>{unitTypes[locale]}</span>
            </p>
            <div className={styles.actions}>
              <a href="#enquire" className={`${styles.btn} ${styles.btnPrimary}`}>
                {dict.projects.subnavEnquire}
                <span aria-hidden className="rtl-flip-inline">→</span>
              </a>
              <a href="#overview" className={`${styles.btn} ${styles.btnGhost}`}>
                {sections.overview}
              </a>
            </div>
          </div>
          <figure className={styles.heroPhoto}>
            <img
              src={heroImage}
              alt={`${project.name[locale]} — ${heroImageLabel}`}
              width={1600}
              height={900}
              className={styles.photoImg}
              loading="eager"
            />
          </figure>
        </div>
      </section>

      {/* Video spread */}
      <section id="video" className={`${styles.section} ${styles.light} ${styles.scrollAnchor}`} lang="ar" dir="rtl">
        <div className={`${styles.spread} ${styles.spreadInner}`}>
          <SectionHead eyebrow={sections.video} title={project.videoLabel[locale]} body={dict.projects.videoNote} />
          <div className={styles.videoWrap}>
            <figure className={styles.videoFigure}>
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${project.videoId}?rel=0`}
                title={`${project.name[locale]} — ${project.videoLabel[locale]}`}
                className={styles.videoFrame}
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </figure>
          </div>
        </div>
      </section>

      {/* Overview spread */}
      <section id="overview" className={`${styles.section} ${styles.dark} ${styles.scrollAnchor}`} lang="ar" dir="rtl">
        <div className={`${styles.spread} ${styles.spreadInner}`}>
          <div className={styles.overviewGrid}>
            <div className={styles.overviewMain}>
              <p className={styles.eyebrow}><span>{sections.overview}</span></p>
              <h2 className={`${styles.title} ${styles.overviewTitle}`}>{project.name[locale]}</h2>
              <p className={styles.latinName} lang="en" dir="ltr">{project.name.en}</p>
              <p className={styles.overviewMeta}>
                <span>{project.location[locale]}</span>
                <span aria-hidden className={styles.metaDot}>•</span>
                <span>{unitTypes[locale]}</span>
              </p>
            </div>
            <div className={styles.overviewAside}>
              <span aria-hidden className={styles.goldRule} />
              <div className={`${styles.bodyText} ${styles.overviewDescription}`}>
                <p>{project.description[locale]}</p>
              </div>
            </div>
          </div>
          <dl className={styles.facts}>
            {facts.map(([label, value]) => (
              <div key={label} className={styles.fact}>
                <dt className={styles.factLabel}>{label}</dt>
                <dd className={styles.factValue}>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Gallery spread */}
      <section id="gallery" className={`${styles.section} ${styles.light} ${styles.scrollAnchor}`} lang="ar" dir="rtl">
        <div className={`${styles.spread} ${styles.spreadInner}`}>
          <SectionHead eyebrow={sections.gallery} title={project.name[locale]} body={dict.projects.galleryNote} />
          <div className={styles.componentWrap}>
            <Gallery
              items={project.renderLabels}
              images={project.renderImages}
              thumbs={project.renderImages.map((src) => src.replace(".webp", "-thumb.webp"))}
              locale={locale}
              dict={dict}
              note=""
              variant="spreadLight"
            />
          </div>
        </div>
      </section>

      {/* Floor plans spread */}
      <section id="floor-plans" className={`${styles.section} ${styles.light} ${styles.scrollAnchor}`} lang="ar" dir="rtl">
        <div className={`${styles.spread} ${styles.spreadInner}`}>
          <SectionHead eyebrow={project.name[locale]} title={sections.floorPlans} body={dict.projects.floorPlanNote} />
          <div className={styles.plansWrap}>
            <FloorPlanTabs project={project} locale={locale} dict={dict} variant="spreadLight" />
          </div>
        </div>
      </section>

      {/* Site map spread */}
      <section id="site-map" className={`${styles.section} ${styles.deep} ${styles.scrollAnchor}`} lang="ar" dir="rtl">
        <div className={`${styles.spread} ${styles.spreadInner}`}>
          <SectionHead eyebrow={dict.projects.siteMapEyebrow} title={dict.projects.siteMapTitle} body={dict.projects.siteMapBody} />
          <div className={styles.mapWrap}>
            <MapViewer
              src={project.mapImage}
              alt={`${project.name[locale]} — ${sections.siteMap}`}
              label={dict.common.viewMap}
              closeLabel={dict.common.closeGallery}
            />
          </div>
        </div>
      </section>

      {/* Commercial units spread */}
      <section id="commercial" className={`${styles.section} ${styles.light} ${styles.scrollAnchor}`} lang="ar" dir="rtl">
        <div className={`${styles.spread} ${styles.spreadInner}`}>
          <SectionHead eyebrow={dict.common.labels.commercial} title={sections.commercial} body={dict.projects.commercialIntro} />
          <div className={styles.componentWrap}>
            <UnitTable
              units={project.commercialUnits}
              locale={locale}
              dict={dict}
              projectSlug={project.slug}
              variant="spreadLight"
            />
          </div>
        </div>
      </section>

      {/* Medical units spread */}
      <section id="medical" className={`${styles.section} ${styles.dark} ${styles.scrollAnchor}`} lang="ar" dir="rtl">
        <div className={`${styles.spread} ${styles.spreadInner}`}>
          <SectionHead eyebrow={dict.common.labels.medical} title={sections.medical} body={dict.projects.medicalIntro} />
          <div className={styles.componentWrap}>
            <UnitTable
              units={project.medicalUnits}
              locale={locale}
              dict={dict}
              projectSlug={project.slug}
              variant="spreadDark"
            />
          </div>
          <p className={styles.unitsNote}>{dict.projects.unitsNote}</p>
        </div>
      </section>

      {/* Pricing spread */}
      <section id="pricing" className={`${styles.section} ${styles.light} ${styles.scrollAnchor}`} lang="ar" dir="rtl">
        <div className={`${styles.spread} ${styles.spreadInner}`}>
          <SectionHead eyebrow={dict.projects.pricingEyebrow} title={dict.projects.pricingTitle} body={dict.projects.pricingBody} />
          <ProjectPricing pricing={project.pricing} locale={locale} dict={dict} variant="spread" />
        </div>
      </section>

      {/* Amenities spread */}
      <section id="amenities" className={`${styles.section} ${styles.light} ${styles.scrollAnchor}`} lang="ar" dir="rtl">
        <div className={`${styles.spread} ${styles.spreadInner}`}>
          <SectionHead eyebrow={project.name[locale]} title={sections.amenities} body={dict.projects.amenitiesIntro} />
          <div className={styles.componentWrap}>
            <AmenityGrid items={project.amenities} locale={locale} variant="spread" />
          </div>
        </div>
      </section>

      {/* Location spread */}
      <section id="location" className={`${styles.section} ${styles.dark} ${styles.scrollAnchor}`} lang="ar" dir="rtl">
        <div className={`${styles.spread} ${styles.spreadInner}`}>
          <SectionHead eyebrow={sections.location} title={project.location[locale]} body={dict.projects.locationIntro} />
          <div className={styles.locationGrid}>
            <div className={styles.mapColumn}>
              <div className={styles.mapFrame}>
                <GoogleMap
                  lat={project.lat}
                  lng={project.lng}
                  zoom={15}
                  label={`${project.name[locale]} — ${sections.location}`}
                  loadingLabel={dict.common.loadingMap}
                  fallbackHref={project.mapUrl}
                  className="aspect-[16/10] w-full"
                />
              </div>
              <a href={project.mapUrl} target="_blank" rel="noopener noreferrer" className={styles.mapLink}>
                <Icon name="pin" />
                {dict.common.openMap}
                <span aria-hidden className="rtl-flip-inline">↗</span>
              </a>
            </div>
            <div className={styles.advantagesColumn}>
              <h3 className={styles.advantagesTitle}>{dict.projects.advantagesTitle}</h3>
              <ul className={styles.advantageList}>
                {project.advantages.map((advantage) => (
                  <li key={advantage[locale]} className={styles.advantageItem}>
                    <Icon name="pin" />
                    <span>{advantage[locale]}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Enquiry spread */}
      <section id="enquire" className={`${styles.section} ${styles.light} ${styles.scrollAnchor}`} lang="ar" dir="rtl">
        <div className={`${styles.spread} ${styles.spreadInner}`}>
          <div className={styles.enquiryGrid}>
            <div className={styles.enquiryMain}>
              <p className={styles.eyebrow}><span>{sections.enquire}</span></p>
              <h2 className={styles.sTitle}>{dict.projects.enquiryTitle}</h2>
              <p className={`${styles.bodyText} ${styles.enquiryBody}`}>{dict.projects.enquiryBody}</p>
              <div className={styles.contactRow}>
                <TrackedLink
                  href={config.phoneHref}
                  event="call_click"
                  project={project.slug}
                  locale={locale}
                  className={styles.contactLink}
                >
                  <Icon name="phone" />
                  {ltrIsolate(config.phone)}
                </TrackedLink>
                <TrackedLink
                  href={config.whatsappHref}
                  event="whatsapp_click"
                  project={project.slug}
                  locale={locale}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.contactLink}
                >
                  <Icon name="whatsapp" />
                  {dict.common.whatsapp}
                </TrackedLink>
              </div>
              <div className={styles.actions}>
                <Link href={`${base}/register`} className={`${styles.btn} ${styles.btnPrimary}`}>
                  {dict.common.register}
                  <span aria-hidden className="rtl-flip-inline">→</span>
                </Link>
                <Link href={`${base}/projects`} className={`${styles.btn} ${styles.btnGhost}`}>
                  {dict.nav.projects}
                </Link>
              </div>
            </div>
            <div className={styles.formPanel}>
              <LeadForm type="enquiry" project={project.slug} locale={locale} dict={dict} />
            </div>
          </div>
        </div>
      </section>

      {/* Mobile sticky actions */}
      <div className={styles.mobileBar}>
        <div className={styles.mobileBarInner}>
          <TrackedLink
            href={config.phoneHref}
            event="call_click"
            project={project.slug}
            locale={locale}
            className={styles.mobileCall}
          >
            {dict.common.call}
          </TrackedLink>
          <a href="#enquire" className={styles.mobileEnquire}>{dict.projects.subnavEnquire}</a>
        </div>
      </div>
    </div>
  );
}
