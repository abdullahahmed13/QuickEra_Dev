import type { ReactNode } from "react";
import Placeholder from "./Placeholder";
import SiteImage from "./SiteImage";

export default function PageHero({
  eyebrow,
  title,
  lead,
  imageLabel,
  image,
  children,
  compact = false,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  imageLabel: string;
  image?: string;
  children?: ReactNode;
  compact?: boolean;
}) {
  return (
    <section className={`section-dark relative overflow-hidden bg-ink text-beige ${compact ? "pb-16 pt-32" : "flex min-h-[70svh] items-end pb-16 pt-36"}`}>
      {image ? (
        <SiteImage src={image} alt={imageLabel} className="hero-media absolute inset-0 h-full w-full" sizes="100vw" priority />
      ) : (
        <Placeholder label={imageLabel} tone="ink" className="absolute inset-0 !aspect-auto" note="Placeholder image" labelPosition="top" />
      )}
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink via-ink/65 to-ink/25" />
      <div className="wrap relative z-10">
        <p className="eyebrow flex animate-rise items-center gap-3 text-beige/70">
          <span aria-hidden className="inline-block h-px w-8 bg-olive" />
          {eyebrow}
        </p>
        <h1 className="display-1 mt-6 max-w-4xl animate-rise text-beige delay-1">{title}</h1>
        {lead && <p className="lead mt-6 max-w-2xl animate-rise text-beige/75 delay-2">{lead}</p>}
        {children && <div className="mt-9 animate-rise delay-3">{children}</div>}
      </div>
    </section>
  );
}
