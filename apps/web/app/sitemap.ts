import type { MetadataRoute } from "next";
import { navigation } from "@/content/site";
import { indexing, siteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!indexing || !siteUrl) return [];
  return navigation.map(({ href }) => ({ url: new URL(href, siteUrl).href }));
}
