import localFont from "next/font/local";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Header } from "@/components/header";
import { Footer, JsonLd } from "@/components/site-ui";
import { MotionRuntime } from "@/features/motion-runtime";
import { indexing, siteUrl } from "@/lib/seo";
import "@/styles/globals.css";

const manrope = localFont({ src: "../styles/fonts/manrope.woff2", variable: "--font-manrope", display: "swap", weight: "200 800" });
const cormorant = localFont({
  src: [
    { path: "../styles/fonts/cormorant.woff2", weight: "300 700", style: "normal" },
    { path: "../styles/fonts/cormorant-italic.woff2", weight: "300 700", style: "italic" },
  ],
  variable: "--font-cormorant", display: "swap", adjustFontFallback: "Times New Roman",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl ?? "http://localhost:3000"),
  title: { default: "Sage Partners", template: "%s | Sage Partners" },
  robots: { index: Boolean(indexing), follow: Boolean(indexing) },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN">
      <body className={`${manrope.variable} ${cormorant.variable}`}>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <JsonLd data={{
          "@context": "https://schema.org", "@type": "Organization", name: "Sage Partners",
          slogan: "Wisdom Behind People.", ...(siteUrl ? { "@id": `${siteUrl}/#organization`, url: siteUrl, logo: `${siteUrl}/images/logo-black.webp` } : {}),
        }} />
        <Header />
        <main id="main-content" tabIndex={-1}>{children}</main>
        <Footer />
        <MotionRuntime />
      </body>
    </html>
  );
}
