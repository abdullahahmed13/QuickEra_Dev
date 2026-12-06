"use client";

import { useState } from "react";
import { config } from "@/lib/config";
import type { Dictionary } from "@/lib/dictionary";
import type { Locale } from "@/lib/locale";
import type { Project } from "@/lib/projects";
import Placeholder from "./Placeholder";
import TrackedLink from "./TrackedLink";
import Icon from "./Icon";

export default function FloorPlanTabs({ project, locale, dict }: { project: Project; locale: Locale; dict: Dictionary }) {
  const [active, setActive] = useState(0);
  const plan = project.floorPlans[active];
  return (
    <div>
      <div role="tablist" aria-label={dict.common.projectSections.floorPlans} className="no-bar flex min-w-0 gap-2 overflow-x-auto border-b border-ink/15">
        {project.floorPlans.map((p, idx) => (
          <button
            key={p.key}
            role="tab"
            type="button"
            id={`plan-tab-${p.key}`}
            aria-selected={idx === active}
            aria-controls={`plan-panel-${p.key}`}
            onClick={() => setActive(idx)}
            className={`shrink-0 border-b-2 px-4 py-3 text-[0.8125rem] font-medium transition-colors ${idx === active ? "border-copper text-ink" : "border-transparent text-ink/75 hover:text-ink"}`}
          >
            {p.label[locale]}
          </button>
        ))}
      </div>
      <div role="tabpanel" id={`plan-panel-${plan.key}`} aria-labelledby={`plan-tab-${plan.key}`} className="mt-6">
        <Placeholder label={plan.imageLabel[locale]} note={dict.common.placeholderNote} className="aspect-[16/10] w-full" />
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <TrackedLink
            href={`${config.floorPlanHref}#${project.slug}-${plan.key}`}
            event="brochure_download"
            project={project.slug}
            locale={locale}
            download
            className="inline-flex min-h-11 items-center gap-2 border border-ink/30 px-5 py-2.5 text-[0.8125rem] font-medium transition-colors hover:bg-ink hover:text-beige"
          >
            <Icon name="download" className="h-4 w-4" />
            {dict.common.downloadPdf}
          </TrackedLink>
          <p className="text-[0.8rem] text-ink/75">{dict.projects.floorPlanNote}</p>
        </div>
      </div>
    </div>
  );
}
