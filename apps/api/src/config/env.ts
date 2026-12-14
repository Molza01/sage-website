import { z } from "zod";

const origins = z.string().default("http://localhost:3000,http://127.0.0.1:3000").transform(
  (input) => input.split(",").map((origin) => origin.trim()).filter(Boolean),
).pipe(z.array(z.string().refine((value) => {
  try {
    const url = new URL(value);
    return value === url.origin && ["http:", "https:"].includes(url.protocol);
  } catch {
    return false;
  }
}, "Use exact HTTP(S) origins without a trailing slash.")).min(1));

const optionalEmail = z.preprocess((value) => value || undefined, z.email().optional());
const optionalValue = z.preprocess((value) => value || undefined, z.string().min(1).optional());

const schema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  API_HOST: z.string().default("127.0.0.1"),
  API_PORT: z.coerce.number().int().min(1).max(65535).default(4000),
  TRUSTED_PROXY_RANGES: z.string().default("").transform((input) => input.split(",").map((value) => value.trim()).filter(Boolean)),
  CORS_ORIGINS: origins,
  MONGODB_URI: z.string().regex(/^mongodb(?:\+srv)?:\/\//),
  ENQUIRY_RETENTION_DAYS: z.coerce.number().int().min(1).max(3650).default(180),
  PRIVACY_NOTICE_VERSION: z.string().min(1).max(60).default("preview-1"),
  SMTP_HOST: optionalValue,
  SMTP_PORT: z.coerce.number().int().min(1).max(65535).default(587),
  SMTP_SECURE: z.enum(["true", "false"]).default("false").transform((value) => value === "true"),
  SMTP_USER: optionalValue,
  SMTP_PASSWORD: optionalValue,
  MAIL_FROM: optionalEmail,
  ENQUIRY_NOTIFY_TO: optionalEmail,
}).superRefine((value, ctx) => {
  const smtpKeys = ["SMTP_HOST", "MAIL_FROM", "ENQUIRY_NOTIFY_TO"] as const;
  if (value.NODE_ENV === "production" || smtpKeys.some((key) => value[key]) || value.SMTP_USER || value.SMTP_PASSWORD) {
    for (const key of smtpKeys) {
      if (!value[key]) ctx.addIssue({ code: "custom", path: [key], message: "Required when notifications are enabled." });
    }
  }
  if (Boolean(value.SMTP_USER) !== Boolean(value.SMTP_PASSWORD)) {
    ctx.addIssue({ code: "custom", path: ["SMTP_USER"], message: "Provide both SMTP authentication values or neither." });
  }
});

export function loadConfig() {
  const result = schema.safeParse(process.env);
  if (!result.success) {
    const fields = [...new Set(result.error.issues.map(({ path }) => path.join(".")))];
    throw new Error(`Invalid API configuration for ${fields.join(", ")}.`);
  }
  return result.data;
}

export type ApiConfig = ReturnType<typeof loadConfig>;
