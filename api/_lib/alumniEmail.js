// Validates an alumni submission and builds the review email: the photo plus a
// ready-to-commit Markdown file. Nothing is published automatically.
import { CONTACT_TO, escapeHtml, sanitizeHeaderValue } from "./contactEmail.js";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_PHOTO = 1.5 * 1024 * 1024;
const DIVISIONS = ["Team Garuda", "Team Thestral"];

const line = (v, max) => (typeof v === "string" ? sanitizeHeaderValue(v.slice(0, max)) : "");
// The story is rendered as Markdown, so switch off HTML and link syntax
const plain = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/\[/g, "&#91;");

export function buildAlumniEmail(body = {}) {
  if (body.website) return { honeypot: true };
  const name = line(body.name, 100);
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const quote = line(body.quote, 300);
  const story = typeof body.story === "string" ? body.story.trim() : "";
  const role = line(body.role, 100);
  const company = line(body.company, 100);
  const linkedin = line(body.linkedin, 200);
  const division = DIVISIONS.includes(body.division) ? body.division : "";
  const batch = /^(19|20)\d\d$/.test(body.batch) ? body.batch : "";

  const bad = (error) => ({ status: 400, error });
  if (!name || !quote || !batch) return bad("Name, batch year and quote are required.");
  if (email.length > 254 || !EMAIL_RE.test(email)) return bad("Please provide a valid email address.");
  if (story.length > 3000) return bad("The story is too long.");
  if (linkedin && !/^https:\/\/([a-z]+\.)?linkedin\.com\//i.test(linkedin)) return bad("Use a full https://linkedin.com/ link.");
  if (body.consent !== true) return bad("Please agree to publication.");

  let photo;
  if (body.photo) {
    if (typeof body.photo !== "string" || body.photo.length > MAX_PHOTO * 1.4) return bad("That photo is too large.");
    photo = Buffer.from(body.photo, "base64");
    if (photo.length > MAX_PHOTO || photo[0] !== 0xff || photo[1] !== 0xd8) return bad("That photo couldn't be read.");
  }

  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "alumni";
  const fields = { name, batch, division, role, company, quote, photo: photo && `/images/alumni/${slug}.jpg`, linkedin };
  const markdown =
    "---\n" +
    Object.entries(fields)
      .filter(([, v]) => v)
      .map(([k, v]) => `${k}: "${v}"`)
      .join("\n") +
    `\nfeatured: false\ndraft: false\n---\n\n${plain(story)}\n`;

  const steps =
    `To publish: save ${slug}.md in src/content/alumni/` +
    (photo ? ` and ${slug}.jpg in public/images/alumni/` : "") +
    ", then commit and push.";
  const text = `New alumni testimonial from ${name} (${email})\n\n"${quote}"\n\n${story}\n\n${steps}`;

  return {
    mail: {
      to: CONTACT_TO,
      replyTo: { name: "", address: email },
      subject: `[Alumni testimonial] ${name}, batch of ${batch}`,
      text,
      html: `<p>${escapeHtml(text).replace(/\n/g, "<br/>")}</p>`,
      attachments: [
        { filename: `${slug}.md`, content: markdown, contentType: "text/markdown" },
        ...(photo ? [{ filename: `${slug}.jpg`, content: photo, contentType: "image/jpeg" }] : []),
      ],
    },
    replyAddress: email,
  };
}
