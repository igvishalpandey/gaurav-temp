import type { MetadataRoute } from "next";
import { siteOrigin } from "@/lib/metadata";

export default function robots(): MetadataRoute.Robots {
  return process.env.SITE_URL
    ? { rules: { userAgent: "*", allow: "/" }, sitemap: new URL("/sitemap.xml", siteOrigin).href }
    : { rules: { userAgent: "*", disallow: "/" } };
}
