import type { MetadataRoute } from "next";
import { config, SITE_URL } from "@/lib/config";
import { enabledLocales } from "@/lib/locale";
import { articles } from "@/lib/media";
import { projects } from "@/lib/projects";

const basePaths = [
  ...(config.homeEnabled ? [""] : []),
  "/our-story",
  "/experience",
  "/foundation",
  "/projects",
  "/e-services",
  "/media",
  "/contact",
  "/register",
  "/privacy",
  "/terms",
  ...projects.map((p) => `/projects/${p.slug}`),
  ...articles.map((a) => `/media/${a.slug}`),
];

const paths = basePaths.filter((path) => path !== "/e-services" || config.eservicesEnabled);

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-01T00:00:00+03:00");
  return paths.flatMap((path) =>
    enabledLocales.map((locale) => ({
      url: `${SITE_URL}/${locale}${path}`,
      lastModified,
      changeFrequency: path === "" ? ("weekly" as const) : ("monthly" as const),
      priority: path === "" ? 1 : path.startsWith("/projects/") ? 0.9 : 0.7,
      alternates: {
        languages: {
          "ar-EG": `${SITE_URL}/ar${path}`,
          ...(config.englishEnabled ? { "en-EG": `${SITE_URL}/en${path}` } : {}),
          "x-default": `${SITE_URL}/ar${path}`,
        },
      },
    })),
  );
}
