import type { ReactNode } from "react";

export default function SectionHeading({
  eyebrow,
  title,
  body,
  tone = "light",
  align = "start",
  children,
}: {
  eyebrow?: string;
  title: string;
  body?: string;
  tone?: "light" | "dark";
  align?: "start" | "center";
  children?: ReactNode;
}) {
  const dark = tone === "dark";
  return (
    <div className={`${align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}`}>
      {eyebrow && (
        <p className={`eyebrow flex items-center gap-3 ${align === "center" ? "justify-center" : ""} ${dark ? "text-gold" : "text-ink/75"}`}>
          <span aria-hidden className="inline-block h-px w-8 bg-olive" />
          {eyebrow}
        </p>
      )}
      <h2 className={`display-2 mt-5 ${dark ? "text-beige" : "text-burgundy"}`}>{title}</h2>
      {body && <p className={`lead mt-5 ${dark ? "text-beige/70" : "text-ink/75"}`}>{body}</p>}
      {children}
    </div>
  );
}
