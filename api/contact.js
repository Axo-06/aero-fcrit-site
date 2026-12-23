// api/contact.js
// Vercel serverless function — same logic as server/index.js, adapted
// to Vercel's (req, res) function signature instead of Express routes.
// Deployed automatically at POST /api/contact.

import { applyCors, getTransporter, isRateLimited, MAX_PER_WINDOW, WINDOW_MS } from "./_lib/http.js";
import { sendAutoReply } from "./_lib/autoReply.js";
import { overSharedLimit, verifyTurnstile } from "./_lib/protect.js";
import { buildContactEmail } from "./_lib/contactEmail.js";

export default async function handler(req, res) {
  if (!applyCors(req, res)) {
    return res.status(403).json({ error: "Origin not allowed." });
  }
  if (req.method === "OPTIONS") {
    res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");
    return res.status(204).end();
  }
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    // On Vercel, x-forwarded-for is set by their edge network and the
    // first entry is the true client IP — trustworthy in that specific
    // deployment context (unlike a self-hosted box with no trusted proxy).
    const ip = (req.headers["x-forwarded-for"] || "").split(",")[0].trim() || req.socket?.remoteAddress || "unknown";
    if (isRateLimited(ip) || (await overSharedLimit(`contact:${ip}`, MAX_PER_WINDOW, WINDOW_MS / 1000))) {
      return res.status(429).json({ error: "Too many submissions. Please try again later." });
    }

    const result = buildContactEmail(req.body || {});
    if (result.honeypot) return res.status(200).json({ ok: true });
    if (result.error) return res.status(result.status).json({ error: result.error });
    if (!(await verifyTurnstile(req.body?.turnstileToken, ip))) {
      return res.status(400).json({ error: "The spam check didn't pass. Please try again." });
    }

    await getTransporter().sendMail({
      from: `"Aero FCRIT Website" <${process.env.SMTP_USER}>`,
      ...result.mail,
    });

    await sendAutoReply(getTransporter(), result.mail.replyTo);

    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error("Contact form error:", err);
    return res.status(500).json({ error: "Something went wrong sending your message. Please try again later." });
  }
}
