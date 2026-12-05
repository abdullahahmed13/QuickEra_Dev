"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import ar from "@/messages/ar.json";
import en from "@/messages/en.json";

export default function NotFound() {
  const params = useParams<{ locale?: string }>();
  const locale = params?.locale === "en" ? "en" : "ar";
  const dict = locale === "en" ? en : ar;
  return (
    <section className="section-dark flex min-h-[70svh] items-center bg-ink py-24 text-beige">
      <div className="wrap">
        <p className="display-1 text-olive">{dict.notFound.code}</p>
        <h1 className="display-2 mt-4 max-w-2xl">{dict.notFound.title}</h1>
        <p className="lead mt-5 max-w-xl text-beige/70">{dict.notFound.body}</p>
        <Link href={`/${locale}`} className="mt-8 inline-flex min-h-12 items-center gap-3 bg-gold px-6 py-3 text-[0.8125rem] font-medium text-ink hover:bg-ink hover:text-beige">
          {dict.notFound.back} <span aria-hidden className="rtl-flip-inline">→</span>
        </Link>
      </div>
    </section>
  );
}
