import { Closing, Eyebrow, PageHero } from "@/components/site-ui";
import { assessmentClosing, assessmentIntro, indicativeTimeline, methodology, methodologyIntro, strategy } from "@/content/site";
import { SageAssessment } from "@/features/sage-assessment";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "SAGE Executive Assessment & Search Methodology",
  "Explore the SAGE executive assessment framework, the Core, Comparable and Creative search strategy, and how Sage Partners runs a confidential search.",
  "/framework",
);

export default function Framework() {
  return (
    <>
      <PageHero label="Framework" path="/framework" eyebrow="Our approach" intro={methodologyIntro}
        artwork={
          <svg className="framework-hero-diagram" viewBox="0 0 550 550" aria-hidden="true" fill="none" stroke="currentColor">
            <circle cx="275" cy="275" r="254" /><circle cx="275" cy="275" r="218" /><circle cx="275" cy="275" r="178" />
            <path d="M3 275h544M275 3v544m-174-446 348 348m0-348L101 449" strokeDasharray="3 5" />
            <path d="m275 85 190 190-190 190L85 275zM275 174l101 101-101 101-101-101z" />
            <circle cx="275" cy="275" r="5" fill="currentColor" />
          </svg>
        }
        title={<><span>The right questions.</span>{" "}<span>The wider perspective.</span>{" "}<span>The deeper assessment.</span></>} />

      <section className="section assessment-section dark-panel" id="sage-assessment">
        <div className="wrap">
          <div className="section-header section-header--intro">
            <div data-reveal><Eyebrow>Executive assessment</Eyebrow><h2>Looking beyond the résumé.</h2></div>
            <p className="section-intro">{assessmentIntro}</p>
          </div>
          <SageAssessment />
          <p className="framework-note">{assessmentClosing}</p>
        </div>
      </section>

      <section className="section strategy-section">
        <div className="wrap">
          <div className="section-header" data-reveal><Eyebrow>Search strategy</Eyebrow><h2>Three ways to find the right leader.</h2></div>
          <div className="strategy-layout">
            <svg viewBox="0 0 360 280" aria-hidden="true" className="strategy-diagram">
              <path d="M180 25 43 247h274zM180 75l-82 138h164zM180 25v132M43 247l137-90 137 90" />
              <circle cx="180" cy="25" r="14" /><circle cx="43" cy="247" r="14" /><circle cx="317" cy="247" r="14" />
              <circle cx="180" cy="157" r="21" />
              <text x="180" y="162" textAnchor="middle">3C</text>
            </svg>
            <div className="strategy-list">
              {strategy.map(([name, text]) => <details key={name} open><summary>{name}</summary><p>{text}</p></details>)}
            </div>
          </div>
        </div>
      </section>

      <section className="section methodology-section">
        <div className="wrap">
          <div className="section-header" data-reveal><Eyebrow>Our methodology</Eyebrow><h2>From research to integration.</h2></div>
          <ol className="methodology-track">
            {methodology.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}
          </ol>
          <div className="methodology-progress" aria-hidden="true" />
        </div>
      </section>

      {process.env.SHOW_INDICATIVE_TIMELINE === "true" && (
        <section className="section timeline-preview">
          <div className="wrap">
            <div className="section-header"><Eyebrow>Indicative search timeline</Eyebrow><h2>From research to candidate presentation.</h2>
              <p>Candidate presentation typically precedes client interviews, decision-making and final hiring closure. The pace depends on the mandate and stakeholder availability.</p>
            </div>
            <ol>{indicativeTimeline.map((stage, index) => <li key={stage}><span>Week {index + 1}</span>{stage}</li>)}</ol>
          </div>
        </section>
      )}
      <Closing />
    </>
  );
}
