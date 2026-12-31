import { createServerFn } from "@tanstack/react-start";
import { getRequestIP } from "@tanstack/react-start/server";
import nodemailer from "nodemailer";
import { validateContact, type ContactErrors, type ContactFields } from "./contact-validation";

export type ContactResult =
  { ok: true } | { ok: false; error: string; fieldErrors?: ContactErrors };

type ContactInput = ContactFields & {
  /** Hidden honeypot field; people never see it. */
  website: string;
  /** Time between page load and submit. */
  elapsedMs: number;
};

const SEND_FAILED = "Sorry, we couldn't send your message. Please try again in a few minutes.";
const MIN_ELAPSED_MS = 2000;

const WINDOW_MS = 15 * 60 * 1000;
const MAX_PER_IP = 5;
// Forwarded IPs can be forged, so also cap the total to protect the Gmail quota.
const MAX_TOTAL = 40;
let recentSends: { ip: string; at: number }[] = [];

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  recentSends = recentSends.filter((entry) => now - entry.at < WINDOW_MS);
  if (
    recentSends.length >= MAX_TOTAL ||
    recentSends.filter((entry) => entry.ip === ip).length >= MAX_PER_IP
  ) {
    return true;
  }
  recentSends.push({ ip, at: now });
  return false;
}

function readString(data: Record<string, unknown>, key: string): string {
  const value = data[key];
  return typeof value === "string" ? value.trim() : "";
}

function readSingleLine(data: Record<string, unknown>, key: string): string {
  return readString(data, key).replace(/\s+/g, " ");
}

function getMailConfig() {
  if (!process.env["SMTP_USER"]) {
    try {
      // Variables already set by the host take precedence over the .env file.
      process.loadEnvFile();
    } catch {
      // No .env file: the variables must come from the host.
    }
  }
  const user = process.env["SMTP_USER"];
  // Google displays app passwords in groups separated by spaces.
  const pass = process.env["SMTP_PASS"]?.replace(/\s/g, "");
  if (!user || !pass) return null;

  const port = Number(process.env["SMTP_PORT"]) || 465;
  const secureSetting = process.env["SMTP_SECURE"];
  return {
    host: process.env["SMTP_HOST"] || "smtp.gmail.com",
    port,
    secure: secureSetting ? secureSetting === "true" : port === 465,
    user,
    pass,
    to: process.env["CONTACT_TO_EMAIL"] || user,
  };
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildEmail(data: ContactFields) {
  const submittedAt = `${new Date().toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    dateStyle: "medium",
    timeStyle: "short",
  })} IST`;
  const phone = data.phone || "Not provided";

  const text = [
    `Full Name: ${data.name}`,
    `Email Address: ${data.email}`,
    `Phone Number: ${phone}`,
    `Project Type: ${data.projectType}`,
    `Submitted At: ${submittedAt}`,
    "",
    "Message:",
    data.message,
    "",
    `Reply directly to this email to respond to ${data.name}.`,
  ].join("\n");

  const name = escapeHtml(data.name);
  const email = escapeHtml(data.email);
  const phoneHtml = data.phone
    ? `<a href="tel:${data.phone.replace(/[^\d+]/g, "")}" style="color:#1d4ed8;">${escapeHtml(phone)}</a>`
    : phone;
  const row = (label: string, value: string) =>
    `<tr><td style="padding:14px 12px 14px 0;border-bottom:1px solid #e2e8f0;width:160px;font-size:12px;font-weight:600;letter-spacing:1px;color:#64748b;text-transform:uppercase;vertical-align:top;">${label}</td><td style="padding:14px 0;border-bottom:1px solid #e2e8f0;font-size:15px;color:#071B2F;word-break:break-word;">${value}</td></tr>`;

  const html = `<!doctype html>
<html lang="en"><body style="margin:0;padding:0;background:#F8F5EF;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F8F5EF;padding:32px 12px;font-family:'Segoe UI',Arial,sans-serif;"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:640px;background:#ffffff;border:1px solid #e2e8f0;border-radius:18px;overflow:hidden;">
<tr><td style="background:#071B2F;border-bottom:4px solid #F7941D;padding:28px 32px;"><div style="font-size:12px;letter-spacing:2px;color:#F7941D;font-weight:600;">NIRMAAN INNOVATIONS</div><div style="margin-top:6px;font-size:22px;font-weight:700;color:#ffffff;">New Project Inquiry</div></td></tr>
<tr><td style="padding:28px 32px;">
<p style="margin:0 0 20px;font-size:15px;line-height:1.7;color:#475569;">You have received a new project inquiry from the website Contact Us form. Reply directly to this email to respond to <strong style="color:#071B2F;">${name}</strong>.</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0">
${row("Full Name", `<strong>${name}</strong>`)}
${row("Email Address", `<a href="mailto:${email}" style="color:#EE851A;font-weight:600;text-decoration:none;">${email}</a>`)}
${row("Phone Number", phoneHtml)}
${row("Project Type", escapeHtml(data.projectType))}
${row("Submitted At", submittedAt)}
</table>
<div style="margin-top:24px;font-size:12px;font-weight:600;letter-spacing:1px;color:#64748b;">MESSAGE</div>
<div style="margin-top:10px;padding:18px;background:#F8F5EF;border-left:4px solid #F7941D;border-radius:8px;font-size:15px;line-height:1.7;color:#071B2F;white-space:pre-wrap;word-break:break-word;">${escapeHtml(data.message)}</div>
</td></tr></table></td></tr></table></body></html>`;

  return { text, html };
}

export const sendContactMessage = createServerFn({ method: "POST" })
  .validator((input: ContactInput) => {
    const data = (input ?? {}) as unknown as Record<string, unknown>;
    return {
      name: readSingleLine(data, "name"),
      email: readString(data, "email"),
      phone: readSingleLine(data, "phone"),
      projectType: readSingleLine(data, "projectType"),
      message: readString(data, "message"),
      website: readString(data, "website"),
      elapsedMs: Number(data["elapsedMs"]) || 0,
    };
  })
  .handler(async ({ data }): Promise<ContactResult> => {
    // Report success so bots don't learn that the hidden field gave them away.
    if (data.website) return { ok: true };

    const fieldErrors = validateContact(data);
    if (Object.keys(fieldErrors).length > 0) {
      return { ok: false, error: "Please check the highlighted fields.", fieldErrors };
    }
    if (data.elapsedMs < MIN_ELAPSED_MS) {
      return { ok: false, error: "Please wait a moment and try again." };
    }

    const config = getMailConfig();
    if (!config) {
      console.error("Contact form: SMTP_USER and SMTP_PASS are not set.");
      return { ok: false, error: SEND_FAILED };
    }

    if (isRateLimited(getRequestIP({ xForwardedFor: true }) ?? "unknown")) {
      return { ok: false, error: "Too many messages sent. Please try again in a few minutes." };
    }

    try {
      const transport = nodemailer.createTransport({
        host: config.host,
        port: config.port,
        secure: config.secure,
        requireTLS: !config.secure,
        auth: { user: config.user, pass: config.pass },
        connectionTimeout: 10_000,
        greetingTimeout: 10_000,
        socketTimeout: 20_000,
      });
      await transport.sendMail({
        // Gmail only sends as its own account; Reply-To points at the client.
        from: { name: "Nirmaan Innovations", address: config.user },
        to: config.to,
        replyTo: { name: data.name, address: data.email },
        subject: `New Project Inquiry – ${data.name}`,
        ...buildEmail(data),
      });
      return { ok: true };
    } catch (error) {
      console.error("Contact form: sending failed.", error);
      return { ok: false, error: SEND_FAILED };
    }
  });
