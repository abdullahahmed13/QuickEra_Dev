import type { Locale } from "@/lib/locale";
import styles from "./LogoGridSection.module.css";

export default function LogoGridSection({ locale }: { locale: Locale }) {
  return (
    <section className={styles.section} lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
      <div className={styles.spread}>
        <header className={styles.header}>
          <img
            src="/images/brand/quick-era-logo-ink.png"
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
            className={styles.star}
            loading="eager"
          />
        </header>

        <span aria-hidden className={styles.gutter} />

        <div className={styles.grid}>
          <div className={styles.goldWrap}>
            <img
              src="/images/brand/kuwait-era-gold.svg"
              alt="KUWAIT ERA"
              width={137}
              height={140}
              className={styles.goldLogo}
              loading="eager"
            />
          </div>

          <img
            src="/images/group/hopes-international.jpg"
            alt="HOPES INTERNATIONAL"
            width={1024}
            height={1024}
            className={styles.hopes}
            loading="eager"
          />

          <img
            src="/images/group/center-claimer.png"
            alt="CENTER CLAIMER"
            width={137}
            height={95}
            className={styles.claimer}
            loading="eager"
          />

          <div className={styles.quickGrid}>
            <img
              src="/images/brand/quick-era-logo-ink.png"
              alt="QUICK ERA DEVELOPMENTS"
              width={1406}
              height={385}
              className={styles.quickGridLogo}
              loading="eager"
            />
          </div>
        </div>

        <div className={styles.largeWrap}>
          <img
            src="/images/brand/kuwait-era-logo-nogroup.svg"
            alt="KUWAIT ERA GROUP"
            width={277}
            height={317}
            className={styles.largeLogo}
            loading="eager"
          />
        </div>
        <p className={styles.group}>GROUP</p>
      </div>
    </section>
  );
}
