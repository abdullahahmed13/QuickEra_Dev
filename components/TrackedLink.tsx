"use client";

import type { ReactNode } from "react";
import { track, type AnalyticsEvent } from "@/lib/analytics";

export default function TrackedLink({
  href,
  event,
  project,
  locale,
  children,
  className,
  target,
  rel,
  ariaLabel,
  download,
}: {
  href: string;
  event: AnalyticsEvent;
  project?: string;
  locale: string;
  children: ReactNode;
  className?: string;
  target?: string;
  rel?: string;
  ariaLabel?: string;
  download?: boolean;
}) {
  return (
    <a
      href={href}
      className={className}
      target={target}
      rel={rel}
      aria-label={ariaLabel}
      download={download}
      onClick={() => track(event, { project, locale })}
    >
      {children}
    </a>
  );
}
