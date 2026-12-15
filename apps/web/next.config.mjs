import { loadEnvFile } from "node:process";
import { fileURLToPath } from "node:url";

try {
  loadEnvFile(fileURLToPath(new URL("../../.env", import.meta.url)));
} catch (error) {
  if (error.code !== "ENOENT") throw error;
}

const preview = process.env.ALLOW_INDEXING !== "true" ||
  process.env.PRIVACY_POLICY_APPROVED !== "true" || !process.env.SITE_URL?.startsWith("https://");

const publicEnquiryUrl = process.env.NEXT_PUBLIC_ENQUIRY_URL?.trim() || "";
if (publicEnquiryUrl) {
  let parsed;
  try {
    parsed = new URL(publicEnquiryUrl);
  } catch {
    throw new Error("NEXT_PUBLIC_ENQUIRY_URL must be a valid HTTP(S) URL.");
  }
  if (!["http:", "https:"].includes(parsed.protocol)) {
    throw new Error("NEXT_PUBLIC_ENQUIRY_URL must use HTTP or HTTPS.");
  }
}

const proxyOrigin = process.env.API_PROXY_ORIGIN?.trim() || "";
const hasSameOriginProxy = Boolean(proxyOrigin || process.env.NODE_ENV === "development");
if (process.env.VERCEL === "1" && !publicEnquiryUrl && !proxyOrigin) {
  throw new Error("Vercel builds require NEXT_PUBLIC_ENQUIRY_URL or API_PROXY_ORIGIN to be configured.");
}

const nextConfig = {
  poweredByHeader: false,
  turbopack: { root: fileURLToPath(new URL("../../", import.meta.url)) },
  images: { formats: ["image/webp"], minimumCacheTTL: 604800 },
  env: {
    NEXT_PUBLIC_ENQUIRY_PROXY_ENABLED: hasSameOriginProxy ? "true" : "",
  },
  async rewrites() {
    const target = proxyOrigin || (process.env.NODE_ENV === "development" ? "http://127.0.0.1:4000" : "");
    if (!target) return [];
    const origin = new URL(target);
    if (!["http:", "https:"].includes(origin.protocol) || origin.origin !== target) {
      throw new Error("API_PROXY_ORIGIN must be an HTTP(S) origin without a trailing slash.");
    }
    return [{ source: "/api/:path*", destination: `${origin.origin}/api/:path*` }];
  },
  async headers() {
    return [{
      source: "/:path*",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "X-Frame-Options", value: "DENY" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ...(preview ? [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] : []),
      ],
    }];
  },
};

export default nextConfig;
