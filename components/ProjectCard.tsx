import Link from "next/link";
import type { Dictionary } from "@/lib/dictionary";
import type { Locale } from "@/lib/locale";
import { unitTypes, type Project } from "@/lib/projects";
import SiteImage from "./SiteImage";

export default function ProjectCard({ project, locale, dict, large = false }: { project: Project; locale: Locale; dict: Dictionary; large?: boolean }) {
  return (
    <article className="card-lift group overflow-hidden border border-white/40 bg-beige/90 shadow-[0_36px_80px_-60px_rgba(72,9,2,0.45)]">
      <Link href={`/${locale}/projects/${project.slug}`} className="block">
        <div className="overflow-hidden">
          <SiteImage
            src={project.hero}
            alt={project.heroLabel[locale]}
            className={`${large ? "aspect-[16/10]" : "aspect-[4/3]"} transition-transform duration-700 group-hover:scale-[1.02]`}
            sizes={large ? "(min-width: 1024px) 60vw, 100vw" : "(min-width: 1024px) 50vw, 100vw"}
          />
        </div>
        <div className="p-5 sm:p-7">
          <p className="eyebrow text-ink/75">{project.location[locale]}</p>
          <h3 className={`${large ? "display-3" : "display-4"} mt-3 text-ink`}>{project.name[locale]}</h3>
          <p className="mt-3 text-[0.9rem] text-ink/70">{unitTypes[locale]}</p>
          <span className="mt-6 inline-flex items-center gap-2 text-[0.8125rem] font-medium text-ink/80 underline decoration-copper/70 underline-offset-4">
            {dict.common.viewProject}
            <span aria-hidden className="rtl-flip-inline transition-transform group-hover:translate-x-1">→</span>
          </span>
        </div>
      </Link>
    </article>
  );
}
