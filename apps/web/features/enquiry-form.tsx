"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { useForm, type FieldPath } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { enquirySchema, serviceOptions, type Enquiry, type EnquiryInput } from "@sage/shared";

const fields = [
  { name: "fullName", label: "Full name", type: "text", autoComplete: "name", required: true, max: 100 },
  { name: "email", label: "Work email", type: "email", autoComplete: "email", required: true, max: 254 },
  { name: "phone", label: "Phone number", type: "tel", autoComplete: "tel", required: false, max: 32 },
  { name: "organization", label: "Organization", type: "text", autoComplete: "organization", required: true, max: 150 },
  { name: "designation", label: "Designation", type: "text", autoComplete: "organization-title", required: false, max: 100 },
] as const;

const configuredEndpoint = process.env.NEXT_PUBLIC_ENQUIRY_URL?.trim();
const hasSameOriginProxy =
  process.env.NEXT_PUBLIC_ENQUIRY_PROXY_ENABLED === "true" || process.env.NODE_ENV === "development";
const endpoint = configuredEndpoint || (hasSameOriginProxy ? "/api/enquiries" : "");
const REQUEST_TIMEOUT_MS = 60_000;

export function EnquiryForm() {
  const [received, setReceived] = useState(false);
  const result = useRef<HTMLDivElement>(null);
  const submission = useRef<{ key: string; body: string } | null>(null);
  const {
    register, handleSubmit, setValue, setFocus, setError, clearErrors, reset,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryInput, unknown, Enquiry>({
    resolver: zodResolver(enquirySchema),
    defaultValues: { phone: "", designation: "", consent: false, companyWebsite: "" },
  });

  useEffect(() => {
    const service = serviceOptions.find((name) => name === new URLSearchParams(window.location.search).get("service"));
    if (service) setValue("service", service);
  }, [setValue]);

  useEffect(() => {
    if (received) result.current?.focus();
  }, [received]);

  async function onSubmit(values: Enquiry) {
    clearErrors("root");
    if (!endpoint) {
      setError("root", { message: "Enquiry submission is temporarily unavailable. Please try again later." });
      return;
    }
    const body = JSON.stringify(values);
    try {
      if (submission.current?.body !== body) submission.current = { key: crypto.randomUUID(), body };
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Idempotency-Key": submission.current.key },
        body,
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
        credentials: "omit",
      });
      const payload = await response.json().catch(() => null);
      if (!response.ok || payload?.status !== "received") {
        const fieldNames: FieldPath<EnquiryInput>[] = [...fields.map(({ name }) => name), "service", "message", "consent"];
        const invalid = fieldNames.filter((name) => typeof payload?.fieldErrors?.[name] === "string");
        invalid.forEach((name) => setError(name, { message: payload.fieldErrors[name] }));
        if (typeof payload?.error === "string") {
          setError("root", { message: payload.error });
        } else {
          setError("root", { message: "We could not confirm receipt. Please try submitting again." });
        }
        if (invalid[0]) setFocus(invalid[0]);
        return;
      }
      submission.current = null;
      reset();
      setReceived(true);
    } catch (error) {
      if (error instanceof Error && error.name === "TimeoutError") {
        setError("root", { message: "The server took too long to confirm receipt. Please try submitting again." });
        return;
      }
      setError("root", { message: "We could not confirm receipt. Check your connection and try again." });
    }
  }

  if (received) {
    return (
      <div className="form-success" ref={result} tabIndex={-1} role="status">
        <CheckCircle2 size={30} aria-hidden="true" />
        <h3>Enquiry received.</h3>
        <p>Thank you for sharing your leadership requirements with Sage Partners.</p>
        <button type="button" className="text-link" onClick={() => { setReceived(false); requestAnimationFrame(() => setFocus("fullName")); }}>Send another enquiry</button>
      </div>
    );
  }

  return (
    <form className="enquiry-form" method="post" onSubmit={(event) => void handleSubmit(onSubmit)(event)} noValidate aria-busy={isSubmitting}>
      <noscript><p>Enable JavaScript to submit this form.</p></noscript>
      <div className="form-grid">
        {fields.map(({ name, label, type, autoComplete, required, max }) => (
          <div className="field" key={name}>
            <label htmlFor={name}>{label}<span>{required ? "Required" : "Optional"}</span></label>
            <input id={name} type={type} autoComplete={autoComplete} maxLength={max} required={required}
              aria-invalid={Boolean(errors[name])} aria-describedby={errors[name] ? `${name}-error` : undefined} {...register(name)} />
            {errors[name] && <p className="field-error" id={`${name}-error`}>{errors[name].message}</p>}
          </div>
        ))}
        <div className="field">
          <label htmlFor="service">Service of interest<span>Required</span></label>
          <select id="service" required defaultValue="" aria-invalid={Boolean(errors.service)}
            aria-describedby={errors.service ? "service-error" : undefined} {...register("service")}>
            <option value="" disabled>Select a service</option>
            {serviceOptions.map((name) => <option key={name} value={name}>{name}</option>)}
          </select>
          {errors.service && <p className="field-error" id="service-error">{errors.service.message}</p>}
        </div>
        <div className="field field--full">
          <label htmlFor="message">How can we help?<span>Required</span></label>
          <textarea id="message" rows={5} maxLength={2500} minLength={10} required aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "message-error" : undefined} {...register("message")} />
          {errors.message && <p className="field-error" id="message-error">{errors.message.message}</p>}
        </div>
        <div hidden>
          <label htmlFor="company-website">Company website</label>
          <input id="company-website" tabIndex={-1} autoComplete="off" maxLength={200} {...register("companyWebsite")} />
        </div>
      </div>
      <div className="consent">
        <input id="consent" type="checkbox" required aria-invalid={Boolean(errors.consent)}
          aria-describedby={errors.consent ? "consent-error" : undefined} {...register("consent")} />
        <div>
          <label htmlFor="consent">I consent to Sage Partners using my details to respond to this enquiry. Required.</label>
          <Link href="/privacy-policy" target="_blank" rel="noopener noreferrer">Read the privacy notice<span className="sr-only"> (opens in a new tab)</span></Link>
        </div>
      </div>
      {errors.consent && <p className="field-error" id="consent-error">{errors.consent.message}</p>}
      {errors.root && <p className="form-error" role="alert">{errors.root.message}</p>}
      <button className="button button--dark" type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Sending enquiry…" : "Send confidential enquiry"}<ArrowUpRight size={17} aria-hidden="true" />
      </button>
    </form>
  );
}
