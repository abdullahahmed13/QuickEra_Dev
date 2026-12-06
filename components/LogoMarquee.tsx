"use client";

import { useState } from "react";
import SiteImage from "./SiteImage";
import { groupClients } from "@/lib/group";

export default function LogoMarquee({ label, pauseLabel, playLabel }: { label: string; pauseLabel: string; playLabel: string }) {
  const [paused, setPaused] = useState(false);

  return (
    <section className="section-dark overflow-hidden border-y border-beige/15 bg-ink py-8 text-beige">
      <div className="wrap flex items-center gap-4">
        <span aria-hidden className="h-px w-10 bg-gold" />
        <p className="eyebrow text-beige/55">{label}</p>
        <button
          type="button"
          onClick={() => setPaused((value) => !value)}
          aria-pressed={paused}
          className="ms-auto inline-flex min-h-9 items-center border border-beige/25 px-3 text-[0.65rem] font-medium uppercase tracking-[0.08em] text-beige/70 transition-colors hover:border-beige hover:text-beige"
        >
          {paused ? playLabel : pauseLabel}
        </button>
      </div>
      <div className="logo-marquee mt-6" dir="ltr">
        <div className={`marquee-track flex w-max ${paused ? "is-paused" : ""}`}>
          {[0, 1].map((group) => (
            <div key={group} className="flex shrink-0 items-center gap-4 pe-4" aria-hidden={group === 1}>
              {groupClients.map((client) => (
                <div key={`${client.name}-${group}`} className="flex h-14 w-32 shrink-0 items-center justify-center bg-grey/95 px-4 py-2.5">
                  <SiteImage
                    src={client.src}
                    alt={group === 0 ? client.name : ""}
                    fit="contain"
                    className="h-full w-full !bg-transparent opacity-90"
                    sizes="128px"
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
