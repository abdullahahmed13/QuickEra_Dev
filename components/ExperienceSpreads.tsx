import {
  clientLogos,
  kuwaitEraSpread,
  projectCards,
} from "@/lib/experienceSpreads";
import {
  centerClaimerSpread,
  centerClients,
  hopesSpread,
} from "@/lib/experienceSpreads2";
import ProjectsCarousel from "./ProjectsCarousel";
import styles from "./ExperienceSpreads.module.css";

const LATIN_NAMES = /\b(KUWAIT ERA GROUP|QUICK ERA DEVELOPMENTS|KUWAIT ERA|K\.O\.C|KNPC|KOC|PIC|EQUATE|Baker Group|Best Crane)\b/g;
const LATIN_SET = new Set(["KUWAIT ERA GROUP", "QUICK ERA DEVELOPMENTS", "KUWAIT ERA", "K.O.C", "KNPC", "KOC", "PIC", "EQUATE", "Baker Group", "Best Crane"]);

const projectOrder = ["salah", "abu-huraira", "ahmadi", "chaker-1", "chaker-2", "knpc", "mariam", "mosque", "one-sharq", "baker", "faisal", "jamal"];

function withLatin(text: string, card = false) {
  return text.split(LATIN_NAMES).map((part, index) =>
    LATIN_SET.has(part) ? (
      <span key={index} className={card ? styles.latinCard : styles.latin}>{part}</span>
    ) : (
      part
    ),
  );
}

function Header({ dark }: { dark: boolean }) {
  return (
    <header className={styles.header}>
      <img
        src={dark ? "/images/brand/quick-era-logo-light.png" : "/images/brand/quick-era-logo-ink.png"}
        alt="Quick Era Developments"
        width={1406}
        height={385}
        className={styles.logo}
        loading="eager"
      />
      <span aria-hidden className={styles.headerRule} />
      <img
        src="/images/brand/star-roots.svg"
        alt=""
        aria-hidden
        width={148}
        height={148}
        className={`${styles.star} ${dark ? styles.starDark : styles.starLight}`}
        loading="eager"
      />
    </header>
  );
}

function KuwaitEraSection() {
  const rightParagraphs = kuwaitEraSpread.rightParagraphs.slice(0, 2);
  const leftParagraphs = kuwaitEraSpread.rightParagraphs.slice(2);

  return (
    <section id="kuwait-era" className={`${styles.section} ${styles.dark} ${styles.anchor}`} lang="ar" dir="rtl">
      <div className={styles.spread}>
        <Header dark />
        <span aria-hidden className={styles.gutter} />

        <h2 className={styles.rightEyebrow}>{kuwaitEraSpread.rightEyebrow}</h2>

        <div className={styles.kuwaitRightColumn}>
          <div className={styles.goldLogoWrap}>
            <img
              src="/images/group/kuwait-era-new-logo-light.webp"
              alt="KUWAIT ERA"
              width={720}
              height={520}
              className={styles.goldLogo}
              loading="eager"
            />
          </div>
          <div className={styles.rightBody}>
            {rightParagraphs.map((paragraph) => (
              <p key={paragraph}>{withLatin(paragraph)}</p>
            ))}
          </div>
        </div>

        <div className={styles.kuwaitLeftColumn}>
          <div className={styles.leftBody}>
            {leftParagraphs.map((paragraph) => (
              <p key={paragraph}>{withLatin(paragraph)}</p>
            ))}
          </div>
          <h3 className={styles.kuwaitBottomHeading}>{kuwaitEraSpread.bottomHeading}</h3>
          <p className={styles.kuwaitBottomLine}>{kuwaitEraSpread.bottomLine}</p>
        </div>

        <figure className={styles.kuwaitPhoto}>
          <img
            src="/images/experience/construction.jpg"
            alt="مبنى تحت الإنشاء"
            width={2000}
            height={1121}
            className={styles.kuwaitPhotoImg}
            loading="lazy"
          />
        </figure>

        <figure className={styles.kuwaitStripRight}>
          <img
            src="/images/experience/construction.jpg"
            alt=""
            aria-hidden
            width={2000}
            height={1121}
            className={styles.kuwaitStripImg}
            loading="lazy"
          />
        </figure>
        <figure className={styles.kuwaitStripLeft}>
          <img
            src="/images/experience/construction.jpg"
            alt=""
            aria-hidden
            width={2000}
            height={1121}
            className={styles.kuwaitStripImg}
            loading="lazy"
          />
        </figure>

      </div>
    </section>
  );
}

