import { ShieldCheck } from "lucide-react";
import { Breadcrumb, Eyebrow } from "@/components/site-ui";
import { EnquiryForm } from "@/features/enquiry-form";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Contact Us for Executive Search",
  "Discuss your next executive search or strategic leadership hiring mandate with Sage Partners through our confidential enquiry form.",
  "/contact",
);

export default function Contact() {
  return (
    <section className="contact-shell">
      <div className="wrap">
        <Breadcrumb label="Contact Us" path="/contact" />
        <div className="contact-layout">
          <div className="contact-intro">
            <Eyebrow>Contact Sage Partners</Eyebrow>
            <h1>Let’s talk about your next leadership mandate.</h1>
            <p>Share what your business needs to achieve and where leadership can make a difference.</p>
            <div className="contact-note"><ShieldCheck size={23} strokeWidth={1.5} aria-hidden="true" /><span>Confidential business enquiries</span></div>
          </div>
          <section id="enquiry-form" className="contact-panel" aria-labelledby="form-title" tabIndex={-1}>
            <h2 id="form-title">Start a conversation.</h2>
            <EnquiryForm />
          </section>
        </div>
      </div>
    </section>
  );
}
