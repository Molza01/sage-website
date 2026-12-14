import type { Metadata } from "next";
import { Action, Eyebrow } from "@/components/site-ui";

export const metadata: Metadata = { title: "Page not found", robots: { index: false, follow: false } };

export default function NotFound() {
  return (
    <section className="section not-found">
      <div className="wrap">
        <Eyebrow>404</Eyebrow>
        <h1>Page not found.</h1>
        <p>Return to the homepage to continue exploring Sage Partners.</p>
        <Action href="/" variant="dark">Back to Home</Action>
      </div>
    </section>
  );
}
