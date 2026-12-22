// api/_lib/contactEmail.js
// Shared validation + email formatting for the contact / inquiry form.
// Used by both the Vercel function (api/contact.js) and the local Express
// server (server/index.js). Vercel does not expose files in folders that
// start with "_" as routes.

export const CONTACT_TO = "aerofcrit0@gmail.com";

// Keep in sync with src/data/inquiries.js
const INQUIRY_LABELS = {
  sponsorship: "Sponsorship & Partnerships",
  collaboration: "Workshop / Event Collaboration",
  technical: "Technical & Media Query",
  general: "General",
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function escapeHtml(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

// Strips CR/LF and other control characters so user input can never
// inject extra headers (e.g. "Bcc:") into the outgoing email.
export function sanitizeHeaderValue(str = "") {
  return String(str)
    .replace(/[\r\n]+/g, " ")
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g, "")
    .trim();
}

const str = (v) => (typeof v === "string" ? v : v == null ? "" : String(v));

/**
 * Validates a submission and builds the email.
 * Returns { error, status } on bad input, { honeypot: true } for bots, or { mail }.
 */
export function buildContactEmail(body = {}) {
  let name = str(body.name).trim();
  const email = str(body.email).trim();
  let subject = str(body.subject).trim();
  const message = str(body.message);
  const inquiryType = Object.hasOwn(INQUIRY_LABELS, body.inquiryType) ? body.inquiryType : "general";

  // Honeypot — hidden field real users never fill in.
  if (body.company) return { honeypot: true };

  if (!name || !email || !message.trim()) return { status: 400, error: "Name, email, and message are required." };
  if (name.length > 200 || subject.length > 200) return { status: 400, error: "Input is too long." };
  // Check the length first: EMAIL_RE gets very slow on long crafted input.
  if (email.length > 254 || !EMAIL_RE.test(email)) return { status: 400, error: "Please provide a valid email address." };
  if (message.length > 5000) return { status: 400, error: "Message is too long." };

  // Optional structured fields from the inquiry tabs: [{ label, value }]
  const rawDetails = Array.isArray(body.details) ? body.details : [];
  if (rawDetails.length > 12) return { status: 400, error: "Too many fields." };
  const details = [];
  for (const d of rawDetails) {
    const label = sanitizeHeaderValue(str(d?.label)).slice(0, 60);
    const value = str(d?.value).trim();
    if (!label || !value) continue;
    if (value.length > 300) return { status: 400, error: `"${label}" is too long.` };
    details.push({ label, value });
  }

  name = sanitizeHeaderValue(name);
  subject = sanitizeHeaderValue(subject);
  const typeLabel = INQUIRY_LABELS[inquiryType];
  const mailSubject = `[${typeLabel}] ${(subject || "New message from " + name).slice(0, 120)}`;

  const rows = [
    ["Inquiry type", typeLabel],
    ["Name", name],
    ["Email", email],
    ...details.map((d) => [d.label, d.value]),
  ];

  const text =
    `New ${typeLabel.toLowerCase()} enquiry from the website\n\n` +
    rows.map(([k, v]) => `${k}: ${v}`).join("\n") +
    `\n\nMessage:\n${message}`;

  const html =
    `<h2 style="margin:0 0 12px">New enquiry: ${escapeHtml(typeLabel)}</h2>` +
    `<table cellpadding="6" style="border-collapse:collapse;font-size:14px">` +
    rows
      .map(
        ([k, v]) =>
          `<tr><td style="color:#666;vertical-align:top;white-space:nowrap"><strong>${escapeHtml(k)}</strong></td><td>${escapeHtml(v)}</td></tr>`
      )
      .join("") +
    `</table>` +
    `<p style="margin-top:16px"><strong>Message:</strong><br/>${escapeHtml(message).replace(/\n/g, "<br/>")}</p>`;

  return { mail: { to: CONTACT_TO, replyTo: email, subject: mailSubject, text, html } };
}
