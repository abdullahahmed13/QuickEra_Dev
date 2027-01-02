import Link from "next/link";
import { groupCompanies } from "@/lib/roots";
import type { Locale } from "@/lib/locale";
import styles from "./GroupCompaniesSection.module.css";

export default function GroupCompaniesSection({ locale }: { locale: Locale }) {
  return (
    <section className={styles.section} lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
      <div className={styles.spread}>
        <div className={styles.cards}>
          {groupCompanies.map((company) => (
            <div key={company.id} className={styles.item}>
              <Link
                href={`/${locale}${company.href}`}
                className={styles.card}
                data-company={company.id}
                lang="en"
                dir="ltr"
                aria-label={`${company.name} — ${company.industry}`}
              >
                <span className={styles.logoBox}>
                  <img
                    src={company.logo}
                    alt={company.logoAlt}
                    width={company.width}
                    height={company.height}
                    className={styles.logo}
                    loading="eager"
                  />
                </span>
              </Link>
              <div className={styles.caption} lang="ar" dir="rtl">
                <div className={styles.captionHead}>
                  <h3 className={styles.captionTitle}>{company.captionHeading}</h3>
                  <span aria-hidden className={styles.captionRule} />
                </div>
                <p className={styles.captionBody}>{company.captionBody}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
