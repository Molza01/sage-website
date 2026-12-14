import type { MetadataRoute } from "next";
import { indexing, siteUrl } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/"] },
    sitemap: indexing && siteUrl ? `${siteUrl}/sitemap.xml` : undefined,
  };
}
