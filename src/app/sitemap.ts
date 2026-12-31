import type { MetadataRoute } from "next";
import { products } from "@/data/products";
import { navigation, regions } from "@/data/site";
import { siteOrigin } from "@/lib/metadata";

// Keep candidate URLs available for local checks only.
export function sitemapCandidates(): MetadataRoute.Sitemap {
  return ["/", "/ai-agents/", ...navigation.map(({ href }) => href), ...Object.keys(regions).map((region) => `/${region}/`), ...products.map(({ slug }) => `/products/${slug}/`)]
    .map((path) => ({ url: new URL(path, siteOrigin).href }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [];
}
