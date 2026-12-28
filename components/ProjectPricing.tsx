import type { Dictionary } from "@/lib/dictionary";
import { formatNumber } from "@/lib/format";
import type { Locale } from "@/lib/locale";
import { priceLocations, type ProjectPricing as Pricing } from "@/lib/projects";
import styles from "./ProjectSpreads.module.css";

export default function ProjectPricing({
  pricing,
  locale,
  dict,
  variant = "spread",
}: {
  pricing: Pricing;
  locale: Locale;
  dict: Dictionary;
  variant?: "spread" | "default";
}) {
  const t = dict.projects;

  if (variant === "spread") {
    return (
      <>
        <div className={styles.pricingGrid}>
          <div className={styles.pricingBlock}>
            <div className={styles.pricingBlockHead}>
              <h3 className={styles.pricingSubhead}>{t.pricePerMeter}</h3>
              <span className={styles.priceUnit}>{t.priceUnit}</span>
            </div>
            <table className={styles.priceTable}>
              <caption className="sr-only">{t.pricePerMeter}</caption>
              <thead>
                <tr>
                  <th scope="col" className={styles.priceFloorCol}>{t.floorLabel}</th>
                  {priceLocations.map((loc) => (
                    <th key={loc.key} scope="col">{loc.label[locale]}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {pricing.floors.map((row) => (
                  <tr key={row.floor.en}>
                    <th scope="row">{row.floor[locale]}</th>
                    {priceLocations.map((loc) => {
                      const price = row.prices[loc.key];
                      return price === undefined ? (
                        <td key={loc.key} className={styles.priceEmpty}>—</td>
                      ) : (
                        <td key={loc.key}>{formatNumber(price, locale)}</td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>

            <div className={styles.mobilePriceList}>
              {pricing.floors.map((row) => (
                <div key={row.floor.en} className={styles.mobilePriceCard}>
                  <h4 className={styles.mobilePriceFloor}>{row.floor[locale]}</h4>
                  <dl className={styles.mobilePriceRow}>
                    {priceLocations.map((loc) => {
                      const price = row.prices[loc.key];
                      if (price === undefined) return null;
                      return (
                        <div key={loc.key} className={styles.mobilePriceLoc}>
                          <dt className={styles.mobilePriceLocLabel}>{loc.label[locale]}</dt>
                          <dd className={styles.mobilePriceLocValue}>{formatNumber(price, locale)}</dd>
                        </div>
                      );
                    })}
                  </dl>
                </div>
              ))}
            </div>
          </div>

          <div className={styles.pricingBlock}>
            <div className={styles.pricingBlockHead}>
              <h3 className={styles.pricingSubhead}>{t.paymentPlansTitle}</h3>
            </div>
            <ul className={styles.paymentGrid}>
              {pricing.paymentPlans.map((plan) => (
                <li key={plan.years} className={styles.paymentCard}>
                  <p className={styles.paymentLabel}>{t.installmentYears}</p>
                  <p className={styles.paymentValue}>
                    {formatNumber(plan.years, locale)}
                    <span className={styles.paymentUnit}> {t.yearsUnit}</span>
                  </p>
                  <p className={`${styles.paymentLabel} ${styles.paymentLabelDown}`}>{t.downPayment}</p>
                  <p className={`${styles.paymentValue} ${styles.paymentValueDown}`}>
                    {formatNumber(plan.downPaymentPercent, locale)}%
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className={styles.pricingNote}>{t.pricingNote}</p>
      </>
    );
  }

  return (
    <div className="mt-8">
      <div className="grid gap-8 lg:grid-cols-[1.35fr_0.85fr]">
        <div>
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-ink/25 pb-3">
            <h3 className="text-[1.05rem] font-medium text-burgundy">{t.pricePerMeter}</h3>
            <span className="text-[0.8rem] text-ink/60">{t.priceUnit}</span>
          </div>
          <div className="no-bar mt-4 overflow-x-auto">
            <table className="w-full min-w-[34rem] border-collapse text-start">
              <caption className="sr-only">{t.pricePerMeter}</caption>
              <thead>
                <tr className="border-b border-ink/25 text-[0.78rem] uppercase tracking-[0.06em] text-burgundy/80">
                  <th scope="col" className="pb-3 pe-4 text-start font-medium">{t.floorLabel}</th>
                  {priceLocations.map((loc) => (
                    <th key={loc.key} scope="col" className="pb-3 pe-4 text-center font-medium">{loc.label[locale]}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {pricing.floors.map((row) => (
                  <tr key={row.floor.en} className="border-b border-ink/15 text-[0.92rem]">
                    <th scope="row" className="py-3 pe-4 text-start font-medium text-burgundy">{row.floor[locale]}</th>
                    {priceLocations.map((loc) => {
                      const price = row.prices[loc.key];
                      return (
                        <td key={loc.key} className={`py-3 pe-4 text-center ${price === undefined ? "text-ink/35" : "text-ink/75"}`}>
                          {price === undefined ? "—" : formatNumber(price, locale)}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div>
          <h3 className="border-b border-ink/25 pb-3 text-[1.05rem] font-medium text-burgundy">{t.paymentPlansTitle}</h3>
          <ul className="mt-4 grid grid-cols-2 gap-3">
            {pricing.paymentPlans.map((plan) => (
              <li key={plan.years} className="border border-ink/15 bg-white/30 p-4">
                <p className="text-[0.72rem] text-ink/65">{t.installmentYears}</p>
                <p className="mt-1 text-[1.1rem] font-medium text-burgundy">
                  {formatNumber(plan.years, locale)} {t.yearsUnit}
                </p>
                <p className="mt-3 border-t border-ink/10 pt-2 text-[0.72rem] text-ink/65">{t.downPayment}</p>
                <p className="mt-1 text-[1.1rem] font-medium text-burgundy">{formatNumber(plan.downPaymentPercent, locale)}%</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="mt-5 text-[0.78rem] text-ink/65">{t.pricingNote}</p>
    </div>
  );
}
