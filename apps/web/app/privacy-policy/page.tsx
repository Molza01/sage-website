import Link from "next/link";
import { PageHero } from "@/components/site-ui";
import { pageMetadata } from "@/lib/seo";

const approved = process.env.PRIVACY_POLICY_APPROVED === "true";

export const metadata = pageMetadata(
  "Privacy Policy",
  "How Sage Partners handles information submitted through its business enquiry form.",
  "/privacy-policy",
  approved,
);

export default function PrivacyPolicy() {
  return (
    <>
      <PageHero label="Privacy Policy" path="/privacy-policy" title="Privacy Policy" />
      <div className="wrap legal-copy">
        {!approved && <p className="approval-notice"><strong>Draft for client and legal approval.</strong> For preview review only.</p>}
        <section>
          <h2>Information you provide</h2>
          <p>The enquiry form asks for your name, work email, organization, service of interest, message and confirmation of consent. Phone number and designation are optional.</p>
        </section>
        <section>
          <h2>How we use the information</h2>
          <p>We use the information to review and respond to your enquiry. Authorized staff may access the submission. Service providers may process data to host the site, store submissions and route internal notifications.</p>
        </section>
        <section>
          <h2>Retention and requests</h2>
          <p>We retain enquiries for the period needed to respond and administer the relationship, subject to applicable obligations. Use our contact form to ask about access, correction, deletion or withdrawal of consent.</p>
          <p><Link className="text-link" href="/contact">Contact Sage Partners</Link></p>
        </section>
      </div>
    </>
  );
}
