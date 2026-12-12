import { z } from "zod";

/** Inquiry types offered on the contact form. */
export const INQUIRY_TOPICS = ["General", "Products", "Partnership", "Careers", "Media"] as const;

/**
 * Contact inquiry. Shared by the form (client-side feedback) and — from the backend
 * stage — the server action that stores the inquiry, so both validate identically.
 */
export const inquirySchema = z.object({
  name: z.string().trim().min(2, "Enter your name.").max(80, "Use 80 characters or fewer."),
  email: z.string().trim().max(254, "Enter a valid email address.").pipe(z.email("Enter a valid email address.")),
  company: z.string().trim().max(120, "Use 120 characters or fewer.").optional(),
  topic: z.enum(INQUIRY_TOPICS, "Choose a topic."),
  message: z.string().trim().min(20, "Write at least 20 characters.").max(2000, "Use 2,000 characters or fewer."),
  consent: z.literal(true, "Confirm that we may reply to this inquiry."),
});

export type Inquiry = z.infer<typeof inquirySchema>;
export type InquiryField = keyof Inquiry;
