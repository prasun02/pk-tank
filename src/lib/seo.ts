import type { Metadata } from "next";
import { SITE_CONFIG } from "@/content/site";

export function publicPageMetadata(input: { title: string; description: string; alternates: { canonical: string } }): Metadata {
  const url = new URL(input.alternates.canonical, SITE_CONFIG.primarySiteUrl).toString();
  return {
    ...input,
    openGraph: { type: "website", url, siteName: SITE_CONFIG.brandName, title: input.title, description: input.description, images: [{ url: SITE_CONFIG.ogImage, width: 1200, height: 630, alt: "PK-TANK technology services" }] },
    twitter: { card: "summary_large_image", title: input.title, description: input.description, images: [SITE_CONFIG.ogImage] },
  };
}
