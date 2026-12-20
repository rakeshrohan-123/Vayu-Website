import { z } from "zod";

export const enquiryInterests = [
  "Business services",
  "Vayu BFSI Agent Platform",
  "Vayu Voice.ai",
  "Vayu Learning",
  "Technology training",
  "Corporate workshops",
  "Career mentorship",
  "Partnership",
  "Careers",
  "Other",
] as const;

export const enquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name.")
    .max(120, "Please keep your name under 120 characters."),
  email: z
    .email("Enter a valid email address.")
    .max(254, "This email address is too long."),
  company: z
    .string()
    .trim()
    .max(160, "Please keep the company name under 160 characters.")
    .optional()
    .default(""),
  phone: z
    .string()
    .trim()
    .max(32, "Please keep the phone number under 32 characters.")
    .regex(/^[+\d][\d\s()+-]*$/, "Enter a valid phone number.")
    .optional()
    .or(z.literal("")),
  interest: z.enum(enquiryInterests, "Choose an area of interest."),
  message: z
    .string()
    .trim()
    .min(20, "Please share at least 20 characters.")
    .max(4000, "Please keep your message under 4,000 characters."),
  consent: z.literal(true, {
    message: "Please accept the privacy policy to continue.",
  }),
  /** Honeypot: real visitors never fill this in. */
  website: z.string().optional(),
  /** Client timestamp used for a lightweight time trap. */
  startedAt: z.number().int().optional(),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;

export type EnquiryFieldName = keyof Pick<
  EnquiryInput,
  "name" | "email" | "company" | "phone" | "interest" | "message" | "consent"
>;

export type EnquiryApiResponse =
  | { ok: true; reference?: string }
  | { ok: false; message: string; fieldErrors?: Record<string, string> };

/** First error message per field, suitable for inline form display. */
export function collectFieldErrors(
  error: z.ZodError,
): Record<string, string> {
  const errors: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = issue.path[0];
    if (typeof key === "string" && !errors[key]) {
      errors[key] = issue.message;
    }
  }
  return errors;
}
