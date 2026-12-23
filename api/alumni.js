// POST /api/alumni: emails a testimonial and photo to the club for review.
import { buildAlumniEmail } from "./_lib/alumniEmail.js";
import { sendAutoReply } from "./_lib/autoReply.js";
import { applyCors, getTransporter, isRateLimited, MAX_PER_WINDOW, WINDOW_MS } from "./_lib/http.js";
import { overSharedLimit, verifyTurnstile } from "./_lib/protect.js";

export default async function handler(req, res) {
  if (!applyCors(req, res)) return res.status(403).json({ error: "Origin not allowed." });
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
    // req.ip is set by the local Express server; on Vercel use the edge header
    const ip = req.ip || (req.headers["x-forwarded-for"] || "").split(",")[0].trim() || "unknown";
    if (isRateLimited(`alumni:${ip}`) || (await overSharedLimit(`alumni:${ip}`, MAX_PER_WINDOW, WINDOW_MS / 1000))) {
      return res.status(429).json({ error: "Too many submissions. Please try again later." });
    }
    const result = buildAlumniEmail(req.body || {});
    if (result.honeypot) return res.status(200).json({ ok: true });
    if (result.error) return res.status(result.status).json({ error: result.error });
    if (!(await verifyTurnstile(req.body?.turnstileToken, ip))) {
      return res.status(400).json({ error: "The spam check didn't pass. Please try again." });
    }
    await getTransporter().sendMail({ from: `"Aero FCRIT Website" <${process.env.SMTP_USER}>`, ...result.mail });
    await sendAutoReply(getTransporter(), result.replyAddress);
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error("Alumni form error:", err);
    return res.status(500).json({ error: "Something went wrong. Please try again later." });
  }
}
