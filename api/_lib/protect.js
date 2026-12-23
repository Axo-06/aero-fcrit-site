// Spam protection shared by api/contact.js and server/index.js.
// Both services are optional: each switches on when its env vars are set.
//   TURNSTILE_SECRET_KEY                              Cloudflare Turnstile check
//   UPSTASH_REDIS_REST_URL, UPSTASH_REDIS_REST_TOKEN  rate limit shared by all instances

const TIMEOUT = 4000;

export const turnstileEnabled = () => !!process.env.TURNSTILE_SECRET_KEY;

export async function verifyTurnstile(token, ip) {
  if (!turnstileEnabled()) return true;
  if (typeof token !== "string" || !token || token.length > 2048) return false;
  try {
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: new URLSearchParams({ secret: process.env.TURNSTILE_SECRET_KEY, response: token, remoteip: ip || "" }),
      signal: AbortSignal.timeout(TIMEOUT),
    });
    return (await res.json()).success === true;
  } catch (err) {
    console.error("Turnstile check failed:", err);
    return false;
  }
}

/** Counts a hit for `key`; true once it passes `max` per window. False if Upstash isn't set up or is down. */
export async function overSharedLimit(key, max, windowSeconds) {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return false;
  try {
    const res = await fetch(`${url}/pipeline`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify([
        ["SET", key, 0, "EX", windowSeconds, "NX"],
        ["INCR", key],
      ]),
      signal: AbortSignal.timeout(TIMEOUT),
    });
    const [, count] = await res.json();
    return count.result > max;
  } catch (err) {
    console.error("Shared rate limit unavailable:", err);
    return false;
  }
}
