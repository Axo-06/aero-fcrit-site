// Mail transport, CORS and in-memory rate limit shared by the API functions.
import nodemailer from "nodemailer";

// Reused across warm invocations of the same function instance.
let transporter;
export function getTransporter() {
  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: process.env.SMTP_SECURE === "true",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });
  }
  return transporter;
}

// Restrict which origins may call this endpoint. Vercel serves this
// function on the same origin as the site by default. Same-host requests
// are always allowed; ALLOWED_ORIGINS can permit additional origins.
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

export function applyCors(req, res) {
  const origin = req.headers.origin;
  if (
    !origin ||
    isSameOrigin(origin, req.headers.host) ||
    allowedOrigins.includes(origin)
  ) {
    if (origin) res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Vary", "Origin");
    return true;
  }
  return false;
}

// Simple in-memory rate limit. Note: on Vercel this resets whenever a
// fresh function instance is spun up (cold start), so it's a light
// speed bump against spam, not a hard guarantee. For strict rate
// limiting use Vercel KV/Upstash Redis instead.
const submissions = new Map();
export const WINDOW_MS = 10 * 60 * 1000;
export const MAX_PER_WINDOW = 5;

export function isRateLimited(ip) {
  const now = Date.now();
  const timestamps = (submissions.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  timestamps.push(now);
  submissions.set(ip, timestamps);
  return timestamps.length > MAX_PER_WINDOW;
}

