import type { Metadata } from "next";
import CTAButton from "@/components/CTAButton";
import SiteImage from "@/components/SiteImage";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { groupCompanies, quickEraCompany } from "@/lib/group";
import { localeParams, resolvePage } from "@/lib/page";
import { pageMetadata } from "@/lib/seo";

export const generateStaticParams = localeParams;

const LATIN_NAMES = /\b(KUWAIT ERA GROUP|QUICK ERA DEVELOPMENTS|HOPES INTERNATIONAL|CENTER CLAIMER|GOLDEN ERA PLAZA|ERA PLAZA|KUWAIT ERA)\b/g;
const LATIN_SET = new Set(["KUWAIT ERA GROUP", "QUICK ERA DEVELOPMENTS", "HOPES INTERNATIONAL", "CENTER CLAIMER", "GOLDEN ERA PLAZA", "ERA PLAZA", "KUWAIT ERA"]);
const AR_TITLE_LINES = ["كلمة", "المؤسس", "ورئيس مجلس", "الإدارة"];

function withLatinNames(text: string) {
  return text.split(LATIN_NAMES).map((part, index) =>
    LATIN_SET.has(part) ? (
      <span key={index} className="font-cochin">{part}</span>
    ) : (
      part
    ),
  );
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale, dict } = await resolvePage(params);
  return pageMetadata({ locale, path: "/our-story", title: dict.story.hero.title, description: dict.story.who.paragraphs[0] });
}

