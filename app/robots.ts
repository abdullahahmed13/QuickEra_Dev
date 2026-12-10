import type { MetadataRoute } from "next";
import { config, SITE_URL } from "@/lib/config";

export default function robots(): MetadataRoute.Robots {
  if (config.comingSoon) {
    return {
      rules: [{ userAgent: "*", disallow: "/" }],
    };
  }
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
