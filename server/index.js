// server/index.js
// Minimal Express backend with a single endpoint that emails the
// contact form submission to you via Nodemailer.

import express from "express";
import cors from "cors";
import nodemailer from "nodemailer";
import "dotenv/config";
import { sendAutoReply } from "../api/_lib/autoReply.js";
import { overSharedLimit, verifyTurnstile } from "../api/_lib/protect.js";
import alumniHandler from "../api/alumni.js";
import { buildContactEmail } from "../api/_lib/contactEmail.js";

const app = express();
const PORT = process.env.PORT || 4000;

// Number of reverse proxies in front of this server. The default (0) ignores
// X-Forwarded-For, so callers can't fake their IP to get past the rate limit.
app.set("trust proxy", Number(process.env.TRUST_PROXY || 0));

// Same-host requests are accepted automatically. Set ALLOWED_ORIGINS as a
// comma-separated list to permit additional cross-origin callers.
const allowedOrigins = (process.env.ALLOWED_ORIGINS || "")
  .split(",")
  .map((o) => o.trim())
  .filter(Boolean);

function isSameOrigin(origin, host) {
  if (!host) return false;
  try {
    return new URL(origin).host.toLowerCase() === host.toLowerCase();
  } catch {
    return false;
  }
}

app.use((req, res, next) => {
  const origin = req.headers.origin;
  const allowed =
    !origin ||
    isSameOrigin(origin, req.headers.host) ||
    allowedOrigins.includes(origin);

  if (!allowed) return res.status(403).json({ error: "Origin not allowed." });
  if (!origin) return next();
  return cors({ origin })(req, res, next);
});
// The alumni form carries a photo, so it gets a larger limit
app.use("/api/alumni", express.json({ limit: "2mb" }));
app.use(express.json({ limit: "20kb" }));

// Basic in-memory rate limiter: max 5 submissions per IP per 10 minutes.
// Not production-grade (resets on restart, per-process only) but stops
// naive spam/abuse without adding another dependency.
const submissions = new Map(); // ip -> [timestamps]
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;

function isRateLimited(ip) {
  const now = Date.now();
  const timestamps = (submissions.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  timestamps.push(now);
  submissions.set(ip, timestamps);
  return timestamps.length > MAX_PER_WINDOW;
}

// Periodically drop IPs with no recent activity so the map can't grow
// unbounded for the life of the process.
setInterval(() => {
  const now = Date.now();
  for (const [ip, timestamps] of submissions) {
    const recent = timestamps.filter((t) => now - t < WINDOW_MS);
    if (recent.length === 0) submissions.delete(ip);
    else submissions.set(ip, recent);
  }
}, WINDOW_MS).unref();

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT || 587),
  secure: process.env.SMTP_SECURE === "true", // true for port 465, false for 587/25
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

app.post("/api/contact", async (req, res) => {
  try {
    const ip = req.ip || req.socket.remoteAddress;
    if (isRateLimited(ip) || (await overSharedLimit(`contact:${ip}`, MAX_PER_WINDOW, WINDOW_MS / 1000))) {
      return res.status(429).json({ error: "Too many submissions. Please try again later." });
    }

    const result = buildContactEmail(req.body || {});
    // Honeypot hit: silently pretend success
    if (result.honeypot) return res.json({ ok: true });
    if (result.error) return res.status(result.status).json({ error: result.error });
    if (!(await verifyTurnstile(req.body?.turnstileToken, ip))) {
      return res.status(400).json({ error: "The spam check didn't pass. Please try again." });
    }

    await transporter.sendMail({
      from: `"Aero FCRIT Website" <${process.env.SMTP_USER}>`,
      ...result.mail,
    });

    await sendAutoReply(transporter, result.mail.replyTo);

    res.json({ ok: true });
  } catch (err) {
    console.error("Contact form error:", err);
    res.status(500).json({ error: "Something went wrong sending your message. Please try again later." });
  }
});

app.post("/api/alumni", alumniHandler);

app.get("/api/health", (_req, res) => res.json({ ok: true }));

app.listen(PORT, () => {
  console.log(`Contact form API listening on http://localhost:${PORT}`);
});
