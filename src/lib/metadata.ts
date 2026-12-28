import type { Metadata } from "next";
import { brand } from "@/data/site";

export const siteOrigin = new URL(process.env.SITE_URL ?? "http://localhost:3000");

export function pageMetadata(title: string, description: string, path: string, index = true): Metadata {
  return {
    title: path === "/" ? { absolute: `${title} | ${brand}` } : title,
    description,
    alternates: { canonical: path },
    openGraph: { title: `${title} | ${brand}`, description, url: path, type: "website", siteName: brand },
    twitter: { card: "summary_large_image", title: `${title} | ${brand}`, description },
    robots: { index: index && Boolean(process.env.SITE_URL), follow: Boolean(process.env.SITE_URL) },
  };
}
