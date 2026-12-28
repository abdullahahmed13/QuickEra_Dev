import type { Metadata } from "next";
import CTAButton from "@/components/CTAButton";
import Gallery from "@/components/Gallery";
import MediaGrid from "@/components/MediaGrid";
import MediaSpreads from "@/components/MediaSpreads";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import TrackedLink from "@/components/TrackedLink";
import { config } from "@/lib/config";
import Icon from "@/components/Icon";
import { articles } from "@/lib/media";
import { localeParams, resolvePage } from "@/lib/page";
import { pageMetadata } from "@/lib/seo";
import { L } from "@/lib/projects";

export const generateStaticParams = localeParams;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale, dict } = await resolvePage(params);
  return pageMetadata({ locale, path: "/media", title: dict.media.title, description: dict.media.lead });
}

export default async function MediaPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale, dict } = await resolvePage(params);
  if (locale === "ar") return <MediaSpreads locale={locale} dict={dict} />;
  const galleryItems = [
    L("بوابة — حملة العلامة", "Gate — brand campaign"),
    L("ظل — حملة العلامة", "Shadow — brand campaign"),
    L("جذور — حملة العلامة", "Roots — brand campaign"),
    L("دراسة مواد", "Material study"),
    L("ورشة تخطيط", "Planning workshop"),
    L("برج مريم — مشروع للمجموعة", "Mariam Tower — group project"),
  ];
  const galleryImages = [
    "/images/brand/gate.jpg",
    "/images/brand/shadow.jpg",
    "/images/brand/roots.jpg",
    "/images/textures/stone.jpg",
    "/images/experience/planning.jpg",
    "/images/group/mariam-tower.jpg",
  ];
  return (
    <>
      <PageHero eyebrow={dict.media.eyebrow} title={dict.media.title} lead={dict.media.lead} imageLabel={dict.media.imageLabel} image="/images/brand/shadow.jpg" />
      <section className="bg-grey py-16 sm:py-20 lg:py-24">
        <div className="wrap">
          <SectionHeading eyebrow={dict.media.eyebrow} title={dict.media.latestTitle} />
          <div className="mt-10"><MediaGrid articles={articles} locale={locale} dict={dict} /></div>
        </div>
      </section>
      <section className="bg-grey py-16 sm:py-20 lg:py-24">
        <div className="wrap">
          <SectionHeading eyebrow={dict.media.galleryEyebrow} title={dict.media.galleryTitle} body={dict.media.galleryBody} />
          <div className="mt-10"><Gallery items={galleryItems} images={galleryImages} locale={locale} dict={dict} note="" /></div>
        </div>
      </section>

      <section className="section-dark bg-ink py-16 text-beige sm:py-20">
        <div className="wrap grid gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <SectionHeading eyebrow={dict.media.mediaKitEyebrow} title={dict.media.mediaKitTitle} body={dict.media.mediaKitBody} tone="dark" />
            <TrackedLink href={config.mediaKitHref} download event="brochure_download" locale={locale} className="mt-7 inline-flex min-h-11 items-center gap-2 bg-gold px-5 py-2.5 text-[0.8125rem] font-medium text-ink transition-colors hover:bg-ink hover:text-beige">
              {dict.media.kitCta}
            </TrackedLink>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="eyebrow text-beige/60">{dict.media.contactTitle}</h2>
            <ul className="mt-5 flex flex-wrap gap-2">
              {config.contactLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noopener noreferrer" : undefined}
                    className="flex h-11 items-center gap-2 border border-beige/25 px-4 text-[0.78rem] text-beige/75 transition-colors hover:border-gold hover:text-beige"
                  >
                    <Icon name={link.icon} className="h-4 w-4" />
                    {link.label[locale]}
                  </a>
                </li>
              ))}
            </ul>
            <CTAButton href={`/${locale}/contact`} variant="outline" className="mt-8 !border-beige/40 !text-beige hover:!border-beige hover:!bg-beige hover:!text-ink">{dict.nav.contact}</CTAButton>
          </Reveal>
        </div>
      </section>
    </>
  );
}
