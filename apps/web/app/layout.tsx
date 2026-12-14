import localFont from "next/font/local";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Header } from "@/components/header";
import { Footer, JsonLd } from "@/components/site-ui";
import { MotionRuntime } from "@/features/motion-runtime";
import { indexing, siteUrl } from "@/lib/seo";
import "@/styles/globals.css";

const inter = localFont({
  src: "../styles/fonts/inter.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl ?? "http://localhost:3000"),
  title: { default: "Sage Partners", template: "%s | Sage Partners" },
  robots: { index: Boolean(indexing), follow: Boolean(indexing) },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" className={inter.variable}>
      <body>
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
