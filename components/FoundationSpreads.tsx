import { foundationSpreads } from "@/lib/foundationSpreads";
import shared from "./ExperienceSpreads.module.css";
import styles from "./FoundationSpreads.module.css";

const LATIN_NAMES = /\b(QUICK ERA DEVELOPMENTS|KUWAIT ERA GROUP|KUWAIT ERA|BEST CRANE)\b/g;
const LATIN_SET = new Set(["QUICK ERA DEVELOPMENTS", "KUWAIT ERA GROUP", "KUWAIT ERA", "BEST CRANE"]);

function withLatin(text: string) {
  return text.split(LATIN_NAMES).map((part, index) =>
    LATIN_SET.has(part) ? (
      <span key={index} className={styles.latin}>{part}</span>
    ) : (
      part
    ),
  );
}

function Header({ dark }: { dark: boolean }) {
  return (
    <header className={shared.header}>
      <img
        src={dark ? "/images/brand/quick-era-logo-light.png" : "/images/brand/quick-era-logo-ink.png"}
        alt="Quick Era Developments"
        width={1406}
        height={385}
        className={shared.logo}
        loading="eager"
      />
      <span aria-hidden className={`${shared.headerRule} ${styles.hideLine}`} />
      <img
        src="/images/brand/star-roots.svg"
        alt=""
        aria-hidden
        width={148}
        height={148}
        className={`${shared.star} ${dark ? shared.starDark : shared.starLight}`}
        loading="eager"
      />
    </header>
  );
}

function Philosophy() {
  const content = foundationSpreads.philosophy;
  return (
    <section className={`${shared.section} ${shared.light}`} lang="ar" dir="rtl">
      <div className={shared.spread}>
        <Header dark={false} />
        <span aria-hidden className={`${shared.gutter} ${styles.hideLine}`} />

        <figure className={styles.philosophyPhoto}>
          <img
            src="/images/foundation/philosophy.jpg"
            alt="مشهد رمادي لأشخاص يسيرون في فضاء معماري"
            width={696}
            height={638}
            className={styles.photoImg}
            loading="lazy"
          />
        </figure>

        <h1 className={styles.philosophyTitle}>
          {content.title[0]}
          <br />
          {content.title[1]}
        </h1>
        <h2 className={styles.philosophySubhead}>{content.subhead}</h2>
        <div className={styles.philosophyBody}>
          {content.paragraphs.map((paragraph) => (
            <p key={paragraph}>{withLatin(paragraph)}</p>
          ))}
        </div>
      </div>
    </section>
  );
}

function VisionMission() {
  return (
    <section className={`${shared.section} ${shared.dark}`} lang="ar" dir="rtl">
      <div className={shared.spread}>
        <Header dark />
        <span aria-hidden className={`${shared.gutter} ${styles.hideLine}`} />

        <h1 className={styles.visionTitle}>{foundationSpreads.vision.title}</h1>
        <h2 className={styles.visionSubhead}>{foundationSpreads.vision.subhead}</h2>
        <div className={styles.visionBody}>
          {foundationSpreads.vision.paragraphs.map((paragraph) => (
            <p key={paragraph}>{withLatin(paragraph)}</p>
          ))}
        </div>

        <h1 className={styles.missionTitle}>{foundationSpreads.mission.title}</h1>
        <h2 className={styles.missionSubhead}>{foundationSpreads.mission.subhead}</h2>
        <div className={styles.missionBody}>
          {foundationSpreads.mission.paragraphs.map((paragraph) => (
            <p key={paragraph}>{withLatin(paragraph)}</p>
          ))}
        </div>

        <figure className={styles.textureStrip}>
          <img
            src="/images/foundation/texture-strip.jpg"
            alt="ملمس خرساني رمادي"
            width={2150}
            height={273}
            className={styles.photoImg}
            loading="lazy"
          />
        </figure>
      </div>
    </section>
  );
}

function Values() {
  const content = foundationSpreads.values;
  return (
    <section className={`${shared.section} ${shared.light}`} lang="ar" dir="rtl">
      <div className={shared.spread}>
        <Header dark={false} />
        <span aria-hidden className={`${shared.gutter} ${styles.hideLine}`} />

        <h1 className={styles.valuesTitle}>{content.title}</h1>
        <h2 className={styles.valuesSubhead}>{content.subhead}</h2>
        <div className={styles.valuesBody}>
          {content.paragraphs.map((paragraph) => (
            <p key={paragraph}>{withLatin(paragraph)}</p>
          ))}
        </div>

        <div className={styles.valuesList}>
          {content.items.map((item) => (
            <div key={item.title} className={styles.valueRow}>
              <h3 className={styles.valueTitle}>{item.title}</h3>
              <span aria-hidden className={styles.valueRule} />
              <p className={styles.valueBody}>{withLatin(item.body)}</p>
            </div>
          ))}
        </div>

        <figure className={styles.valuesPhoto}>
          <img
            src="/images/foundation/stone.jpg"
            alt="جدار حجري داكن"
            width={1027}
            height={641}
            className={styles.photoImg}
            loading="lazy"
          />
        </figure>
      </div>
    </section>
  );
}

export default function FoundationSpreads() {
  return (
    <>
      <Philosophy />
      <VisionMission />
      <Values />
    </>
  );
}
