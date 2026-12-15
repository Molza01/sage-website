import type { Enquiry } from "@sage/shared";
import nodemailer from "nodemailer";
import { Resend } from "resend";
import { resolveEmailProvider, type ApiConfig } from "../config/env.js";

export type EnquiryNotification = Enquiry & {
  id: string;
  requestKey: string;
  submittedAt: Date;
};

export type Notifier = (enquiry: EnquiryNotification) => Promise<void>;

export const ENQUIRY_EMAIL_SUBJECT = "New Website Enquiry | Sage Partners";

const RESEND_TIMEOUT_MS = 10_000;

export function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function formatSubmissionDate(date: Date): string {
  const formatted = new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
    timeZone: "Asia/Kolkata",
  }).format(date);
  return `${formatted} IST`;
}

export function buildEnquiryEmail(enquiry: EnquiryNotification): {
  subject: string;
  html: string;
  text: string;
} {
  const submittedLabel = formatSubmissionDate(enquiry.submittedAt);
  const rows: Array<[label: string, value: string, isEmail?: boolean]> = [
    ["Full Name", enquiry.fullName],
    ["Email Address", enquiry.email, true],
    ...(enquiry.phone ? [["Phone Number", enquiry.phone] as [string, string]] : []),
    ["Organization", enquiry.organization],
    ...(enquiry.designation ? [["Designation", enquiry.designation] as [string, string]] : []),
    ["Service of Interest", enquiry.service],
    ["Submitted", submittedLabel],
    ["Reference ID", enquiry.id],
  ];

  const htmlRows = rows
    .map(([label, value, isEmail]) => {
      const safeLabel = escapeHtml(label);
      const safeValue = escapeHtml(value);
      const renderedValue = isEmail
        ? `<a href="mailto:${safeValue}" style="color:#74602c;text-decoration:underline;font-weight:500;">${safeValue}</a>`
        : safeValue;
      return `<tr>
        <td valign="top" style="width:165px;padding:11px 16px 11px 0;border-bottom:1px solid #e3ded0;font-size:12px;line-height:1.45;font-weight:600;letter-spacing:0.04em;text-transform:uppercase;color:#74602c;">${safeLabel}</td>
        <td valign="top" style="padding:11px 0;border-bottom:1px solid #e3ded0;font-size:14px;line-height:1.5;color:#151611;word-break:break-word;">${renderedValue}</td>
      </tr>`;
    })
    .join("");

  const safeMessageHtml = escapeHtml(enquiry.message).replaceAll("\n", "<br />");
  const safeSenderName = escapeHtml(enquiry.fullName);
  const safeEmail = escapeHtml(enquiry.email);

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1.0" />
  <title>${escapeHtml(ENQUIRY_EMAIL_SUBJECT)}</title>
</head>
<body style="margin:0;padding:0;background-color:#eeebe2;color:#151611;font-family:Inter,-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;">New leadership enquiry from ${safeSenderName} (${escapeHtml(enquiry.organization)}) regarding ${escapeHtml(enquiry.service)}.</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#eeebe2;padding:28px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;background-color:#ffffff;border:1px solid #d7d1c2;">
          <tr>
            <td style="background-color:#0b0b0b;padding:26px 28px;border-bottom:3px solid #c5a65a;">
              <p style="margin:0 0 6px 0;font-size:11px;line-height:1.3;font-weight:600;letter-spacing:0.14em;text-transform:uppercase;color:#c5a65a;">Sage Partners</p>
              <h1 style="margin:0;font-size:21px;line-height:1.25;font-weight:600;color:#f7f5ef;">New Website Enquiry</h1>
            </td>
          </tr>
          <tr>
            <td style="padding:26px 28px 12px 28px;">
              <p style="margin:0 0 18px 0;font-size:14px;line-height:1.6;color:#4a483f;">A confidential leadership enquiry has been submitted through the Sage Partners website. Reply directly to this email to respond to <strong style="color:#151611;">${safeSenderName}</strong> (${safeEmail}).</p>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-top:1px solid #d7d1c2;">
                ${htmlRows}
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding:14px 28px 26px 28px;">
              <p style="margin:0 0 8px 0;font-size:12px;line-height:1.4;font-weight:600;letter-spacing:0.04em;text-transform:uppercase;color:#74602c;">Enquiry Message</p>
              <div style="background-color:#f7f5ef;border-left:3px solid #c5a65a;padding:16px 18px;font-size:14px;line-height:1.65;color:#151611;">${safeMessageHtml}</div>
            </td>
          </tr>
          <tr>
            <td style="background-color:#f7f5ef;padding:16px 28px;border-top:1px solid #e3ded0;">
              <p style="margin:0;font-size:12px;line-height:1.5;color:#59574e;">This notification was generated automatically through the Sage Partners website.</p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  const textLines = [
    "SAGE PARTNERS — NEW WEBSITE ENQUIRY",
    "",
    ...rows.map(([label, value]) => `${label}: ${value}`),
    "",
    "Enquiry Message:",
    enquiry.message,
    "",
    "---",
    "This notification was generated automatically through the Sage Partners website.",
  ];

  return {
    subject: ENQUIRY_EMAIL_SUBJECT,
    html,
    text: textLines.join("\n"),
  };
}

export type ResendEmailClient = Pick<Resend, "emails">;

export function createNotifier(
  config: ApiConfig,
  resendClient?: ResendEmailClient,
): Notifier | undefined {
  const provider = resolveEmailProvider(config);
  const { MAIL_FROM, ENQUIRY_NOTIFY_TO } = config;
  if (!provider || !MAIL_FROM || !ENQUIRY_NOTIFY_TO) return undefined;

  if (provider === "resend") {
    if (!config.RESEND_API_KEY && !resendClient) return undefined;
    const resend = resendClient ?? new Resend(config.RESEND_API_KEY);

    return async (enquiry: EnquiryNotification) => {
      const { subject, html, text } = buildEnquiryEmail(enquiry);
      const { data, error } = await resend.emails.send(
        {
          from: MAIL_FROM,
          to: [ENQUIRY_NOTIFY_TO],
          replyTo: enquiry.email,
          subject,
          html,
          text,
        },
        {
          idempotencyKey: enquiry.requestKey,
          signal: AbortSignal.timeout(RESEND_TIMEOUT_MS),
        },
      );

      if (error || !data?.id) {
        throw new Error(`Resend API error (${error?.name ?? "missing_email_id"}).`);
      }
    };
  }

  const { SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASSWORD } = config;
  if (!SMTP_HOST) return undefined;

  const transport = nodemailer.createTransport({
    host: SMTP_HOST,
    port: SMTP_PORT,
    secure: SMTP_SECURE,
    requireTLS: !SMTP_SECURE,
    auth: SMTP_USER && SMTP_PASSWORD ? { user: SMTP_USER, pass: SMTP_PASSWORD } : undefined,
    connectionTimeout: 4500,
    greetingTimeout: 4500,
    socketTimeout: 7000,
  });

  return async (enquiry: EnquiryNotification) => {
    const { subject, html, text } = buildEnquiryEmail(enquiry);
    const result = await transport.sendMail({
      from: MAIL_FROM,
      to: ENQUIRY_NOTIFY_TO,
      replyTo: enquiry.email,
      subject,
      html,
      text,
      disableFileAccess: true,
      disableUrlAccess: true,
    });
    if (result.accepted.length !== 1 || result.rejected.length > 0) {
      throw new Error("SMTP relay did not accept the notification.");
    }
  };
}
