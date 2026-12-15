import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Action, Closing, Eyebrow, Photo, TextLink } from "@/components/site-ui";
import { Capabilities, MediaPreview } from "@/components/editorial-sections";
import { challenges, expertiseIntro, industries, philosophy, photos, proposition } from "@/content/site";
import { Expertise } from "@/features/expertise";
import { PhilosophyMap } from "@/features/philosophy-map";
import { SageAssessment } from "@/features/sage-assessment";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Executive Search Firm in India",
  "Sage Partners is a boutique executive search firm in India for strategic leadership hiring, board searches and leadership talent mapping.",
  "/",
);

export default function Home() {
  return (
    <>
      <link rel="preload" as="image" href={photos.hero.mobileSrc} media="(max-width: 759px)" fetchPriority="high" />
      <link rel="preload" as="image" href={photos.hero.src} media="(min-width: 760px)" fetchPriority="high" />
      <section className="home-hero">
        <picture className="home-hero-media">
          <source media="(max-width: 759px)" srcSet={photos.hero.mobileSrc} />
          <img src={photos.hero.src} alt={photos.hero.alt} width={1672} height={941} fetchPriority="high" />
        </picture>
        <div className="wrap hero-layout">
          <div className="hero-copy">
            <Eyebrow>Strategic Leadership Search</Eyebrow>
            <h1><span>Leadership that aligns.</span>{" "}<span>Performance that endures.</span></h1>
            <p>{proposition}</p>
            <div className="hero-actions">
              <Action href="/contact">Discuss a Mandate</Action>
              <Action href="/framework" variant="outline">Explore Our Approach</Action>
            </div>
          </div>
          <a href="#business-challenges" className="hero-scroll"><ArrowDown size={15} aria-hidden="true" /> Scroll to explore</a>
        </div>
      </section>

      <section className="section challenges-section" id="business-challenges">
        <div className="wrap editorial-split">
          <div className="split-copy" data-reveal>
            <Eyebrow>The business behind the brief</Eyebrow>
            <h2>Every Leadership Mandate Begins with a Business Challenge</h2>
            <div className="prose">{challenges.map((text) => <p key={text}>{text}</p>)}</div>
            <ul className="challenge-terms"><li>Growth</li><li>Transformation</li><li>Performance challenges</li></ul>
          </div>
          <div className="editorial-frame" data-image-reveal>
            <Photo photo={photos.discussion} className="challenge-photo" sizes="(min-width: 1200px) 550px, (min-width: 760px) 45vw, 90vw" />
          </div>
        </div>
      </section>

      <section className="section philosophy-section dark-panel">
        <div className="wrap philosophy-layout">
          <div data-reveal>
            <Eyebrow>Our philosophy</Eyebrow>
            <h2>Where the Heart meets the Mind.</h2>
            <div className="prose">{philosophy.map((text) => <p key={text}>{text}</p>)}</div>
            <TextLink href="/about#heart-and-mind">Discover the Heart &amp; Mind philosophy</TextLink>
          </div>
          <PhilosophyMap />
        </div>
      </section>

      <section className="section expertise-section">
        <div className="wrap">
          <div className="section-header section-header--split">
            <div data-reveal><Eyebrow>Our expertise</Eyebrow><h2>Finding leadership for what comes next.</h2></div>
            <p>{expertiseIntro}</p>
          </div>
          <Expertise />
          <div className="section-end"><TextLink href="/about#expertise">Explore Our Expertise</TextLink></div>
        </div>
      </section>

      <section className="section assessment-section dark-panel">
        <div className="wrap">
          <div className="section-header section-header--split">
            <div data-reveal><Eyebrow>The SAGE framework</Eyebrow><h2>Looking beyond the résumé.</h2></div>
            <TextLink href="/framework">Explore the Framework</TextLink>
          </div>
          <SageAssessment compact />
        </div>
      </section>

      <section className="section industries-preview">
        <div className="wrap">
          <div className="section-header section-header--split">
            <div data-reveal><Eyebrow>Industry expertise</Eyebrow><h2><span className="headline-line">Deep sector understanding.</span>{" "}<span className="headline-line">Wider talent perspective.</span></h2></div>
            <TextLink href="/industry">Explore Industries</TextLink>
          </div>
          <div className="industry-mosaic">
            {industries.map(({ id, name, photo }) => (
              <Link href={`/industry#${id}`} className="industry-tile" key={id} data-image-reveal>
                <Photo photo={photo} sizes="(min-width: 1200px) 650px, (min-width: 760px) 52vw, 92vw" decorative />
                <h3>{name}</h3><ArrowUpRight size={21} aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Capabilities />
      <MediaPreview />
      <Closing />
    </>
  );
}