export default async function StoryPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale, dict } = await resolvePage(params);
  const base = `/${locale}`;
  const heritageCompanies = [...groupCompanies, quickEraCompany];
  const chairmanParagraphs = dict.story.chairman.paragraphs;
  const chairmanBody = [
    chairmanParagraphs.slice(1, 3).join(" "),
    chairmanParagraphs.slice(3, 6).join(" "),
    chairmanParagraphs.slice(6).join(" "),
  ];

  return (
    <>
      <section className="relative bg-grey pb-16 pt-28 sm:pt-32 lg:pb-24 lg:pt-36">
        <div className="wrap">
          <div className="founder-spread">
            <div aria-hidden className="founder-rule" />
            <div className="founder-media">
              <div className="founder-visual">
                <img
                  src="/images/about/founder.jpg"
                  alt={`${dict.story.chairman.name} — ${dict.story.chairman.role}`}
                  width={629}
                  height={642}
                  className="founder-photo"
                  loading="eager"
                  fetchPriority="high"
                />
                <h1 className={`founder-title ${locale === "ar" ? "founder-title-ar" : "founder-title-en"}`}>
                  {locale === "ar"
                    ? AR_TITLE_LINES.map((line) => (
                        <span key={line} className="founder-title-line">{line}</span>
                      ))
                    : dict.story.chairman.eyebrow}
                </h1>
              </div>
            </div>

            <Reveal delay={140} className="founder-copy">
              <p className="chairman-lead text-gold">{withLatinNames(dict.story.chairman.paragraphs[0])}</p>
              <div className="chairman-body mt-5 space-y-2.5">
                {chairmanBody.map((paragraph) => (
                  <p key={paragraph} className="body-copy text-ink">{withLatinNames(paragraph)}</p>
                ))}
              </div>
              <div className="mt-8 flex items-center gap-4 border-t border-ink/15 pt-5">
                <span aria-hidden className="h-px w-10 bg-gold" />
                <div>
                  <p className="font-signature text-[1.85rem] leading-tight text-ink">{dict.story.chairman.name}</p>
                  <p className="mt-1 text-[0.82rem] text-ink">{withLatinNames(dict.story.chairman.role)}</p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-grey py-20 sm:py-24 lg:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          <SectionHeading eyebrow={dict.story.who.eyebrow} title={dict.story.who.title} />
          <div className="space-y-5">
            {dict.story.who.paragraphs.map((p, i) => (
              <Reveal key={i} delay={i * 60}><p className="body-copy max-w-3xl text-ink/75">{p}</p></Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-dark bg-ink py-20 text-beige sm:py-24 lg:py-28">
        <div className="wrap">
          <SectionHeading eyebrow={dict.story.roots.eyebrow} title={dict.story.roots.title} body={dict.story.roots.body} tone="dark" />
          <div className="mt-12 grid gap-px border border-beige/15 bg-beige/15 md:grid-cols-2 lg:grid-cols-4">
            {heritageCompanies.map((company, idx) => (
              <Reveal key={company.id} delay={idx * 60}>
                <article className="h-full bg-ink p-7">
                  {company.logo ? (
                    <SiteImage
                      src={company.logo}
                      alt={company.name[locale]}
                      fit="contain"
                      className={`mb-5 p-1.5 ${company.logo.includes("white") || company.logo.includes("logo-light") || company.logo.includes("kuwait-era") ? "h-16 w-24 !bg-transparent" : "h-14 w-14 bg-grey/90"}`}
                      sizes="96px"
                    />
                  ) : (
                    <span className="mb-5 flex h-14 w-14 items-center justify-center border border-gold/60 font-display text-[0.7rem] tracking-[0.12em] text-gold">{company.monogram}</span>
                  )}
                  <span className="text-[0.7rem] font-medium tabular-nums tracking-[0.08em] text-beige/70">0{idx + 1}</span>
                  <h3 className="display-4 mt-4">{company.name[locale]}</h3>
                  <p className="mt-2 text-[0.85rem] text-beige/60">{company.meta[locale]}</p>
                  <p className="mt-3 text-[0.82rem] leading-relaxed text-beige/70">{company.tagline[locale]}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-grey py-20 sm:py-24 lg:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <SectionHeading eyebrow={dict.experience.peopleEyebrow} title={dict.experience.peopleTitle} body={dict.experience.peopleBody} />
          <div>
            <ul className="grid gap-px border border-ink/15 bg-ink/15 sm:grid-cols-3">
              {dict.experience.peopleItems.map((item) => (
                <li key={item.title} className="bg-beige/90 p-5">
                  <h3 className="text-[0.95rem] font-medium text-burgundy">{item.title}</h3>
                  <p className="mt-2 text-[0.82rem] leading-relaxed text-ink/70">{item.body}</p>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-[0.72rem] text-ink/60">{dict.experience.peopleNote}</p>
          </div>
        </div>
      </section>

      <section className="bg-grey py-20 sm:py-24 lg:py-28">
        <div className="wrap">
          <SectionHeading eyebrow={dict.story.journey.eyebrow} title={dict.story.journey.title} body={dict.story.journey.body} />
          <div className="mt-12 grid gap-px border border-white/40 bg-ink/10 md:grid-cols-3">
            {dict.story.journey.items.map((item, idx) => (
              <Reveal key={item.year} delay={idx * 60}>
                <article className="h-full bg-beige/90 p-6 sm:p-7">
                  <p className="font-display text-[1.8rem] text-burgundy">{item.year}</p>
                  <h3 className="display-4 mt-4 text-burgundy">{item.title}</h3>
                  <p className="mt-3 text-[0.86rem] leading-relaxed text-ink/75">{item.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-dark bg-ink py-20 text-beige sm:py-24 lg:py-28">
        <div className="wrap flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading title={dict.foundation.ctaTitle} body={dict.foundation.ctaBody} tone="dark" />
          <div className="flex flex-wrap gap-3">
            <CTAButton href={`${base}/experience`}>{dict.nav.experience}</CTAButton>
            <CTAButton href={`${base}/foundation`} variant="outline" className="!border-beige/40 !text-beige hover:!border-beige hover:!bg-beige hover:!text-ink">{dict.nav.foundation}</CTAButton>
          </div>
        </div>
      </section>
    </>
  );
}
