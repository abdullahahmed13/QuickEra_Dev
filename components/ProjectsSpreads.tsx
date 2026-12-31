import Link from "next/link";
import type { Dictionary } from "@/lib/dictionary";
import type { Locale } from "@/lib/locale";
import { projects, unitTypes } from "@/lib/projects";
import styles from "./ProjectSpreads.module.css";

const cardImageIndices = [12, 4];

export default function ProjectsSpreads({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const coverSlides = projects.map((project, idx) => {
    const imageIdx = cardImageIndices[idx] ?? 0;
    return {
      slug: project.slug,
      src: project.renderImages[imageIdx] ?? project.renderImages[0],
      alt: `${project.name[locale]} — ${(project.renderLabels[imageIdx] ?? project.renderLabels[0])[locale]}`,
    };
  });
  const coverCarousel = [...coverSlides, ...coverSlides];
  return (
    <div className={styles.page}>
      <section className={`${styles.section} ${styles.dark}`} lang="ar" dir="rtl">
        <div className={`${styles.spread} ${styles.ratioSpread}`}>
          <div className={styles.coverText}>
            <p className={styles.eyebrow}><span>{dict.projects.eyebrow}</span></p>
            <h1 className={`${styles.title} ${styles.coverTitle}`}>{dict.projects.title}</h1>
            <p className={`${styles.bodyText} ${styles.coverLead}`}>{dict.projects.lead}</p>
            <p className={styles.metaLine}><span>{unitTypes[locale]}</span></p>
            <ul className={styles.indexList}>
              {projects.map((project, idx) => (
                <li key={project.slug}>
                  <a href={`#${project.slug}`} className={styles.indexLink}>
                    <span className={styles.indexNum} dir="ltr">{String(idx + 1).padStart(2, "0")}</span>
                    <span className={styles.indexName}>{project.name[locale]}</span>
                    <span className={styles.indexLatin} lang="en" dir="ltr">{project.name.en}</span>
                    <span aria-hidden className="rtl-flip-inline">→</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <figure className={styles.coverPhoto}>
            <div className={styles.coverSliderTrack}>
              {coverCarousel.map((slide, idx) => (
                <div key={`${slide.slug}-${idx}`} className={styles.coverSliderSlide} aria-hidden={idx >= coverSlides.length || undefined}>
                  <img
                    src={slide.src}
                    alt={idx < coverSlides.length ? slide.alt : ""}
                    width={1600}
                    height={900}
                    className={styles.photoImg}
                    loading="eager"
                  />
                </div>
              ))}
            </div>
          </figure>
        </div>
      </section>

      {projects.map((project, idx) => {
        const dark = idx % 2 === 1;
        const alt = idx % 2 === 1;
        const imageIdx = cardImageIndices[idx] ?? 0;
        const image = project.renderImages[imageIdx] ?? project.renderImages[0];
        const imageLabel = project.renderLabels[imageIdx] ?? project.renderLabels[0];
        return (
          <section
            key={project.slug}
            id={project.slug}
            className={`${styles.section} ${dark ? styles.dark : styles.light} ${styles.scrollAnchor}`}
            lang="ar"
            dir="rtl"
          >
            <article className={`${styles.spread} ${styles.ratioSpread} ${styles.cardSpread} ${alt ? styles.cardAlt : ""}`}>
              <div className={styles.cardText}>
                <p className={styles.eyebrow}>
                  <span>{dict.projects.eyebrow}</span>
                  <span className={styles.eyebrowIndex} dir="ltr">{String(idx + 1).padStart(2, "0")}</span>
                </p>
                <h2 className={`${styles.title} ${styles.cardTitle}`}>{project.name[locale]}</h2>
                <p className={styles.latinName} lang="en" dir="ltr">{project.name.en}</p>
                <p className={`${styles.bodyText} ${styles.cardTagline}`}>{project.tagline[locale]}</p>
                <p className={styles.metaLine}>
                  <span>{project.location[locale]}</span>
                  <span aria-hidden className={styles.metaDot}>•</span>
                  <span>{unitTypes[locale]}</span>
                </p>
              </div>
              <figure className={styles.cardPhoto}>
                <img
                  src={image}
                  alt={`${project.name[locale]} — ${imageLabel[locale]}`}
                  width={1600}
                  height={900}
                  className={styles.photoImg}
                  loading="lazy"
                />
              </figure>
              <div className={styles.cardActions}>
                <Link
                  href={`/${locale}/projects/${project.slug}`}
                  className={`${styles.btn} ${styles.btnPrimary}`}
                  aria-label={`${dict.common.viewProject} — ${project.name[locale]}`}
                >
                  {dict.common.viewProject}
                  <span aria-hidden className="rtl-flip-inline">→</span>
                </Link>
              </div>
            </article>
          </section>
        );
      })}
    </div>
  );
}
