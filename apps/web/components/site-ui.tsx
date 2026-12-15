import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import { navigation, services } from "@/content/site";
import { structuredBreadcrumbs } from "@/lib/seo";

export function Photo({ photo, sizes, className = "", priority = false, decorative = false }: {
  photo: { src: string; alt: string }; sizes: string; className?: string; priority?: boolean; decorative?: boolean;
}) {
  return (
    <div className={`photo ${className}`}>
      <Image src={photo.src} alt={decorative ? "" : photo.alt} fill sizes={sizes} preload={priority}
        fetchPriority={priority ? undefined : "low"} />
    </div>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="eyebrow">{children}</p>;
}

export function Action({ href, children, variant = "gold", down = false }: {
  href: string; children: ReactNode; variant?: "gold" | "outline" | "dark"; down?: boolean;
}) {
  const Icon = down ? ArrowDown : ArrowUpRight;
  return <Link href={href} prefetch={false} className={`button button--${variant}`}>{children}<Icon size={17} aria-hidden="true" /></Link>;
}

export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return <Link href={href} prefetch={false} className="text-link">{children}<ArrowRight size={18} aria-hidden="true" /></Link>;
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export function Breadcrumb({ label, path }: { label: string; path: string }) {
  const schema = structuredBreadcrumbs(label, path);
  return (
    <>
      {schema && <JsonLd data={schema} />}
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <ol><li><Link href="/">Home</Link></li><li><ChevronRight size={13} aria-hidden="true" /><span aria-current="page">{label}</span></li></ol>
      </nav>
    </>
  );
}

export function PageHero({ label, path, eyebrow, title, intro, photo, artwork }: {
  label: string; path: string; eyebrow?: string; title: ReactNode; intro?: string; photo?: { src: string; alt: string }; artwork?: ReactNode;
}) {
  return (
    <section className={`page-hero${photo ? " page-hero--photo" : ""}${artwork ? " page-hero--framework" : ""}`}>
      {photo && <Photo photo={photo} sizes="100vw" className="page-hero-media" priority />}
      {artwork}
      <div className="wrap page-hero-content">
        <Breadcrumb label={label} path={path} />
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <h1>{title}</h1>
        {intro && <p className="page-intro">{intro}</p>}
      </div>
    </section>
  );
}

export function Closing({ title = "The next chapter of your business begins with the right leadership." }: { title?: ReactNode }) {
  return (
    <section className="closing dark-panel">
      <div className="wrap closing-inner">
        <div data-reveal><Eyebrow>Discuss a mandate</Eyebrow><h2>{title}</h2></div>
        <Action href="/contact">Start a Conversation</Action>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <Link href="/" aria-label="Sage Partners, home">
            <Image src="/images/logo-gold.webp" alt="" width={108} height={108} unoptimized />
          </Link>
          <p>Wisdom Behind People.</p>
        </div>
        <div>
          <h2>Explore</h2>
          <ul>{navigation.map(({ href, label }) => <li key={href}><Link href={href}>{label}</Link></li>)}</ul>
        </div>
        <div>
          <h2>Expertise</h2>
          <ul>{services.map(({ id, name }) => <li key={id}><Link href={`/about#${id}`}>{name}</Link></li>)}</ul>
        </div>
        <div className="footer-enquiries">
          <h2>Enquiries</h2>
          <p>Confidential conversations about your next leadership mandate.</p>
          <TextLink href="/contact">Get in touch</TextLink>
        </div>
      </div>
      <div className="wrap footer-base">
        <span>© {new Date().getFullYear()} Sage Partners</span><Link href="/privacy-policy">Privacy Policy</Link>
      </div>
    </footer>
  );
}
