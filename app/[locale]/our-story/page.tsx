import type { Metadata } from "next";
import AboutSection from "@/components/AboutSection";
import RootsSection from "@/components/RootsSection";
import LogoGridSection from "@/components/LogoGridSection";
import Reveal from "@/components/Reveal";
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
  const chairmanParagraphs = dict.story.chairman.paragraphs;
  const chairmanBody = [
    chairmanParagraphs.slice(1, 3).join(" "),
    chairmanParagraphs.slice(3, 6).join(" "),
    chairmanParagraphs.slice(6).join(" "),
  ];

  return (
    <>
      <section className="story-hero relative bg-grey px-0 pb-0 pt-0">
        <div className="wrap">
          <div className="founder-spread">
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
              <div className="chairman-body mt-4 space-y-1.5">
                {chairmanBody.map((paragraph) => (
                  <p key={paragraph} className="body-copy text-ink">{withLatinNames(paragraph)}</p>
                ))}
              </div>
              <div className="mt-4 flex items-center gap-4">
                <span aria-hidden className="h-px w-10 bg-gold" />
                <div>
                  <p className="font-signature text-[1.6rem] leading-tight text-gold">{dict.story.chairman.name}</p>
                  <p className="mt-1 text-[0.82rem] text-ink/75">{withLatinNames(dict.story.chairman.role)}</p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <AboutSection locale={locale} />
      <RootsSection locale={locale} />
      <LogoGridSection locale={locale} />
    </>
  );
}
