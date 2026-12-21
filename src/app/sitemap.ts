import type { MetadataRoute } from "next";
import { products } from "@/data/products";
import { navigation, regions } from "@/data/site";
import { siteOrigin } from "@/lib/metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!process.env.SITE_URL) return [];
  return ["/", "/ai-agents/", ...navigation.map(({ href }) => href), ...Object.keys(regions).map((region) => `/${region}/`), ...products.map(({ slug }) => `/products/${slug}/`)]
    .map((path) => ({ url: new URL(path, siteOrigin).href }));
}
