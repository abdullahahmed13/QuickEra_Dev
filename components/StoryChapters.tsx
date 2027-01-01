import Link from "next/link";
import { projects } from "@/lib/projects";
import type { Locale } from "@/lib/locale";
import { storyChapters } from "@/lib/storyChapters";
import styles from "./StoryChapters.module.css";

const LATIN_NAMES = /\b(QUICK ERA DEVELOPMENTS|KUWAIT ERA GROUP|GOLDEN ERA|TWIN ERA PLAZA|ERA PLAZA)\b/g;
const LATIN_SET = new Set(["QUICK ERA DEVELOPMENTS", "KUWAIT ERA GROUP", "GOLDEN ERA", "TWIN ERA PLAZA", "ERA PLAZA"]);
const projectImageIndices = [12, 4];

function withLatin(text: string) {
  return text.split(LATIN_NAMES).map((part, index) =>
    LATIN_SET.has(part) ? (
      <span key={index} className={styles.latin}>{part}</span>
    ) : (
      part
    ),
  );
}

export default function StoryChapters({ locale }: { locale: Locale }) {
  const content = storyChapters[locale];
  const dir = locale === "ar" ? "rtl" : "ltr";
  const language = locale;

  return (
    <>
      {/* 03 — Our vision for development */}
      <section className={`${styles.section} ${styles.dark}`} lang={language} dir={dir}>
        <div className={styles.spread}>
          <div className={styles.visionGrid}>
            <div className={styles.headingCol}>
              <h2 className={styles.title}>{content.vision.title}</h2>
              <span aria-hidden className={styles.titleRule} />
            </div>
            <div className={styles.body}>
              {content.vision.paragraphs.map((paragraph) => (
                <p key={paragraph}>{withLatin(paragraph)}</p>
              ))}
            </div>
          </div>
          <span aria-hidden className={styles.divider} />
          <p className={styles.dividerCaption}>{content.vision.caption}</p>
        </div>
      </section>

      {/* 04 — Our first projects */}
      <section className={`${styles.section} ${styles.light}`} lang={language} dir={dir}>
        <div className={styles.spread}>
          <div className={styles.projectsIntro}>
            <div className={styles.headingCol}>
              <h2 className={styles.title}>{content.projects.title}</h2>
              <span aria-hidden className={styles.titleRule} />
            </div>
            <div className={styles.body}>
              <p>{withLatin(content.projects.body)}</p>
            </div>
          </div>
          <span aria-hidden className={styles.divider} />

          <div className={styles.projectCards}>
            {projects.slice(0, 2).map((project, idx) => {
              const imageIndex = projectImageIndices[idx] ?? 0;
              const image = project.renderImages[imageIndex] ?? project.renderImages[0] ?? project.hero;
              const imageLabel = project.renderLabels[imageIndex]?.[locale] ?? project.heroLabel[locale];
              return (
                <Link
                  key={project.slug}
                  href={`/${locale}/projects/${project.slug}`}
                  className={styles.projectCard}
                  aria-label={`${content.projects.cardCta} — ${project.name[locale]}`}
                >
                  <figure className={styles.projectMedia}>
                    <img
                      src={image}
                      alt={`${project.name[locale]} — ${imageLabel}`}
                      width={1600}
                      height={900}
                      loading="lazy"
                    />
                  </figure>
                  <div className={styles.projectBody}>
                    <div className={styles.projectMeta}>
                      <span className={styles.projectName}>{project.name[locale]}</span>
                      <span className={styles.projectLatin} lang="en" dir="ltr">{project.name.en}</span>
                      <span className={styles.projectLocation}>{project.location[locale]}</span>
                    </div>
                    <span className={styles.projectArrow} aria-hidden>
                      <span className="rtl-flip-inline">→</span>
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 05 — Our vision for the future */}
      <section className={`${styles.section} ${styles.deep}`} lang={language} dir={dir}>
        <div className={styles.spread}>
          <div className={styles.futureGrid}>
            <div className={styles.headingCol}>
              <h2 className={styles.title}>{content.future.title}</h2>
              <span aria-hidden className={styles.titleRule} />
            </div>
            <div className={styles.body}>
              {content.future.paragraphs.map((paragraph) => (
                <p key={paragraph}>{withLatin(paragraph)}</p>
              ))}
            </div>
          </div>
          <div className={styles.closingWrap}>
            <p className={styles.closing}>{content.future.closing}</p>
          </div>
        </div>
      </section>
    </>
  );
}
