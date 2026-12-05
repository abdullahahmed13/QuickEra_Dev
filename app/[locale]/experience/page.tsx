import type { Metadata } from "next";
import CTAButton from "@/components/CTAButton";
import PageHero from "@/components/PageHero";
import SiteImage from "@/components/SiteImage";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { localeParams, resolvePage } from "@/lib/page";
import { pageMetadata } from "@/lib/seo";

export const generateStaticParams = localeParams;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale, dict } = await resolvePage(params);
  return pageMetadata({ locale, path: "/experience", title: dict.experience.title, description: dict.experience.lead });
}

export default async function ExperiencePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale, dict } = await resolvePage(params);
  const base = `/${locale}`;
  const images = [
    "/images/brand/gate.jpg",
    "/images/experience/planning.jpg",
    "/images/experience/construction.jpg",
    "/images/brand/shadow.jpg",
    "/images/group/ahmadi-services.jpg",
    "/images/experience/future.jpg",
  ];

  return (
    <>
      <PageHero eyebrow={dict.experience.eyebrow} title={dict.experience.title} lead={dict.experience.lead} imageLabel={dict.experience.imageLabel} image="/images/brand/shadow.jpg" />
      <section className="bg-beige py-20 sm:py-24 lg:py-28">
        <div className="wrap space-y-16 lg:space-y-24">
          {dict.experience.blocks.map((block, idx) => (
            <Reveal key={block.title}>
              <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
                <div className={idx % 2 === 1 ? "lg:order-2" : ""}>
                  <SiteImage src={images[idx]} alt={`${block.eyebrow} — ${block.title}`} className="aspect-[16/11]" sizes="(min-width: 1024px) 50vw, 100vw" />
                </div>
                <div className={idx % 2 === 1 ? "lg:order-1 lg:pe-10" : "lg:ps-10"}>
                  <p className="eyebrow flex items-center gap-3 text-ink/75"><span aria-hidden className="h-px w-8 bg-olive" />0{idx + 1} · {block.eyebrow}</p>
                  <h2 className="display-3 mt-4">{block.title}</h2>
                  <p className="body-copy mt-5 max-w-xl text-ink/75">{block.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="section-dark bg-ink py-20 text-beige sm:py-24 lg:py-28">
        <div className="wrap flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading title={dict.experience.closingTitle} body={dict.experience.closingBody} tone="dark" />
          <div className="flex flex-wrap gap-3">
            <CTAButton href={`${base}/projects`}>{dict.common.exploreProjects}</CTAButton>
            <CTAButton href={`${base}/register`} variant="outline" className="!border-beige/40 !text-beige hover:!border-beige hover:!bg-beige hover:!text-ink">{dict.common.register}</CTAButton>
          </div>
        </div>
      </section>
    </>
  );
}
