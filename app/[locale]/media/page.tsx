import type { Metadata } from "next";
import MediaGrid from "@/components/MediaGrid";
import MediaSpreads from "@/components/MediaSpreads";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import { articles } from "@/lib/media";
import { localeParams, resolvePage } from "@/lib/page";
import { pageMetadata } from "@/lib/seo";

export const generateStaticParams = localeParams;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale, dict } = await resolvePage(params);
  return pageMetadata({ locale, path: "/media", title: dict.media.title, description: dict.media.lead });
}

export default async function MediaPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale, dict } = await resolvePage(params);
  if (locale === "ar") return <MediaSpreads locale={locale} dict={dict} />;
  return (
    <>
      <PageHero eyebrow={dict.media.eyebrow} title={dict.media.title} lead={dict.media.lead} imageLabel={dict.media.imageLabel} image="/images/brand/shadow.jpg" />
      <section className="bg-grey py-16 sm:py-20 lg:py-24">
        <div className="wrap">
          <SectionHeading eyebrow={dict.media.eyebrow} title={dict.media.latestTitle} />
          <div className="mt-10"><MediaGrid articles={articles} locale={locale} dict={dict} /></div>
        </div>
      </section>
    </>
  );
}
