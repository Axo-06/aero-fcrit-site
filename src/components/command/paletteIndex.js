// Search index for the command palette, built from the site's data files,
// so new projects, posts and results show up automatically.
import { CONTACT, DIVISIONS, NAV, NAV_SECONDARY } from "../../data/site.js";
import { PROJECTS } from "../../data/projects.js";
import { RECORDS } from "../../data/achievements.js";
import { SPONSOR_DECK } from "../../data/content.js";
import { INQUIRY_TYPES } from "../../data/inquiries.js";
import { isVisible } from "../../lib/nav.js";
import { POSTS, formatDate } from "../../lib/blog.js";

// kind: "page" | "division" | "project" | "model" | "post" | "record" | "contact" | "action"
export function buildIndex() {
  const items = [];
  const add = (group, item) => items.push({ group, ...item, id: `${group}:${item.title}:${items.length}` });

  // Pages
  const pages = [{ to: "/", label: "Home" }, ...NAV.filter(isVisible), ...NAV_SECONDARY.filter(isVisible)];
  const seen = new Set();
  for (const p of pages) {
    if (seen.has(p.to)) continue;
    seen.add(p.to);
    add("Pages", { kind: "page", title: p.label === "Fleet" ? "Fleet / Projects" : p.label === "Record" ? "Competition record" : p.label, to: p.to, keywords: p.to });
  }

  // Divisions
  for (const d of DIVISIONS) {
    add("Divisions", {
      kind: "division",
      title: d.name,
      subtitle: `${d.kind} · since ${d.since}`,
      to: "/about#divisions",
      keywords: `division team ${d.text}`,
    });
  }

  // Projects & 3D models
  for (const p of PROJECTS) {
    add("Projects & 3D models", {
      kind: "project",
      title: p.name,
      subtitle: [p.team, p.category, p.year].filter(Boolean).join(" · "),
      to: `/projects/${p.slug}`,
      keywords: `project airframe fleet ${p.summary} ${p.status}`,
    });
    add("Projects & 3D models", {
      kind: "model",
      title: `${p.name}: CAD video`,
      subtitle: p.cadVideos ? "Rendered design model" : "CAD video coming soon",
      to: `/projects/${p.slug}#cad`,
      keywords: `3d cad model video turntable exploded ${p.team}`,
    });
  }

  // Blog
  for (const post of POSTS) {
    add("Blog articles", {
      kind: "post",
      title: post.title,
      subtitle: [post.category, post.author, formatDate(post.date)].filter(Boolean).join(" · "),
      to: `/blog/${post.slug}`,
      keywords: `blog article ${post.summary} ${post.tags.join(" ")}`,
    });
  }

  // Achievements
  for (const season of RECORDS) {
    for (const e of season.entries) {
      add("Achievements", {
        kind: "record",
        title: `${e.title} ${season.year}`,
        subtitle: `Team ${e.team} · ${e.rank}`,
        to: "/achievements",
        keywords: `achievement award result competition ${e.category} ${(e.subRanks || []).join(" ")}`,
      });
    }
  }

  // Contact
  for (const t of INQUIRY_TYPES) {
    add("Contact", {
      kind: "contact",
      title: t.label,
      subtitle: "Contact form",
      to: `/contact?type=${t.id}`,
      keywords: `${t.blurb} enquiry inquiry ${t.id === "general" ? "join apply membership" : ""}`,
    });
  }
  add("Contact", { kind: "action", action: "copy-email", title: "Copy club email", subtitle: CONTACT.email, keywords: "email mail address" });
  add("Contact", { kind: "action", action: "download", href: SPONSOR_DECK, title: "Download sponsorship deck", subtitle: "PDF", keywords: "sponsor deck brochure pdf tiers" });

  return items.map((it) => ({ ...it, haystack: `${it.title} ${it.subtitle || ""} ${it.keywords || ""}`.toLowerCase() }));
}

/** Every query word must appear; titles that start with the query rank first. */
export function search(items, query) {
  const q = query.trim().toLowerCase();
  if (!q) return items.filter((i) => i.group !== "Achievements" && i.kind !== "model").slice(0, 40);
  const words = q.split(/\s+/);
  const wantsModel = /\b(3d|cad|model|glb)\b/.test(q);
  return items
    .filter((i) => words.every((w) => i.haystack.includes(w)))
    .map((i) => {
      const t = i.title.toLowerCase();
      const modelBias = i.kind === "model" ? (wantsModel ? -1 : 0.5) : 0;
      const score = (t.startsWith(q) ? 0 : t.includes(q) ? 1 : 2) + modelBias;
      return { i, score };
    })
    .sort((a, b) => a.score - b.score)
    .map((x) => x.i)
    .slice(0, 50);
}
