import { groupCompanies } from "@/lib/roots";
import type { Locale } from "@/lib/locale";
import styles from "./GroupCompaniesSection.module.css";

export default function GroupCompaniesSection({ locale }: { locale: Locale }) {
  return (
    <section className={styles.section} lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
      <div className={styles.spread}>
        <span aria-hidden className={styles.divider} />
        <p className={styles.count} dir="ltr">3 companies</p>

        <div className={styles.cards}>
          {groupCompanies.map((company) => (
            <a
              key={company.id}
              href={company.href}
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
              <span className={styles.copy}>
                <span className={styles.name}>{company.name}</span>
                <span className={styles.industry}>{company.industry}</span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
