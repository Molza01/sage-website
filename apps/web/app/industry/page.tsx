import { Closing, Eyebrow, PageHero, Photo, TextLink } from "@/components/site-ui";
import { industries, industryIntro } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Industries & Leadership Hiring",
  "Explore Sage Partners’ executive search capabilities in manufacturing, financial services, technology and professional services.",
  "/industry",
);

export default function Industry() {
  return (
    <>
      <PageHero label="Industry" path="/industry" eyebrow="Industry expertise" intro={industryIntro}
        title={<><span className="headline-line">Deep sector understanding.</span>{" "}<span className="headline-line">Wider talent perspective.</span></>} />
      <div className="wrap industry-index" aria-label="Jump to a sector">
        {industries.map(({ id, name }) => <a key={id} href={`#${id}`}>{name}</a>)}
      </div>
      <div className="wrap industry-sectors">
        {industries.map(({ id, name, photo, copy }) => (
          <section className="industry-section editorial-split" id={id} key={id}>
            <div className="sector-image" data-image-reveal>
              <div data-parallax><Photo photo={photo} sizes="(min-width: 1200px) 670px, (min-width: 760px) 55vw, 92vw" /></div>
            </div>
            <div className="sector-copy" data-reveal>
              <Eyebrow>Sector expertise</Eyebrow><h2>{name}</h2><p>{copy}</p>
              <TextLink href="/contact">Discuss a Mandate</TextLink>
            </div>
          </section>
        ))}
      </div>
      <Closing />
    </>
  );
}
