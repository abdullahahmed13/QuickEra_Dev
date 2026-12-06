import type { Metadata } from "next";
import { localeParams, resolvePage } from "@/lib/page";
import { pageMetadata } from "@/lib/seo";

export const generateStaticParams = localeParams;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale, dict } = await resolvePage(params);
  return pageMetadata({ locale, path: "/privacy", title: dict.legal.privacy.title, description: dict.legal.privacy.body[0] });
}

export default async function PrivacyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { dict } = await resolvePage(params);
  const page = dict.legal.privacy;
  return (
    <section className="bg-grey py-28 sm:py-32">
      <div className="wrap max-w-3xl">
        <p className="eyebrow text-ink/75">{dict.common.footer.legal}</p>
        <h1 className="display-1 mt-4 text-burgundy">{page.title}</h1>
        <p className="mt-3 text-[0.8rem] text-ink/75">{page.updated}</p>
        <div className="mt-10 space-y-5">
          {page.body.map((p, i) => <p key={i} className="body-copy text-ink/75">{p}</p>)}
        </div>
      </div>
    </section>
  );
}
