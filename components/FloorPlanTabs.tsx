"use client";

import { useState } from "react";
import type { Dictionary } from "@/lib/dictionary";
import type { Locale } from "@/lib/locale";
import type { Project } from "@/lib/projects";
import TrackedLink from "./TrackedLink";
import Icon from "./Icon";

export default function FloorPlanTabs({
  project,
  locale,
  dict,
  variant = "default",
}: {
  project: Project;
  locale: Locale;
  dict: Dictionary;
  variant?: "default" | "spreadLight" | "spreadDark";
}) {
  const [active, setActive] = useState(0);
  const plan = project.floorPlans[active];
  const spread = variant !== "default";
  const dark = variant === "spreadDark";

  return (
    <div>
      <div
        role="tablist"
        aria-label={dict.common.projectSections.floorPlans}
        className={spread
          ? `no-bar flex min-w-0 gap-1 overflow-x-auto border-b ${dark ? "border-beige/25" : "border-ink/25"}`
          : "no-bar flex min-w-0 gap-2 overflow-x-auto border-b border-ink/15"}
      >
        {project.floorPlans.map((p, idx) => (
          <button
            key={p.key}
            role="tab"
            type="button"
            id={`plan-tab-${p.key}`}
            aria-selected={idx === active}
            aria-controls={`plan-panel-${p.key}`}
            onClick={() => setActive(idx)}
            className={spread
              ? `shrink-0 border-b-2 px-5 py-4 text-[0.9rem] font-medium transition-colors ${idx === active ? (dark ? "border-gold text-beige" : "border-gold text-burgundy") : (dark ? "border-transparent text-beige/60 hover:text-beige" : "border-transparent text-ink/60 hover:text-ink")}`
              : `shrink-0 border-b-2 px-4 py-3 text-[0.8125rem] font-medium transition-colors ${idx === active ? "border-copper text-ink" : "border-transparent text-ink/75 hover:text-ink"}`}
          >
            {p.label[locale]}
          </button>
        ))}
      </div>
      <div role="tabpanel" id={`plan-panel-${plan.key}`} aria-labelledby={`plan-tab-${plan.key}`} className={spread ? "mt-7" : "mt-6"}>
        <figure className="m-0 overflow-hidden border border-ink/15 bg-white">
          <img
            src={plan.image}
            alt={plan.imageLabel[locale]}
            width={2200}
            height={1238}
            className="block h-auto w-full"
            loading="lazy"
          />
        </figure>
        <div className={spread ? "mt-7 flex flex-wrap items-center gap-5" : "mt-6 flex flex-wrap items-center gap-4"}>
          <TrackedLink
            href={plan.image}
            event="brochure_download"
            project={project.slug}
            locale={locale}
            download
            className={spread
              ? `inline-flex min-h-11 items-center gap-2 border px-6 py-3 text-[0.85rem] font-medium transition-colors ${dark ? "border-beige/40 text-beige hover:border-gold hover:bg-gold hover:text-ink" : "border-ink/40 text-ink hover:border-burgundy hover:bg-burgundy hover:text-beige"}`
              : "inline-flex min-h-11 items-center gap-2 border border-ink/30 px-5 py-2.5 text-[0.8125rem] font-medium transition-colors hover:bg-ink hover:text-beige"}
          >
            <Icon name="download" className="h-4 w-4" />
            {dict.common.downloadPlan}
          </TrackedLink>
          {!spread && <p className="text-[0.8rem] text-ink/75">{dict.projects.floorPlanNote}</p>}
        </div>
      </div>
    </div>
  );
}
