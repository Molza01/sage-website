import { Closing, Eyebrow, PageHero } from "@/components/site-ui";
import { assessmentClosing, assessmentIntro, indicativeTimeline, methodologyIntro } from "@/content/site";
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
