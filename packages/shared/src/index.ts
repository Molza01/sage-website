import { z } from "zod";

export const serviceNames = [
  "Executive Search",
  "Executive Board Searches",
  "Strategic Leadership Hiring",
  "Talent Mapping & Intelligence",
] as const;

export const serviceOptions = [...serviceNames, "Other / Not sure"] as const;

const singleLine = (input: string) => input.replace(/\s+/gu, " ");
const personInput = (message: string, max: number) =>
  z.string().trim().min(1, message).max(max).transform(singleLine);

const phone = z.string().trim().max(32).refine(
  (value) => !value || (/^\+?[0-9 ()-]+$/.test(value) && /^\d{7,15}$/.test(value.replace(/\D/g, ""))),
  "Enter a valid phone number.",
).transform((value) => value.replace(/[ ()-]/g, ""));

export const enquirySchema = z.strictObject({
  fullName: personInput("Enter your full name.", 100),
  email: z.string().trim().max(254).pipe(z.email("Enter a valid work email.")).transform((email) => email.toLowerCase()),
  phone: phone.optional(),
  organization: personInput("Enter your organization.", 150),
  designation: z.string().trim().max(100).transform(singleLine).optional(),
  service: z.enum(serviceOptions, { error: "Select a service." }),
  message: z.string().trim().min(10, "Enter at least 10 characters.").max(2500).transform((value) => value.replace(/\r\n?/g, "\n")),
  consent: z.boolean().refine((value) => value, "Confirm that you have read the privacy notice."),
  companyWebsite: z.string().max(200).optional(),
});

export type EnquiryInput = z.input<typeof enquirySchema>;
export type Enquiry = z.output<typeof enquirySchema>;
