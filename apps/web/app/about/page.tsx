import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Capabilities } from "@/components/editorial-sections";
import { Closing, Eyebrow, JsonLd, PageHero, Photo } from "@/components/site-ui";
import { aboutCopy, alignments, expertiseIntro, philosophyClosing, photos, services } from "@/content/site";
import { pageMetadata, siteUrl } from "@/lib/seo";

export const metadata = pageMetadata(
  "About Our Boutique Executive Search Firm",
  "Meet Sage Partners and explore its Heart & Mind philosophy, CXO executive search, executive board search and leadership hiring services.",
  "/about",
);

export default function About() {
  return (
    <>
      <PageHero label="About" path="/about" eyebrow="About Sage Partners" photo={photos.board}
        title="We believe leadership is a business decision, not just a hiring decision." />
      <section className="section about-overview">
        <div className="wrap editorial-split editorial-split--text">
          <div data-reveal><Eyebrow>Who we are</Eyebrow><h2><span className="headline-line">A Boutique Executive Search Firm.</span>{" "}<span className="headline-line">A Strategic Leadership Partner.</span></h2></div>
          <div className="prose" data-reveal>{aboutCopy.map((text) => <p key={text}>{text}</p>)}</div>
        </div>
      </section>

      <section className="section dark-panel about-philosophy" id="heart-and-mind">
        <div className="wrap">
          <div className="section-header" data-reveal><Eyebrow>Our philosophy</Eyebrow><h2>Where the Heart meets the Mind.</h2></div>
          <div className="alignment-layout">
            {alignments.map(({ title, question, description, items }) => (
              <section key={title} className="alignment-panel" data-reveal>
                <Eyebrow>{title}</Eyebrow><h3>{question}</h3><p>{description}</p>
                <dl>{items.map(([label, text]) => <div key={label}><dt>{label}</dt><dd>{text}</dd></div>)}</dl>
              </section>
            ))}
          </div>
          <p className="philosophy-close">
            {philosophyClosing.split(/(?<=\.)\s+/).map((sentence) => (
              <span key={sentence} className="statement-line">{sentence}</span>
            ))}
          </p>
        </div>
      </section>

      <section className="section about-services" id="expertise">
        <div className="wrap">
          <div className="section-header section-header--split">
            <div data-reveal><Eyebrow>Our expertise</Eyebrow><h2>Finding leadership for what comes next.</h2></div>
            <p>{expertiseIntro}</p>
          </div>
          {services.map(({ id, name, headline, copy, label, scope, photo }, index) => (
            <article key={id} id={id} className="service-detail">
              <JsonLd data={{
                "@context": "https://schema.org", "@type": "Service", name, serviceType: name,
                description: copy.join(" "), areaServed: { "@type": "Country", name: "India" },
                provider: { "@type": "Organization", name: "Sage Partners", ...(siteUrl ? { "@id": `${siteUrl}/#organization` } : {}) },
                ...(siteUrl ? { url: `${siteUrl}/about#${id}` } : {}),
              }} />
              <Photo photo={photo} sizes="(min-width: 1100px) 425px, (min-width: 760px) 40vw, 90vw" className="service-detail-image" />
              <div className="service-detail-copy" data-reveal>
                <p className="row-index" aria-hidden="true">0{index + 1}</p>
                <h3>{name}</h3><p className="service-headline">{headline}</p>
                <div className="prose">{copy.map((text) => <p key={text}>{text}</p>)}</div>
                <h4>{label}</h4><ul className="scope-list">{scope.map((item) => <li key={item}>{item}</li>)}</ul>
                <Link className="text-link" href={`/contact?service=${encodeURIComponent(name)}`}>Discuss this service <ArrowUpRight size={17} aria-hidden="true" /></Link>
              </div>
            </article>
          ))}
        </div>
      </section>
      <Capabilities />
      <Closing />
    </>
  );
}
