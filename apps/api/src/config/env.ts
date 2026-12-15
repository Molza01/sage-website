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

const emailAddress = z.email();
const optionalValue = z.preprocess(
  (value) => (typeof value === "string" ? value.trim() : value) || undefined,
  z.string().min(1).optional(),
);
const optionalPort = z.preprocess(
  (value) => (typeof value === "string" ? value.trim() : value) || undefined,
  z.coerce.number().int().min(1).max(65535).optional(),
);
const optionalEmail = z.preprocess(
  (value) => (typeof value === "string" ? value.trim() : value) || undefined,
  emailAddress.optional(),
);
const optionalSender = z.preprocess(
  (value) => (typeof value === "string" ? value.trim() : value) || undefined,
  z.string().min(1).refine((value) => {
    if (/[\r\n]/.test(value)) return false;
    const match = /^([^<>]+)<([^<>]+)>$/.exec(value);
    if (match) {
      return match[1].trim().length > 0 && emailAddress.safeParse(match[2].trim()).success;
    }
    return emailAddress.safeParse(value).success;
  }, "Use a valid email address or 'Display Name <email@domain>' format.").optional(),
);
const optionalEmailProvider = z.preprocess(
  (value) => (typeof value === "string" ? value.trim().toLowerCase() : value) || undefined,
  z.enum(["resend", "smtp"]).optional(),
);
const trustedProxy = z.string().default("").transform((input): number | string[] => {
  const trimmed = input.trim();
  if (!trimmed) return [];
  if (/^\d+$/.test(trimmed)) return Number(trimmed);
  return trimmed.split(",").map((value) => value.trim()).filter(Boolean);
}).refine(
  (value) => typeof value === "number" ? Number.isInteger(value) && value >= 0 && value <= 10 : true,
  "Use a hop count between 0 and 10 or comma-separated proxy IP/CIDR values.",
);

const rawSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  API_HOST: optionalValue,
  API_PORT: optionalPort,
  PORT: optionalPort,
  TRUSTED_PROXY_RANGES: trustedProxy,
  CORS_ORIGINS: origins,
  MONGODB_URI: z.string().regex(/^mongodb(?:\+srv)?:\/\//),
  ENQUIRY_RETENTION_DAYS: z.coerce.number().int().min(1).max(3650).default(180),
  PRIVACY_NOTICE_VERSION: z.string().min(1).max(60).default("preview-1"),
  EMAIL_PROVIDER: optionalEmailProvider,
  RESEND_API_KEY: optionalValue,
  SMTP_HOST: optionalValue,
  SMTP_PORT: z.coerce.number().int().min(1).max(65535).default(587),
  SMTP_SECURE: z.enum(["true", "false"]).default("false").transform((value) => value === "true"),
  SMTP_USER: optionalValue,
  SMTP_PASSWORD: optionalValue,
  MAIL_FROM: optionalSender,
  ENQUIRY_NOTIFY_TO: optionalEmail,
}).superRefine((value, ctx) => {
  const hasSmtpInput = Boolean(value.SMTP_HOST || value.SMTP_USER || value.SMTP_PASSWORD);
  const provider = value.EMAIL_PROVIDER ?? (
    value.RESEND_API_KEY ? "resend" : hasSmtpInput ? "smtp" : undefined
  );

  if (value.NODE_ENV === "production" && !provider) {
    ctx.addIssue({ code: "custom", path: ["EMAIL_PROVIDER"], message: "Select an email provider in production." });
    return;
  }

  if (provider === "resend") {
    if (!value.RESEND_API_KEY) {
      ctx.addIssue({ code: "custom", path: ["RESEND_API_KEY"], message: "Required when EMAIL_PROVIDER is resend." });
    }
    if (!value.MAIL_FROM) {
      ctx.addIssue({ code: "custom", path: ["MAIL_FROM"], message: "Required when notifications are enabled." });
    }
    if (!value.ENQUIRY_NOTIFY_TO) {
      ctx.addIssue({ code: "custom", path: ["ENQUIRY_NOTIFY_TO"], message: "Required when notifications are enabled." });
    }
    return;
  }

  if (provider === "smtp") {
    for (const key of ["SMTP_HOST", "MAIL_FROM", "ENQUIRY_NOTIFY_TO"] as const) {
      if (!value[key]) {
        ctx.addIssue({ code: "custom", path: [key], message: "Required when notifications are enabled." });
      }
    }
    if (Boolean(value.SMTP_USER) !== Boolean(value.SMTP_PASSWORD)) {
      ctx.addIssue({ code: "custom", path: ["SMTP_USER"], message: "Provide both SMTP authentication values or neither." });
    }
  }
});

const schema = rawSchema.transform((value) => ({
  ...value,
  API_HOST: value.API_HOST ?? (value.NODE_ENV === "production" ? "0.0.0.0" : "127.0.0.1"),
  API_PORT: value.PORT ?? value.API_PORT ?? 4000,
}));

export type ApiConfig = z.output<typeof schema>;

export function resolveEmailProvider(config: Pick<ApiConfig, "EMAIL_PROVIDER" | "RESEND_API_KEY" | "SMTP_HOST">): "resend" | "smtp" | undefined {
  if (config.EMAIL_PROVIDER) return config.EMAIL_PROVIDER;
  if (config.RESEND_API_KEY) return "resend";
  if (config.SMTP_HOST) return "smtp";
  return undefined;
}

export function loadConfig(env: NodeJS.ProcessEnv = process.env): ApiConfig {
  const result = schema.safeParse(env);
  if (!result.success) {
    const fields = [...new Set(result.error.issues.map(({ path }) => path.join(".")))];
    throw new Error(`Invalid API configuration for ${fields.join(", ")}.`);
  }
  return result.data;
}
