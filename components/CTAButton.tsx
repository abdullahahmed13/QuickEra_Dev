import Link from "next/link";
import type { ReactNode } from "react";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "copper" | "outline" | "ink" | "beige";
  className?: string;
  arrow?: boolean;
  external?: boolean;
};

const styles = {
  copper: "bg-gold text-ink hover:bg-ink hover:text-beige",
  ink: "bg-ink text-beige hover:bg-gold hover:text-ink",
  outline: "border border-ink/40 text-ink hover:border-ink hover:bg-ink hover:text-beige",
  beige: "bg-beige text-ink hover:bg-grey",
};

export default function CTAButton({ href, children, variant = "copper", className = "", arrow = true, external }: Props) {
  const cls = `group inline-flex min-h-12 items-center justify-center gap-3 px-6 py-3 text-[0.8125rem] font-medium tracking-[0.02em] shadow-[0_18px_38px_-28px_rgba(72,9,2,0.55)] transition-colors ${styles[variant]} ${className}`;
  const inner = (
    <>
      <span>{children}</span>
      {arrow && <span aria-hidden className="rtl-flip-inline transition-transform duration-300 group-hover:translate-x-1">→</span>}
    </>
  );
  if (external) {
    return <a href={href} className={cls} target="_blank" rel="noopener noreferrer">{inner}</a>;
  }
  return <Link href={href} className={cls}>{inner}</Link>;
}
