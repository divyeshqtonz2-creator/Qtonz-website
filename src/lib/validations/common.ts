import { z } from "zod";

/** Shared building blocks for every content schema (client + server). */
export const slugSchema = z
  .string()
  .trim()
  .min(1, "Slug is required")
  .max(96)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers and single hyphens");

/** http(s) only — blocks javascript:, data: and other dangerous schemes. */
export const httpUrlSchema = z
  .string()
  .trim()
  .url("Enter a valid URL")
  .refine((v) => /^https?:\/\//i.test(v), "URL must start with http:// or https://");

export const optionalHttpUrl = z
  .union([httpUrlSchema, z.literal("")])
  .optional()
  .transform((v) => v || null);

export const publishStatusSchema = z.enum(["DRAFT", "PUBLISHED", "ARCHIVED"]);

export const displayOrderSchema = z.coerce.number().int().min(0).max(100_000).default(0);

export const hexColorSchema = z.string().regex(/^#[0-9a-fA-F]{6}$/, "Use a 6-digit hex colour like #C8F43A");
