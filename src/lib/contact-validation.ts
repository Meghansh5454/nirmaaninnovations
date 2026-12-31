// Rules shared by the browser form and the server function.
export interface ContactFields {
  name: string;
  email: string;
  phone: string;
  projectType: string;
  message: string;
}

export type ContactErrors = Partial<Record<keyof ContactFields, string>>;

export const CONTACT_LIMITS: Record<keyof ContactFields, number> = {
  name: 100,
  email: 254,
  phone: 25,
  projectType: 150,
  message: 5000,
};

const EMAIL_PATTERN = /^[^\s@<>,;:"]+@[^\s@<>,;:"]+\.[^\s@<>,;:"]+$/;
const PHONE_PATTERN = /^\+?[\d\s().-]+$/;

const DISPOSABLE_EMAIL_DOMAINS = [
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

export function validateContact(fields: ContactFields): ContactErrors {
  const errors: ContactErrors = {};
  const name = fields.name.trim();
  const email = fields.email.trim();
  const phone = fields.phone.trim();
  const projectType = fields.projectType.trim();
  const message = fields.message.trim();

  if (!name) errors.name = "Please enter your name";
  else if (name.length > CONTACT_LIMITS.name) errors.name = "Please enter a shorter name";

  if (!email) {
    errors.email = "Please enter your email address";
  } else if (email.length > CONTACT_LIMITS.email || !EMAIL_PATTERN.test(email)) {
    errors.email = "Please enter a valid email address";
  } else if (DISPOSABLE_EMAIL_DOMAINS.includes(email.split("@")[1]?.toLowerCase() ?? "")) {
    errors.email = "Please provide a valid business or personal email address";
  }

  if (phone) {
    const digits = phone.replace(/\D/g, "").length;
    if (
      phone.length > CONTACT_LIMITS.phone ||
      !PHONE_PATTERN.test(phone) ||
      digits < 7 ||
      digits > 15
    ) {
      errors.phone = "Please enter a valid phone number";
    }
  }

  if (!projectType) {
    errors.projectType = "Please specify your project type or engagement";
  } else if (projectType.length > CONTACT_LIMITS.projectType) {
    errors.projectType = "Please enter a shorter project type";
  }

  if (!message) errors.message = "Please describe your project or challenge";
  else if (message.length < 8) {
    errors.message = "Please provide at least 8 characters describing your inquiry";
  } else if (message.length > CONTACT_LIMITS.message) {
    errors.message = "Please shorten your message to 5000 characters or fewer";
  }

  return errors;
}
