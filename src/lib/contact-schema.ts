import { z } from "zod";

export const DEFAULT_CONTACT_RECIPIENT = "contact.nirmaaninnovations@gmail.com";

export const DISPOSABLE_EMAIL_DOMAINS = [
  "mailinator.com",
  "tempmail.com",
  "guerrillamail.com",
  "10minutemail.com",
  "trashmail.com",
  "sharklasers.com",
  "dispostable.com",
  "getairmail.com",
  "yopmail.com",
  "throwawaymail.com",
];

export const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Please enter your full name")
    .max(120, "Full name must be 120 characters or fewer"),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email address")
    .max(254, "Email address is too long")
    .email("Please enter a valid email address")
    .refine((value) => {
      const domain = value.split("@")[1]?.toLowerCase();
      return !domain || !DISPOSABLE_EMAIL_DOMAINS.includes(domain);
    }, "Please provide a valid business or personal email address"),
  phone: z
    .string()
    .trim()
    .min(1, "Please enter your phone number")
    .max(30, "Phone number is too long")
    .refine((value) => {
      const digits = value.replace(/\D/g, "");
      return /^[+\d\s\-()]+$/.test(value) && digits.length >= 7 && digits.length <= 15;
    }, "Please enter a valid phone number"),
  message: z
    .string()
    .trim()
    .min(1, "Please describe your project")
    .min(8, "Please provide at least 8 characters describing your project")
    .max(4000, "Project description must be 4,000 characters or fewer"),
  honeypot: z.string().max(200).optional(),
});

export type ContactFormInput = z.infer<typeof contactFormSchema>;

export interface ContactSubmissionResult {
  ok: boolean;
  error?: string;
}
