import nodemailer from "nodemailer";
import type { ApiConfig } from "../config/env.js";

export function createNotifier(config: ApiConfig) {
  const { SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASSWORD, MAIL_FROM, ENQUIRY_NOTIFY_TO } = config;
  if (!SMTP_HOST || !MAIL_FROM || !ENQUIRY_NOTIFY_TO) return undefined;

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

  return async (recordId: string) => {
    const result = await transport.sendMail({
      from: MAIL_FROM,
      to: ENQUIRY_NOTIFY_TO,
      subject: "New Sage Partners website enquiry",
      text: `A new enquiry was saved. Reference: ${recordId}. Use the restricted enquiry database to review it.`,
      disableFileAccess: true,
      disableUrlAccess: true,
    });
    if (result.accepted.length !== 1 || result.rejected.length > 0) {
      throw new Error("SMTP relay did not accept the notification.");
    }
  };
}
