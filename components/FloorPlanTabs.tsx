"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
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
  const [previewOpen, setPreviewOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const plan = project.floorPlans[active];
  const spread = variant !== "default";
  const dark = variant === "spreadDark";

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!previewOpen) return;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setPreviewOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [previewOpen]);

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
            onClick={() => {
              setActive(idx);
              setPreviewOpen(false);
            }}
            className={spread
              ? `shrink-0 border-b-2 px-5 py-4 text-[0.9rem] font-medium transition-colors ${idx === active ? (dark ? "border-gold text-beige" : "border-gold text-burgundy") : (dark ? "border-transparent text-beige/60 hover:text-beige" : "border-transparent text-ink/60 hover:text-ink")}`
              : `shrink-0 border-b-2 px-4 py-3 text-[0.8125rem] font-medium transition-colors ${idx === active ? "border-copper text-ink" : "border-transparent text-ink/75 hover:text-ink"}`}
          >
            {p.label[locale]}
          </button>
        ))}
      </div>
      <div role="tabpanel" id={`plan-panel-${plan.key}`} aria-labelledby={`plan-tab-${plan.key}`} className={spread ? "mt-7" : "mt-6"}>
        <button
          type="button"
          onClick={() => setPreviewOpen(true)}
          className="group relative block w-full cursor-zoom-in overflow-hidden border border-ink/15 bg-white text-start"
          aria-label={`${dict.common.previewPlan}: ${plan.imageLabel[locale]}`}
        >
          <img
            src={plan.image}
            alt={plan.imageLabel[locale]}
            width={2200}
            height={1238}
            className="block h-auto w-full"
            loading="lazy"
          />
          <span className="absolute bottom-3 end-3 inline-flex items-center gap-2 border border-ink/25 bg-white/95 px-3 py-2 text-[0.72rem] font-medium text-ink transition-colors group-hover:bg-ink group-hover:text-beige">
            {dict.common.previewPlan}
            <span aria-hidden className="rtl-flip-inline">↗</span>
          </span>
        </button>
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

      {mounted && previewOpen && createPortal(
        <div
          className="fixed inset-0 z-[120] flex items-start justify-center overflow-auto bg-ink/95 p-4 sm:items-center sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`${dict.common.previewPlan}: ${plan.imageLabel[locale]}`}
          onClick={() => setPreviewOpen(false)}
        >
          <button
            type="button"
            onClick={() => setPreviewOpen(false)}
            aria-label={dict.common.close}
            className="fixed end-4 top-4 z-10 flex h-11 w-11 items-center justify-center border border-beige/30 bg-beige/10 text-beige"
          >
            ✕
          </button>
          <div className="w-full max-w-7xl" onClick={(event) => event.stopPropagation()}>
            <img
              src={plan.image}
              alt={plan.imageLabel[locale]}
              width={2200}
              height={1238}
              className="block h-auto w-full bg-white"
            />
            <div className="mt-3 flex flex-wrap items-center justify-between gap-4 text-[0.8rem] text-beige/70">
              <span>
                {plan.label[locale]} — {plan.imageLabel[locale]}
              </span>
              <a
                href={plan.image}
                download
                className="inline-flex min-h-10 items-center gap-2 border border-beige/30 px-4 py-2 text-beige transition-colors hover:bg-beige hover:text-ink"
              >
                <Icon name="download" className="h-4 w-4" />
                {dict.common.downloadPlan}
              </a>
            </div>
          </div>
        </div>,
        document.body,
      )}
    </div>
  );
}