function LogoSlider({
  logos,
  reverse = false,
}: {
  logos: readonly { name: string; src: string }[];
  reverse?: boolean;
}) {
  return (
    <div className={`${styles.logoSlider} ${reverse ? styles.logoSliderReverse : ""}`} dir="ltr">
      <div className={styles.logoSliderTrack}>
        {[0, 1].map((group) => (
          <ul key={group} className={styles.logoSliderGroup} aria-hidden={group === 1 || undefined}>
            {logos.map((logo) => (
              <li key={`${logo.name}-${group}`} className={styles.logoSliderItem}>
                <img
                  src={logo.src}
                  alt={group === 0 ? logo.name : ""}
                  className={styles.logoSliderImg}
                  loading="lazy"
                  decoding="async"
                />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

function ClientsSection() {
  return (
    <section className={`${styles.section} ${styles.light}`} lang="ar" dir="rtl">
      <div className={styles.spread}>
        <Header dark={false} />
        <span aria-hidden className={styles.gutter} />

        <h1 className={styles.clientsTitle}>العملاء</h1>
        <LogoSlider logos={clientLogos} />
      </div>
    </section>
  );
}

function ProjectsSection() {
  const ordered = projectOrder
    .map((id) => projectCards.find((card) => card.id === id))
    .filter((card): card is (typeof projectCards)[number] => Boolean(card));

  return (
    <section className={`${styles.section} ${styles.light}`} lang="ar" dir="rtl">
      <div className={`${styles.spread} ${styles.projectsSpread}`}>
        <Header dark={false} />
        <span aria-hidden className={styles.gutter} />

        <h1 className={styles.projectsTitle}>المشروعات</h1>
        <ProjectsCarousel cards={ordered} />
      </div>
    </section>
  );
}



function HopesSection() {
  return (
    <section id="hopes" className={`${styles.section} ${styles.light} ${styles.anchor}`} lang="ar" dir="rtl">
      <div className={styles.spread}>
        <Header dark={false} />
        <span aria-hidden className={styles.gutter} />

        <h1 className={styles.hopesTitle}>{hopesSpread.title}</h1>
        <h2 className={styles.hopesSubhead}>{hopesSpread.subhead}</h2>
        <figure className={styles.hopesPhoto}>
          <img
            src="/images/experience/hopes-building.webp"
            alt="واجهة زجاجية خضراء لمبنى مع أشعة الشمس"
            width={1600}
            height={1066}
            className={styles.hopesPhotoImg}
            loading="lazy"
          />
        </figure>
        <div className={styles.hopesBody}>
          {hopesSpread.paragraphs.map((paragraph) => (
            <p key={paragraph}>{withLatin(paragraph)}</p>
          ))}
        </div>
        <div className={styles.tagline}>
          <h3 className={styles.tagHeading}>{hopesSpread.tagHeading}</h3>
          <span aria-hidden className={styles.tagRule} />
          <p className={styles.tagDescription}>{hopesSpread.tagDescription}</p>
        </div>
        <img
          src="/images/group/hopes-international.jpg"
          alt="HOPES INTERNATIONAL"
          width={1024}
          height={1024}
          className={styles.hopesBadge}
          loading="lazy"
        />
      </div>
    </section>
  );
}

function CenterClaimerSection() {
  return (
    <section id="center-claimer" className={`${styles.section} ${styles.dark} ${styles.anchor}`} lang="ar" dir="rtl">
      <div className={styles.spread}>
        <Header dark />
        <span aria-hidden className={styles.gutter} />

        <img
          src="/images/group/center-claimer-new-logo-light.webp"
          alt="CENTER CLAIMER"
          width={639}
          height={640}
          className={styles.centerLogo}
          loading="lazy"
        />
        <h1 className={styles.centerTitle}>{centerClaimerSpread.title}</h1>
        <h2 className={styles.centerSubhead}>{centerClaimerSpread.subhead}</h2>

        <figure className={styles.centerPhoto}>
          <img
            src="/images/experience/meeting.png"
            alt="اجتماع عمل مع مخططات ورسوم بيانية"
            width={352}
            height={414}
            className={styles.centerPhotoImg}
            loading="lazy"
          />
        </figure>

        <div className={styles.centerBody}>
          {centerClaimerSpread.paragraphs.map((paragraph) => (
            <p key={paragraph}>{withLatin(paragraph)}</p>
          ))}
        </div>

        <h2 className={styles.centerLeftEyebrow}>{centerClaimerSpread.leftEyebrow}</h2>

        <div className={styles.centerLeftBody}>
          <p className={styles.centerAfter}>{withLatin(centerClaimerSpread.leftOpening)}</p>
          <p className={styles.centerAfter}>{withLatin(centerClaimerSpread.afterIntro)}</p>
          <p className={styles.centerAfter}>{withLatin(centerClaimerSpread.afterSecond)}</p>
        </div>

        <div className={styles.stripRow}>
          <figure className={styles.stripRight}>
            <img
              src="/images/experience/strip-right.jpg"
              alt="مبنى تحت الإنشاء"
              width={141}
              height={612}
              className={styles.stripImg}
              loading="lazy"
            />
          </figure>
          <figure className={styles.stripLeft}>
            <img
              src="/images/experience/strip-left.jpg"
              alt="مبنى تحت الإنشاء"
              width={141}
              height={544}
              className={styles.stripImg}
              loading="lazy"
            />
          </figure>
        </div>

        <h3 className={styles.centerBottomHeading}>{centerClaimerSpread.bottomHeading}</h3>
        <p className={styles.centerBottomLine}>{centerClaimerSpread.bottomLine}</p>
      </div>
    </section>
  );
}

function CenterClientsSection() {
  return (
    <section className={`${styles.section} ${styles.light}`} lang="ar" dir="rtl">
      <div className={styles.spread}>
        <Header dark={false} />
        <span aria-hidden className={styles.gutter} />

        <LogoSlider logos={centerClients} reverse />
      </div>
    </section>
  );
}

export default function ExperienceSpreads() {
  return (
    <>
      <KuwaitEraSection />
      <ClientsSection />
      <ProjectsSection />
      <HopesSection />
      <CenterClaimerSection />
      <CenterClientsSection />
    </>
  );
}
