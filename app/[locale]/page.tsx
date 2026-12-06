import type { Metadata } from "next";
import Link from "next/link";
import CTAButton from "@/components/CTAButton";
import CountUp from "@/components/CountUp";
import LogoMarquee from "@/components/LogoMarquee";
import Icon from "@/components/Icon";
import SiteImage from "@/components/SiteImage";
import ProjectCard from "@/components/ProjectCard";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { formatDate } from "@/lib/format";
import { articles } from "@/lib/media";
import { localeParams, resolvePage } from "@/lib/page";
import { projects } from "@/lib/projects";
import { pageMetadata } from "@/lib/seo";

export const generateStaticParams = localeParams;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale, dict } = await resolvePage(params);
  return pageMetadata({ locale, path: "", title: `${dict.meta.siteName} — ${dict.meta.tagline}`, description: dict.meta.description });
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale, dict } = await resolvePage(params);
  const base = `/${locale}`;

  return (
    <>
      <section className="section-dark relative flex min-h-[82svh] items-end overflow-hidden bg-ink pb-24 pt-32 text-beige sm:pb-14">
        <SiteImage src="/images/brand/gate.jpg" alt={dict.home.hero.imageLabel} className="hero-media absolute inset-0 h-full w-full" sizes="100vw" priority />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-ink/20" />
        <div className="wrap relative z-10">
          <p className="eyebrow flex animate-rise items-center gap-3 text-beige/70"><span aria-hidden className="h-px w-10 bg-olive" />{dict.home.hero.eyebrow}</p>
          <h1 className="display-1 mt-7 max-w-5xl animate-rise text-beige delay-1">{dict.meta.tagline}</h1>
          <p className="lead mt-6 max-w-xl animate-rise text-beige/75 delay-2">{dict.meta.description}</p>
          <div className="mt-9 flex animate-rise flex-col items-stretch gap-3 delay-3 sm:flex-row sm:items-center">
            <CTAButton href={`${base}/projects`} className="w-full justify-center sm:w-auto">{dict.home.hero.cta1}</CTAButton>
            <CTAButton href={`${base}/register`} variant="outline" className="w-full justify-center !border-beige/40 !text-beige hover:!border-beige hover:!bg-beige hover:!text-ink sm:w-auto">{dict.home.hero.cta2}</CTAButton>
          </div>
          <div className="mt-12 flex animate-fade flex-wrap items-center gap-x-8 gap-y-3 border-t border-beige/20 pt-5 text-[0.75rem] uppercase tracking-[0.08em] text-beige/55 delay-3">
            <span>{dict.home.hero.meta}</span>
            <span aria-hidden>·</span>
            <span>{dict.common.unitTypes}</span>
          </div>
        </div>
      </section>

      <section className="bg-grey py-20 sm:py-24 lg:py-32">
        <div className="wrap grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow flex items-center gap-3 text-ink/75"><span aria-hidden className="h-px w-8 bg-olive" />{dict.home.intro.eyebrow}</p>
            <h2 className="display-2 mt-5 text-burgundy">{dict.home.intro.title}</h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="body-copy max-w-2xl text-ink/75">{dict.home.intro.body}</p>
            <Link href={`${base}/our-story`} className="mt-7 inline-flex items-center gap-3 text-[0.8125rem] font-medium text-ink/80 underline decoration-copper/70 underline-offset-4">
              <span className="link-underline">{dict.home.intro.link}</span>
              <span aria-hidden className="rtl-flip-inline">→</span>
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="bg-grey py-20 sm:py-24 lg:py-28">
        <div className="wrap">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading eyebrow={dict.home.projects.eyebrow} title={dict.home.projects.title} body={dict.home.projects.body} />
            <CTAButton href={`${base}/projects`} variant="outline" className="shrink-0">{dict.common.viewAll}</CTAButton>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {projects.map((p, i) => (
              <Reveal key={p.slug} delay={i * 80}><ProjectCard project={p} locale={locale} dict={dict} large /></Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-dark bg-ink py-20 text-beige sm:py-24 lg:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-end lg:gap-24">
          <Reveal>
            <p className="eyebrow flex items-center gap-3 text-gold"><span aria-hidden className="h-px w-8 bg-gold" />{dict.home.group.eyebrow}</p>
            <p className="display-1 mt-6 text-gold"><CountUp to={Number(dict.home.group.stat) || 30} /></p>
            <p className="mt-1 text-[0.8rem] uppercase tracking-[0.08em] text-beige/60">{dict.home.group.statLabel}</p>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="display-2 text-beige">{dict.home.group.title}</h2>
            <p className="lead mt-5 max-w-2xl text-beige/70">{dict.home.group.body}</p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-3">
              {dict.home.group.points.map((point) => (
                <li key={point} className="flex items-start gap-2 border-t border-beige/20 pt-3 text-[0.85rem] text-beige/75">
                  <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-olive" />{point}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <LogoMarquee label={dict.home.clientsLabel} pauseLabel={dict.home.pause} playLabel={dict.home.play} />

      <section className="bg-grey py-20 sm:py-24 lg:py-28">
        <div className="wrap">
          <SectionHeading eyebrow={dict.home.values.eyebrow} title={dict.home.values.title} />
          <div className="mt-12 grid gap-px border border-ink/15 bg-ink/15 sm:grid-cols-2 lg:grid-cols-5">
            {dict.story.valuesItems.map((v, idx) => (
              <Reveal key={v.title} delay={idx * 50}>
                <article className="h-full bg-beige p-6">
                  <span className="text-[0.7rem] font-medium tabular-nums tracking-[0.08em] text-ink/75">0{idx + 1}</span>
                  <h3 className="display-4 mt-4 text-burgundy">{v.title}</h3>
                  <p className="mt-3 text-[0.85rem] leading-relaxed text-ink/70">{v.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-grey py-20 sm:py-24 lg:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <SectionHeading eyebrow={dict.home.eservices.eyebrow} title={dict.home.eservices.title} body={dict.home.eservices.body} />
            <CTAButton href={`${base}/e-services`} variant="outline" className="mt-7">{dict.common.learnMore}</CTAButton>
          </div>
          <ul className="divide-y divide-ink/15 border-y border-ink/15">
            {[0, 3, 1].map((idx) => {
              const card = dict.eservices.cards[idx];
              const href = idx === 0 ? `${base}/contact?type=enquiry` : idx === 3 ? `${base}/contact?type=brochure` : `${base}/register`;
              return (
                <li key={card.title}>
                  <Link href={href} className="group flex items-center justify-between gap-6 py-5">
                    <span>
                      <span className="block text-[1rem] font-medium text-ink">{card.title}</span>
                      <span className="mt-1 block text-[0.85rem] text-ink/75">{card.body}</span>
                    </span>
                    <span aria-hidden className="rtl-flip-inline shrink-0 text-gold transition-transform group-hover:translate-x-1">→</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="bg-grey py-20 sm:py-24 lg:py-28">
        <div className="wrap">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading eyebrow={dict.home.media.eyebrow} title={dict.home.media.title} body={dict.home.media.body} />
            <CTAButton href={`${base}/media`} variant="outline" className="shrink-0">{dict.common.viewAll}</CTAButton>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {articles.slice(0, 3).map((a, idx) => (
              <Reveal key={a.slug} delay={idx * 70}>
                <article className="group overflow-hidden border border-ink/15 bg-beige/90">
                  <Link href={`${base}/media/${a.slug}`}>
                    <SiteImage src={a.image} alt={a.imageLabel[locale]} className="aspect-[16/10]" sizes="(min-width: 768px) 33vw, 100vw" />
                    <div className="p-5">
                      <p className="text-[0.68rem] uppercase tracking-[0.06em] text-ink/75">{dict.media.filters[a.category]} <span aria-hidden className="text-ink/40">·</span> <time dateTime={a.date}><bdi>{formatDate(a.date, locale)}</bdi></time></p>
                      <h3 className="display-4 mt-3 text-burgundy">{a.title[locale]}</h3>
                    </div>
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-dark bg-ink py-20 text-beige sm:py-24 lg:py-28">
        <div className="wrap flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading eyebrow={dict.home.cta.eyebrow} title={dict.home.cta.title} body={dict.home.cta.body} tone="dark" />
          <div className="flex flex-wrap gap-3">
            <CTAButton href={`${base}/register`}>{dict.common.registerInterest}</CTAButton>
            <CTAButton href={`${base}/contact`} variant="outline" className="!border-beige/40 !text-beige hover:!border-beige hover:!bg-beige hover:!text-ink">{dict.nav.contact}</CTAButton>
          </div>
        </div>
      </section>
    </>
  );
}
