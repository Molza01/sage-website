import type { Metadata } from "next";

const suppliedOrigin = process.env.SITE_URL;
const configuredUrl = suppliedOrigin ? new URL(suppliedOrigin) : undefined;
if (configuredUrl && (configuredUrl.origin !== suppliedOrigin || !["http:", "https:"].includes(configuredUrl.protocol))) {
  throw new Error("SITE_URL must be an HTTP(S) origin without a trailing slash.");
}

export const siteUrl = configuredUrl?.origin;
export const indexing = process.env.ALLOW_INDEXING === "true" &&
  process.env.PRIVACY_POLICY_APPROVED === "true" && configuredUrl?.protocol === "https:";
const shareImage = { url: "/images/share.png", width: 1200, height: 630, alt: "Sage Partners. Wisdom Behind People." };

export function pageMetadata(title: string, description: string, path: string, index = true): Metadata {
  return {
    title,
    description,
    alternates: siteUrl ? { canonical: path } : undefined,
    robots: { index: Boolean(index && indexing), follow: Boolean(index && indexing) },
    openGraph: { type: "website", title, description, url: siteUrl ? path : undefined, locale: "en_IN", siteName: "Sage Partners", images: [shareImage] },
    twitter: { card: "summary_large_image", title, description, images: [shareImage.url] },
  };
}

export function structuredBreadcrumbs(name: string, path: string) {
  if (!siteUrl) return undefined;
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      { "@type": "ListItem", position: 2, name, item: new URL(path, siteUrl).href },
    ],
  };
}
