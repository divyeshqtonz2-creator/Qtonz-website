import { z } from "zod";

/**
 * Typed, validated environment access. Validation is lazy (on first use) so that
 * `next build` and tooling do not require runtime secrets to be present.
 */
const optional = z
  .string()
  .trim()
  .optional()
  .transform((v) => (v ? v : undefined));

export const serverEnvSchema = z
  .object({
    NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
    DATABASE_URL: z
      .string()
      .url()
      .refine((v) => /^postgres(ql)?:\/\//.test(v), "must be a postgres:// URL"),
    AUTH_SECRET: z.string().min(32, "AUTH_SECRET must be at least 32 characters"),
    NEXT_PUBLIC_SITE_URL: z.string().url().default("http://localhost:3000"),
    STORAGE_DRIVER: z.enum(["local", "s3"]).default("local"),
    LOCAL_STORAGE_DIR: z.string().default("./storage/uploads"),
    S3_ENDPOINT: optional,
    S3_REGION: optional,
    S3_BUCKET: optional,
    S3_ACCESS_KEY_ID: optional,
    S3_SECRET_ACCESS_KEY: optional,
    S3_PUBLIC_URL: optional,
    MEDIA_MAX_IMAGE_MB: z.coerce.number().positive().default(15),
    MEDIA_MAX_VIDEO_MB: z.coerce.number().positive().default(250),
    SMTP_HOST: optional,
    SMTP_PORT: z.coerce.number().int().positive().default(587),
    SMTP_USER: optional,
    SMTP_PASSWORD: optional,
    SMTP_FROM: optional,
    INQUIRY_NOTIFY_TO: optional,
  })
  .superRefine((env, ctx) => {
    if (env.STORAGE_DRIVER === "s3") {
      for (const key of [
        "S3_REGION",
        "S3_BUCKET",
        "S3_ACCESS_KEY_ID",
        "S3_SECRET_ACCESS_KEY",
        "S3_PUBLIC_URL",
      ] as const) {
        if (!env[key])
          ctx.addIssue({ code: "custom", path: [key], message: `${key} is required when STORAGE_DRIVER=s3` });
      }
    }
  });

export type ServerEnv = z.infer<typeof serverEnvSchema>;

let cached: ServerEnv | undefined;

export function parseServerEnv(source: Record<string, string | undefined>): ServerEnv {
  const result = serverEnvSchema.safeParse(source);
  if (!result.success) {
    // Report variable names only — never echo values (they may be secrets).
    const problems = result.error.issues.map((i) => `  - ${i.path.join(".")}: ${i.message}`).join("\n");
    throw new Error(`Invalid environment configuration:\n${problems}`);
  }
  return result.data;
}

export function serverEnv(): ServerEnv {
  cached ??= parseServerEnv(process.env);
  return cached;
}

/** True when SMTP is fully configured; otherwise inquiries are stored without email. */
export function isEmailConfigured(env: ServerEnv = serverEnv()): boolean {
  return Boolean(env.SMTP_HOST && env.SMTP_FROM && env.INQUIRY_NOTIFY_TO);
}

/** Public, client-safe values only. */
export const publicEnv = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  analyticsProvider: process.env.NEXT_PUBLIC_ANALYTICS_PROVIDER ?? "",
  plausibleDomain: process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN ?? "",
  gaMeasurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? "",
};

/**
 * Preview of clearly labelled placeholder content (sample products, portrait slots…).
 * On by default in development, OFF by default in production, so fictional sample
 * records can never be published by accident. Override with SHOW_PLACEHOLDER_CONTENT.
 */
export function placeholderPreviewEnabled(source: Record<string, string | undefined> = process.env): boolean {
  const flag = source.SHOW_PLACEHOLDER_CONTENT?.trim().toLowerCase();
  if (flag === "true") return true;
  if (flag === "false") return false;
  return source.NODE_ENV !== "production";
}
