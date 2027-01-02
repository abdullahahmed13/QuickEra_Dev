"use client";

import { useEffect, useState } from "react";
import { config } from "@/lib/config";
import type { Dictionary } from "@/lib/dictionary";
import type { Locale } from "@/lib/locale";
import TrackedLink from "./TrackedLink";
import styles from "./ProjectSpreads.module.css";

export default function MobileProjectBar({
  locale,
  dict,
  projectSlug,
}: {
  locale: Locale;
  dict: Dictionary;
  projectSlug: string;
}) {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const cta = document.querySelector(".closing-cta");
    if (!cta) return;
    const observer = new IntersectionObserver(
      ([entry]) => setHidden(entry.isIntersecting),
      { threshold: 0.08 },
    );
    observer.observe(cta);
    return () => observer.disconnect();
  }, []);

  return (
    <div className={`${styles.mobileBar} ${hidden ? styles.mobileBarHidden : ""}`}>
      <div className={styles.mobileBarInner}>
        <TrackedLink
          href={config.phoneHref}
          event="call_click"
          project={projectSlug}
          locale={locale}
          className={styles.mobileCall}
        >
          {dict.common.call}
        </TrackedLink>
        <a href="#enquire" className={styles.mobileEnquire}>{dict.projects.subnavEnquire}</a>
      </div>
    </div>
  );
}
