import { z } from "zod";
import {
  SERVICE_INQUIRY_OPTIONS,
  CONTACT_METHOD_OPTIONS,
} from "@/content/site";

export const LEAD_STATUSES = [
  "New Inquiry",
  "Contacted",
  "Discovery Discussion",
  "Qualified",
  "Proposal Sent",
  "In Progress",
  "Completed",
  "Closed",
] as const;

export type LeadStatus = (typeof LEAD_STATUSES)[number];

export const REFERRAL_STATUSES = [
  "New Inquiry",
  "Contacted",
  "Active Partner",
  "Closed",
] as const;

export type ReferralStatus = (typeof REFERRAL_STATUSES)[number];

export const INQUIRY_TYPES = ["client", "recruiter", "consultation"] as const;
export type InquiryType = (typeof INQUIRY_TYPES)[number];

export const PARTNER_TYPES = [
  "Business Consultant",
  "IT Service Professional",
  "Freelancer",
  "Website Designer",
  "IT Distributor",
  "Engineering Professional",
  "Other",
] as const;

/**
 * Strips control characters and normalizes excessive whitespace while
 * preserving clean user prose. React escapes HTML output automatically.
 */
export function sanitizeText(value: string): string {
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim();
}

export const clientInquirySchema = z.object({
  inquiryType: z.enum(INQUIRY_TYPES).default("client"),
  fullName: z
    .string()
    .transform(sanitizeText)
    .pipe(
      z
        .string()
        .min(2, "Please enter your full name (at least 2 characters).")
        .max(100, "Name must be 100 characters or fewer.")
    ),
  email: z
    .string()
    .transform((v) => sanitizeText(v).toLowerCase())
    .pipe(
      z
        .string()
        .email("Please enter a valid email address.")
        .max(160, "Email must be 160 characters or fewer.")
    ),
  companyName: z
    .string()
    .optional()
    .default("")
    .transform(sanitizeText)
    .pipe(z.string().max(120, "Company name must be 120 characters or fewer.")),
  country: z
    .string()
    .transform(sanitizeText)
    .pipe(
      z
        .string()
        .min(2, "Please enter your country.")
        .max(80, "Country must be 80 characters or fewer.")
    ),
  serviceOfInterest: z.enum(SERVICE_INQUIRY_OPTIONS, {
    error: "Please select a service of interest.",
  }),
  projectDescription: z
    .string()
    .transform(sanitizeText)
    .pipe(
      z
        .string()
        .min(
          20,
          "Please describe your requirements or problem (at least 20 characters)."
        )
        .max(3000, "Description must be 3000 characters or fewer.")
    ),
  preferredContactMethod: z.enum(CONTACT_METHOD_OPTIONS).default("Email"),
  contactHandle: z
    .string()
    .optional()
    .default("")
    .transform(sanitizeText)
    .pipe(z.string().max(120)),
  budgetRange: z
    .string()
    .optional()
    .default("")
    .transform(sanitizeText)
    .pipe(z.string().max(80)),
  desiredTimeline: z
    .string()
    .optional()
    .default("")
    .transform(sanitizeText)
    .pipe(z.string().max(80)),
  privacyConsent: z.literal(true, {
    error: "Please confirm privacy consent before submitting your inquiry.",
  }),
  sourcePage: z
    .string()
    .optional()
    .default("")
    .transform(sanitizeText)
    .pipe(z.string().max(200)),
  utmSource: z
    .string()
    .optional()
    .default("")
    .transform(sanitizeText)
    .pipe(z.string().max(100)),
  // Anti-spam fields
  websiteHoneypot: z.string().optional().default(""),
  formStartedAt: z.number().optional(),
});

export type ClientInquiryInput = z.infer<typeof clientInquirySchema>;

export const referralInquirySchema = z.object({
  fullName: z
    .string()
    .transform(sanitizeText)
    .pipe(
      z
        .string()
        .min(2, "Please enter your full name.")
        .max(100, "Name must be 100 characters or fewer.")
    ),
  email: z
    .string()
    .transform((v) => sanitizeText(v).toLowerCase())
    .pipe(z.string().email("Please enter a valid email address.").max(160)),
  organization: z
    .string()
    .optional()
    .default("")
    .transform(sanitizeText)
    .pipe(z.string().max(120)),
  country: z
    .string()
    .transform(sanitizeText)
    .pipe(z.string().min(2, "Please enter your country.").max(80)),
  partnerType: z.enum(PARTNER_TYPES, {
    error: "Please select your partner category.",
  }),
  referralDetails: z
    .string()
    .transform(sanitizeText)
    .pipe(
      z
        .string()
        .min(
          20,
          "Please share brief context about your collaboration or referral interest (at least 20 characters)."
        )
        .max(2500)
    ),
  preferredContactMethod: z.enum(CONTACT_METHOD_OPTIONS).default("Email"),
  privacyConsent: z.literal(true, {
    error: "Please confirm privacy consent before submitting.",
  }),
  websiteHoneypot: z.string().optional().default(""),
  formStartedAt: z.number().optional(),
});

export type ReferralInquiryInput = z.infer<typeof referralInquirySchema>;

export const updateInquirySchema = z.object({
  status: z.enum(LEAD_STATUSES).optional(),
  privateNotes: z
    .string()
    .transform(sanitizeText)
    .pipe(z.string().max(4000))
    .optional(),
  followUpDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Follow-up date must be YYYY-MM-DD.")
    .or(z.literal(""))
    .nullable()
    .optional(),
});

export const updateReferralSchema = z.object({
  status: z.enum(REFERRAL_STATUSES).optional(),
  privateNotes: z
    .string()
    .transform(sanitizeText)
    .pipe(z.string().max(4000))
    .optional(),
});

export const adminLoginSchema = z.object({
  email: z.string().trim().toLowerCase().email("Valid email required."),
  password: z.string().min(1, "Password is required.").max(200),
});
