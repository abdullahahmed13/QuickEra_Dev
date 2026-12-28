import Link from "next/link";
import Icon from "./Icon";
import LeadForm, { type LeadType } from "./LeadForm";
import TrackedLink from "./TrackedLink";
import { ltrIsolate } from "@/lib/bidi";
import { config } from "@/lib/config";
import type { Dictionary } from "@/lib/dictionary";
import type { Locale } from "@/lib/locale";
import shared from "./ProjectSpreads.module.css";
import styles from "./ContactSpreads.module.css";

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
    <div className={shared.sectionHead}>
      <div className={shared.headMain}>
        <p className={shared.eyebrow}><span>{eyebrow}</span></p>
        <h2 className={shared.sTitle}>{title}</h2>
      </div>
      <div className={shared.headAside}>
        <span aria-hidden className={shared.goldRule} />
        {body ? <p className={`${shared.bodyText} ${shared.overviewDescription}`}>{body}</p> : null}
      </div>
    </div>
  );
}

export default function ContactSpreads({
  locale,
  dict,
  type,
}: {
  locale: Locale;
  dict: Dictionary;
  type: LeadType;
}) {
  const base = `/${locale}`;
  const channels = [
    { label: dict.common.hotline, icon: "phone" },
    { label: dict.common.whatsapp, icon: "whatsapp" },
    { label: dict.common.email, icon: "mail" },
    { label: dict.common.workingHours, icon: "clock" },
  ] as const;

  return (
    <div className={shared.page}>
      {/* Cover spread */}
      <section className={`${shared.section} ${shared.light}`} lang="ar" dir="rtl">
        <div className={`${shared.spread} ${shared.ratioSpread}`}>
          <div className={shared.heroText}>
            <p className={shared.eyebrow}><span>{dict.contact.eyebrow}</span></p>
            <h1 className={`${shared.title} ${shared.heroTitle}`}>{dict.contact.title}</h1>
            <p className={`${shared.bodyText} ${shared.heroTagline}`}>{dict.contact.lead}</p>
            <div className={shared.actions}>
              <TrackedLink
                href={config.phoneHref}
                event="call_click"
                locale={locale}
                className={`${shared.btn} ${shared.btnPrimary}`}
              >
                <Icon name="phone" className={styles.btnIcon} />
                {dict.common.call}
              </TrackedLink>
              <TrackedLink
                href={config.whatsappHref}
                event="whatsapp_click"
                locale={locale}
                target="_blank"
                rel="noopener noreferrer"
                className={`${shared.btn} ${shared.btnGhost}`}
              >
                <Icon name="whatsapp" className={styles.btnIcon} />
                {dict.common.whatsapp}
              </TrackedLink>
            </div>
          </div>
          <figure className={shared.heroPhoto}>
            <img
              src="/images/group/mariam-tower.jpg"
              alt={dict.contact.imageLabel}
              width={1600}
              height={900}
              className={shared.photoImg}
              loading="eager"
            />
          </figure>
        </div>
      </section>

      {/* Offices + direct channels spread */}
      <section className={`${shared.section} ${shared.dark}`} lang="ar" dir="rtl">
        <div className={`${shared.spread} ${shared.spreadInner}`}>
          <SectionHead eyebrow={dict.contact.eyebrow} title={dict.contact.officesTitle} body={dict.contact.mapNote} />

          <div className={styles.officesGrid}>
            {config.offices.map((office, idx) => (
              <article key={office.id} className={styles.officeCard}>
                <span className={styles.officeNum} dir="ltr">{String(idx + 1).padStart(2, "0")}</span>
                <h3 className={styles.officeName}>{office.name[locale]}</h3>
                <p className={styles.officeAddress}>{office.address[locale]}</p>
                <div className={styles.officeContacts}>
                  <TrackedLink
                    href={`tel:${office.phone.replace(/\s/g, "")}`}
                    event="call_click"
                    locale={locale}
                    className={styles.officeContactLink}
                  >
                    <Icon name="phone" />
                    <span>{ltrIsolate(office.phone)}</span>
                  </TrackedLink>
                  <a href={`mailto:${office.email}`} className={styles.officeContactLink}>
                    <Icon name="mail" />
                    <span dir="ltr">{office.email}</span>
                  </a>
                </div>
                <a
                  href={office.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.mapLink}
                >
                  <Icon name="pin" />
                  {dict.common.openMap}
                  <span aria-hidden className="rtl-flip-inline">↗</span>
                </a>
              </article>
            ))}
          </div>

          <ul className={styles.channels}>
            {channels.map((channel, idx) => (
              <li key={channel.label} className={styles.channel}>
                <p className={styles.channelLabel}>
                  <Icon name={channel.icon} />
                  {channel.label}
                </p>
                <div className={styles.channelValue}>
                  {idx === 0 && (
                    <TrackedLink href={config.phoneHref} event="call_click" locale={locale}>
                      {ltrIsolate(config.phone)}
                    </TrackedLink>
                  )}
                  {idx === 1 && (
                    <TrackedLink
                      href={config.whatsappHref}
                      event="whatsapp_click"
                      locale={locale}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {ltrIsolate(config.whatsapp)}
                    </TrackedLink>
                  )}
                  {idx === 2 && <a href={`mailto:${config.email}`} dir="ltr">{config.email}</a>}
                  {idx === 3 && <span>{config.hours[locale]}</span>}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Form spread */}
      <section id="form" className={`${shared.section} ${shared.light} ${shared.scrollAnchor}`} lang="ar" dir="rtl">
        <div className={`${shared.spread} ${shared.spreadInner}`}>
          <div className={shared.enquiryGrid}>
            <div className={shared.enquiryMain}>
              <p className={shared.eyebrow}><span>{dict.contact.eyebrow}</span></p>
              <h2 className={shared.sTitle}>{dict.contact.formTitle}</h2>
              <p className={shared.bodyText}>{dict.contact.formBody}</p>
              <div className={shared.actions}>
                <Link href={`${base}/register`} className={`${shared.btn} ${shared.btnPrimary}`}>
                  {dict.common.register}
                  <span aria-hidden className="rtl-flip-inline">→</span>
                </Link>
              </div>
            </div>
            <div className={shared.formPanel}>
              <LeadForm type={type} locale={locale} dict={dict} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
