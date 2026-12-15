// server/index.js
// Minimal Express backend with a single endpoint that emails the
// contact form submission to you via Nodemailer.

import express from "express";
import cors from "cors";
import nodemailer from "nodemailer";
import "dotenv/config";
import { buildContactEmail } from "../api/_lib/contactEmail.js";

const app = express();
const PORT = process.env.PORT || 4000;

// Trust only the first proxy hop (e.g. your reverse proxy / load balancer).
// Without this, req.ip falls back to the raw socket address and ignores
// X-Forwarded-For, which is what we want unless you know you're behind
// exactly one trusted proxy — adjust if your deployment differs.
app.set("trust proxy", 1);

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
    allowedOrigins.length === 0 ||
    isSameOrigin(origin, req.headers.host) ||
    allowedOrigins.includes(origin);

  if (!allowed) return res.status(403).json({ error: "Origin not allowed." });
  if (!origin) return next();
  return cors({ origin })(req, res, next);
});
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
    if (isRateLimited(ip)) {
      return res.status(429).json({ error: "Too many submissions. Please try again later." });
    }

    const result = buildContactEmail(req.body || {});
    // Honeypot hit: silently pretend success
    if (result.honeypot) return res.json({ ok: true });
    if (result.error) return res.status(result.status).json({ error: result.error });

    await transporter.sendMail({
      from: `"Aero FCRIT Website" <${process.env.SMTP_USER}>`,
      ...result.mail,
    });

    res.json({ ok: true });
  } catch (err) {
    console.error("Contact form error:", err);
    res.status(500).json({ error: "Something went wrong sending your message. Please try again later." });
  }
});

app.get("/api/health", (_req, res) => res.json({ ok: true }));

app.listen(PORT, () => {
  console.log(`Contact form API listening on http://localhost:${PORT}`);
});
