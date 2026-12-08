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
  return (
    <section className={`${styles.section} ${styles.dark}`} lang="ar" dir="rtl">
      <div className={styles.spread}>
        <Header dark />
        <span aria-hidden className={styles.gutter} />

        <div className={styles.goldLogoWrap}>
          <img
            src="/images/brand/kuwait-era-gold.svg"
            alt="KUWAIT ERA"
            width={137}
            height={140}
            className={styles.goldLogo}
            loading="eager"
          />
        </div>

        <p className={styles.caption}>
          {kuwaitEraSpread.captionBefore}{" "}
          <span className={styles.captionZarid}>{kuwaitEraSpread.captionLatin}</span>
        </p>

        <h2 className={styles.rightEyebrow}>{kuwaitEraSpread.rightEyebrow}</h2>
        <div className={styles.rightBody}>
          {kuwaitEraSpread.rightParagraphs.map((paragraph) => (
            <p key={paragraph}>{withLatin(paragraph)}</p>
          ))}
        </div>

        <h2 className={styles.leftEyebrow}>{kuwaitEraSpread.leftEyebrow}</h2>
        <div className={styles.leftBody}>
          <p>{withLatin(kuwaitEraSpread.intro)}</p>
          <ul className={styles.bullets}>
            {kuwaitEraSpread.bullets.map((item) => (
              <li key={item}>
                <span aria-hidden className={styles.bullet}>•</span>
                {withLatin(item)}
              </li>
            ))}
          </ul>
          <p className={styles.closing}>{withLatin(kuwaitEraSpread.closing)}</p>
        </div>

        <figure className={styles.wave}>
          <img
            src="/images/experience/wave.jpg"
            alt="تشكيلات صخرية رملية متموجة"
            width={2136}
            height={273}
            className={styles.waveImg}
            loading="eager"
          />
        </figure>
      </div>
    </section>
  );
}

function ClientsSection() {
  return (
    <section className={`${styles.section} ${styles.light}`} lang="ar" dir="rtl">
      <div className={styles.spread}>
        <Header dark={false} />
        <span aria-hidden className={styles.gutter} />

        <h1 className={styles.clientsTitle}>العملاء</h1>

        <div className={styles.clientGrid}>
          {clientLogos.map((client) => (
            <img
              key={client.name}
              src={client.src}
              alt={client.name}
              width={client.width}
              height={client.height}
              className={styles.clientLogo}
              loading="eager"
              style={{
                objectFit: (client as { fit?: "cover" | "contain" }).fit ?? "contain",
                ["--left" as string]: `${client.box[0]}cqw`,
                ["--top" as string]: `${client.box[1]}cqw`,
                ["--w" as string]: `${client.box[2]}cqw`,
                ["--h" as string]: `${client.box[3]}cqw`,
                ["--mw" as string]: client.mobileWidth,
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectsSection() {
  const ordered = projectOrder
    .map((id) => projectCards.find((card) => card.id === id))
    .filter((card) => Boolean(card));

  return (
    <section className={`${styles.section} ${styles.light}`} lang="ar" dir="rtl">
      <div className={`${styles.spread} ${styles.projectsSpread}`}>
        <Header dark={false} />
        <span aria-hidden className={styles.gutter} />

        <h1 className={styles.projectsTitle}>المشروعات</h1>

        <div className={styles.projectGrid}>
          {ordered.map((card) => (
            <article key={card!.id} className={styles.projectCard} style={{ left: `${card!.left}cqw`, top: `${card!.top}cqw` }}>
              <img
                src={card!.src}
                alt={card!.title}
                width={card!.width}
                height={card!.height}
                className={styles.cardImage}
                loading="lazy"
              />
              <h3 className={`${styles.cardTitle} ${card!.id === "knpc" ? styles.cardTitleCompact : ""}`}>
                {withLatin(card!.title)}
                {card!.titleSmall && <> <span className={styles.cardSmall}>{card!.titleSmall}</span></>}
              </h3>
              <p className={styles.cardDetails}>
                {card!.scope ? (
                  <>نطاق الأعمال: {withLatin(card!.scope, true)} | </>
                ) : (
                  <>المالك: {withLatin(card!.owner ?? "", true)} | </>
                )}
                المنطقة: {card!.area} | الحالة: {card!.status}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}



function HopesSection() {
  return (
    <section className={`${styles.section} ${styles.light}`} lang="ar" dir="rtl">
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
    <section className={`${styles.section} ${styles.dark}`} lang="ar" dir="rtl">
      <div className={styles.spread}>
        <Header dark />
        <span aria-hidden className={styles.gutter} />

        <img
          src="/images/group/center-claimer-light.png"
          alt="CENTER CLAIMER"
          width={137}
          height={95}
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
          <p>{withLatin(centerClaimerSpread.intro)}</p>
          <ul className={styles.centerBullets}>
            {centerClaimerSpread.bullets.map((item) => (
              <li key={item}>
                <span aria-hidden className={styles.centerBullet}>•</span>
                {withLatin(item)}
              </li>
            ))}
          </ul>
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

        <div className={styles.centerClientGrid}>
          {centerClients.map((client, index) => (
            <img
              key={client.name}
              src={client.src}
              alt={client.name}
              width={client.width}
              height={client.height}
              className={`${styles.centerClientLogo} ${index === centerClients.length - 1 ? styles.centerClientLast : ""}`}
              loading="lazy"
              style={{
                ["--left" as string]: `${client.box[0]}cqw`,
                ["--top" as string]: `${client.box[1]}cqw`,
                ["--w" as string]: `${client.box[2]}cqw`,
                ["--h" as string]: `${client.box[3]}cqw`,
                ["--mw" as string]: client.mobileWidth,
              }}
            />
          ))}
        </div>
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
