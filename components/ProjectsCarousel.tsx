"use client";

import { useEffect, useRef, useState } from "react";
import type { ProjectCard } from "@/lib/experienceSpreads";
import styles from "./ExperienceSpreads.module.css";

const LATIN_NAMES = /\b(KUWAIT ERA GROUP|QUICK ERA DEVELOPMENTS|KUWAIT ERA|K\.O\.C|KNPC|KOC|PIC|EQUATE|Baker Group|Best Crane)\b/g;
const LATIN_SET = new Set(["KUWAIT ERA GROUP", "QUICK ERA DEVELOPMENTS", "KUWAIT ERA", "K.O.C", "KNPC", "KOC", "PIC", "EQUATE", "Baker Group", "Best Crane"]);

function withLatin(text: string, card = false) {
  return text.split(LATIN_NAMES).map((part, index) =>
    LATIN_SET.has(part) ? (
      <span key={index} className={card ? styles.latinCard : styles.latin}>{part}</span>
    ) : (
      part
    ),
  );
}

export default function ProjectsCarousel({ cards }: { cards: ProjectCard[] }) {
  const [index, setIndex] = useState(0);
  const [perView, setPerView] = useState(2);
  const [step, setStep] = useState(0);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1100px)");
    const sync = () => setPerView(media.matches ? 2 : 1);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    const first = track?.firstElementChild as HTMLElement | null;
    if (!track || !first) return;

    const measure = () => {
      const gap = parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap) || 0;
      setStep(first.getBoundingClientRect().width + gap);
    };

    measure();
    const observer = new ResizeObserver(measure);
    if (viewportRef.current) observer.observe(viewportRef.current);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [perView]);

  const maxIndex = Math.max(0, cards.length - perView);
  const current = Math.min(index, maxIndex);

  useEffect(() => {
    if (index > maxIndex) setIndex(maxIndex);
  }, [index, maxIndex]);

  const go = (direction: 1 | -1) => {
    setIndex((value) => Math.max(0, Math.min(maxIndex, value + direction)));
  };

  return (
    <div className={styles.projectsCarousel}>
      <div className={styles.projectsControls} dir="ltr">
        <button
          type="button"
          onClick={() => go(1)}
          disabled={current >= maxIndex}
          aria-label="التالي"
          className={styles.projectNavBtn}
        >
          <span aria-hidden>←</span>
        </button>
        <button
          type="button"
          onClick={() => go(-1)}
          disabled={current <= 0}
          aria-label="السابق"
          className={styles.projectNavBtn}
        >
          <span aria-hidden>→</span>
        </button>
      </div>

      <div ref={viewportRef} className={styles.projectsViewport}>
        <div
          ref={trackRef}
          className={styles.projectsTrack}
          style={{ transform: `translateX(${current * step}px)` }}
        >
          {cards.map((card) => (
            <article key={card.id} className={styles.projectCard} dir="rtl">
              <img
                src={card.src}
                alt={card.title}
                width={card.width}
                height={card.height}
                className={styles.cardImage}
                loading="lazy"
              />
              <h3 className={`${styles.cardTitle} ${card.id === "knpc" ? styles.cardTitleCompact : ""}`}>
                {withLatin(card.title)}
                {card.titleSmall && <> <span className={styles.cardSmall}>{card.titleSmall}</span></>}
              </h3>
              <p className={styles.cardDetails}>
                {card.scope ? (
                  <>نطاق الأعمال: {withLatin(card.scope, true)} | </>
                ) : (
                  <>المالك: {withLatin(card.owner ?? "", true)} | </>
                )}
                المنطقة: {card.area} | الحالة: {card.status}
              </p>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
