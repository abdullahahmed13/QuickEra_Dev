import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ProjectCard from "@/components/ProjectCard";
import ProjectsSpreads from "@/components/ProjectsSpreads";
import ProjectSlider from "@/components/ProjectSlider";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { localeParams, resolvePage } from "@/lib/page";
import { projects } from "@/lib/projects";
import { pageMetadata } from "@/lib/seo";

export const generateStaticParams = localeParams;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale, dict } = await resolvePage(params);
  return pageMetadata({ locale, path: "/projects", title: dict.projects.title, description: dict.projects.lead });
}

export default async function ProjectsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale, dict } = await resolvePage(params);
  if (locale === "ar") return <ProjectsSpreads locale={locale} dict={dict} />;
  return (
    <>
      <PageHero eyebrow={dict.projects.eyebrow} title={dict.projects.title} lead={dict.projects.lead} imageLabel={dict.projects.imageLabel} image="/images/experience/construction.jpg" />
      <ProjectSlider projects={projects} locale={locale} dict={dict} />
      <section className="bg-grey py-20 sm:py-24 lg:py-28">
        <div className="wrap">
          <SectionHeading title={dict.projects.gridTitle} />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {projects.map((p, idx) => (
              <Reveal key={p.slug} delay={idx * 80}><ProjectCard project={p} locale={locale} dict={dict} large /></Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
