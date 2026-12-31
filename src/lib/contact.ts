import { createServerFn } from "@tanstack/react-start";
import { getRequestIP } from "@tanstack/react-start/server";
import {
  contactFormSchema,
  DEFAULT_CONTACT_RECIPIENT,
  type ContactSubmissionResult,
} from "./contact-schema";

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const rateLimitStore = new Map<string, number[]>();

function isRateLimited(clientKey: string): boolean {
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;
  const recent = (rateLimitStore.get(clientKey) ?? []).filter((ts) => ts > windowStart);

  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    rateLimitStore.set(clientKey, recent);
    return true;
  }

  recent.push(now);
  rateLimitStore.set(clientKey, recent);

  // Prevent unbounded map growth on long-running processes
  if (rateLimitStore.size > 1000) {
    for (const [key, timestamps] of rateLimitStore.entries()) {
      const valid = timestamps.filter((ts) => ts > windowStart);
      if (valid.length === 0) {
        rateLimitStore.delete(key);
      } else {
        rateLimitStore.set(key, valid);
      }
    }
  }

  return false;
}

function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildEmailHtml(params: {
  name: string;
  email: string;
  phone: string;
  message: string;
  submittedAt: string;
}): string {
  const safeName = escapeHtml(params.name);
  const safeEmail = escapeHtml(params.email);
  const safePhone = escapeHtml(params.phone);
  const safeMessage = escapeHtml(params.message).replace(/\r?\n/g, "<br />");
  const safeSubmittedAt = escapeHtml(params.submittedAt);

  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>New Project Inquiry</title>
  </head>
  <body style="margin:0;padding:24px;background-color:#F8F5EF;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#071B2F;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background-color:#FFFFFF;border:1px solid #E5E7EB;border-radius:16px;overflow:hidden;">
      <tr>
        <td style="background-color:#071B2F;padding:24px 28px;border-bottom:4px solid #F7941D;">
          <p style="margin:0;font-size:11px;letter-spacing:1.5px;text-transform:uppercase;color:#F7941D;font-weight:700;">Nirmaan Innovations</p>
          <h1 style="margin:8px 0 0;font-size:22px;line-height:1.3;color:#FFFFFF;font-weight:700;">New Project Inquiry</h1>
        </td>
      </tr>
      <tr>
        <td style="padding:28px;">
          <p style="margin:0 0 20px;font-size:14px;line-height:1.6;color:#475569;">
            You have received a new project inquiry from the website Contact Us form. Reply directly to this email to respond to <strong>${safeName}</strong>.
          </p>
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;margin-bottom:24px;">
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #E2E8F0;font-size:12px;text-transform:uppercase;letter-spacing:0.6px;color:#64748B;width:140px;font-weight:600;">Full Name</td>
              <td style="padding:10px 0;border-bottom:1px solid #E2E8F0;font-size:14px;color:#071B2F;font-weight:600;">${safeName}</td>
            </tr>
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #E2E8F0;font-size:12px;text-transform:uppercase;letter-spacing:0.6px;color:#64748B;font-weight:600;">Email Address</td>
              <td style="padding:10px 0;border-bottom:1px solid #E2E8F0;font-size:14px;color:#071B2F;">
                <a href="mailto:${safeEmail}" style="color:#EE851A;text-decoration:none;font-weight:600;">${safeEmail}</a>
              </td>
            </tr>
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #E2E8F0;font-size:12px;text-transform:uppercase;letter-spacing:0.6px;color:#64748B;font-weight:600;">Phone Number</td>
              <td style="padding:10px 0;border-bottom:1px solid #E2E8F0;font-size:14px;color:#071B2F;">${safePhone}</td>
            </tr>
            <tr>
              <td style="padding:10px 0;font-size:12px;text-transform:uppercase;letter-spacing:0.6px;color:#64748B;font-weight:600;">Submitted At</td>
              <td style="padding:10px 0;font-size:13px;color:#475569;">${safeSubmittedAt}</td>
            </tr>
          </table>
          <div style="background-color:#F8F5EF;border-left:4px solid #F7941D;border-radius:8px;padding:16px 18px;">
            <p style="margin:0 0 8px;font-size:12px;text-transform:uppercase;letter-spacing:0.6px;color:#64748B;font-weight:700;">Project Description</p>
            <p style="margin:0;font-size:14px;line-height:1.65;color:#071B2F;">${safeMessage}</p>
          </div>
        </td>
      </tr>
      <tr>
        <td style="background-color:#F8FAFC;padding:14px 28px;border-top:1px solid #E2E8F0;">
          <p style="margin:0;font-size:12px;color:#64748B;">Sent directly from the Nirmaan Innovations website contact form.</p>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

export const submitContactInquiry = createServerFn({ method: "POST" })
  .validator(contactFormSchema)
  .handler(async ({ data }): Promise<ContactSubmissionResult> => {
    // Silently accept bot submissions that populate the hidden honeypot field
    if (data.honeypot && data.honeypot.trim().length > 0) {
      return { ok: true };
    }

    const clientIp = getRequestIP({ xForwardedFor: true }) ?? "unknown";
    if (isRateLimited(clientIp)) {
      return {
        ok: false,
        error: "Too many inquiries submitted recently. Please wait a few minutes and try again.",
      };
    }

    const smtpHost = process.env["SMTP_HOST"]?.trim();
    const smtpPortRaw = process.env["SMTP_PORT"]?.trim();
    const smtpPort = smtpPortRaw ? Number.parseInt(smtpPortRaw, 10) : 465;
    const smtpSecureRaw = process.env["SMTP_SECURE"]?.trim().toLowerCase();
    const smtpSecure =
      smtpSecureRaw === "true" ? true : smtpSecureRaw === "false" ? false : smtpPort === 465;
    const smtpUser = process.env["SMTP_USER"]?.trim();
    const smtpPass = process.env["SMTP_PASS"]?.trim();
    const recipient = process.env["CONTACT_TO_EMAIL"]?.trim() || DEFAULT_CONTACT_RECIPIENT;
    const rawFrom = process.env["SMTP_FROM"]?.trim();
    // Node's --env-file truncates unquoted `SMTP_FROM="Name" <email>` to just `Name`;
    // fall back to pairing that display name with SMTP_USER when no `@` is present.
    const fromAddress =
      rawFrom && rawFrom.includes("@")
        ? rawFrom
        : smtpUser
          ? { name: rawFrom || "Nirmaan Innovations", address: smtpUser }
          : "";

    if (!smtpHost || !Number.isFinite(smtpPort) || !smtpUser || !smtpPass || !fromAddress) {
      console.error("[contact] SMTP configuration is incomplete.", {
        hasHost: Boolean(smtpHost),
        validPort: Number.isFinite(smtpPort),
        hasUser: Boolean(smtpUser),
        hasPass: Boolean(smtpPass),
      });
      return {
        ok: false,
        error: `Email delivery is temporarily unavailable. Please reach us directly at ${DEFAULT_CONTACT_RECIPIENT}.`,
      };
    }

    const safeName = sanitizeHeaderValue(data.name);
    const safeEmail = sanitizeHeaderValue(data.email);
    const safePhone = sanitizeHeaderValue(data.phone);
    const subject = `New Project Inquiry – ${safeName}`;
    const submittedAt =
      new Date().toLocaleString("en-IN", {
        dateStyle: "medium",
        timeStyle: "short",
        timeZone: "Asia/Kolkata",
      }) + " IST";

    const textBody = [
      "New Project Inquiry — Nirmaan Innovations",
      "",
      `Full Name: ${safeName}`,
      `Email Address: ${safeEmail}`,
      `Phone Number: ${safePhone}`,
      `Submitted At: ${submittedAt}`,
      "",
      "Project Description:",
      data.message.trim(),
    ].join("\n");

    const htmlBody = buildEmailHtml({
      name: safeName,
      email: safeEmail,
      phone: safePhone,
      message: data.message.trim(),
      submittedAt,
    });

    try {
      const nodemailer = await import("nodemailer");
      const transporter = nodemailer.default.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpSecure,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      await transporter.sendMail({
        from: fromAddress,
        to: recipient,
        replyTo: {
          name: safeName,
          address: safeEmail,
        },
        subject,
        text: textBody,
        html: htmlBody,
      });

      return { ok: true };
    } catch (error) {
      console.error("[contact] Failed to send inquiry email:", error);
      return {
        ok: false,
        error: `Unable to send your inquiry right now. Please try again or reach us at ${DEFAULT_CONTACT_RECIPIENT}.`,
      };
    }
  });
