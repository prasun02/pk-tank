import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/content/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/admin/*", "/api/*"],
      },
    ],
    sitemap: `${SITE_CONFIG.primarySiteUrl}/sitemap.xml`,
    host: SITE_CONFIG.primarySiteUrl,
  };
}
