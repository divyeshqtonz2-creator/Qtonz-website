import { describe, expect, it } from "vitest";
import { isEmailConfigured, parseServerEnv } from "@/lib/env";
import { httpUrlSchema, slugSchema } from "@/lib/validations/common";
import { slugify } from "@/lib/utils/slug";

const base = { DATABASE_URL: "postgresql://u:p@localhost:5432/db", AUTH_SECRET: "x".repeat(40) };

describe("environment validation", () => {
  it("accepts a minimal valid config with defaults", () => {
    const env = parseServerEnv(base);
    expect(env.STORAGE_DRIVER).toBe("local");
    expect(env.MEDIA_MAX_IMAGE_MB).toBe(15);
    expect(isEmailConfigured(env)).toBe(false);
  });
  it("rejects missing/weak secrets without echoing values", () => {
    expect(() => parseServerEnv({ ...base, AUTH_SECRET: "short-secret-value" })).toThrow(/AUTH_SECRET/);
    try {
      parseServerEnv({ ...base, AUTH_SECRET: "short-secret-value" });
    } catch (e) {
      expect(String(e)).not.toContain("short-secret-value");
    }
    expect(() => parseServerEnv({ AUTH_SECRET: base.AUTH_SECRET })).toThrow(/DATABASE_URL/);
  });
  it("rejects non-postgres database URLs", () => {
    expect(() => parseServerEnv({ ...base, DATABASE_URL: "mysql://u:p@h/db" })).toThrow(/postgres/);
  });
  it("requires S3 settings when the s3 driver is selected", () => {
    expect(() => parseServerEnv({ ...base, STORAGE_DRIVER: "s3" })).toThrow(/S3_BUCKET/);
  });
  it("detects complete SMTP configuration", () => {
    const env = parseServerEnv({ ...base, SMTP_HOST: "smtp.x", SMTP_FROM: "a@x.com", INQUIRY_NOTIFY_TO: "b@x.com" });
    expect(isEmailConfigured(env)).toBe(true);
  });
});

describe("shared validation", () => {
  it("slugify produces valid slugs", () => {
    expect(slugify("Festivals & Celebrations 2026!")).toBe("festivals-and-celebrations-2026");
    expect(slugify("Café Déjà vu")).toBe("cafe-deja-vu");
    expect(slugSchema.safeParse(slugify("  Hello -- World  ")).success).toBe(true);
    expect(slugSchema.safeParse("Bad Slug").success).toBe(false);
  });
  it("only allows http(s) URLs", () => {
    expect(httpUrlSchema.safeParse("https://qtonz.com").success).toBe(true);
    expect(httpUrlSchema.safeParse("javascript:alert(1)").success).toBe(false);
    expect(httpUrlSchema.safeParse("data:text/html,hi").success).toBe(false);
  });
});
