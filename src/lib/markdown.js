// Markdown → HTML for blog articles, with the site's editorial extras:
//
//   ## Heading / ### Sub-heading   → anchored, listed in the Table of Contents
//   > [!NOTE] / [!TIP] / [!WARNING] / [!KEY]   → highlighted callout box
//   ![alt text](/images/blog/x.webp "Caption")  → figure with caption
//   Raw HTML/SVG is allowed for diagrams (posts are written by the club and
//   committed to the repo, so they are trusted content).
import { Marked, Renderer } from "marked";

const CALLOUTS = {
  NOTE: "Note",
  TIP: "Tip",
  WARNING: "Caution",
  KEY: "Key idea",
};

export function slugify(text) {
  return String(text)
    .toLowerCase()
    .replace(/<[^>]+>/g, "")
    .replace(/&[a-z]+;/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .slice(0, 80);
}

const escapeAttr = (s = "") => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

/** Returns { html, toc: [{ id, text, depth }] } */
export function renderMarkdown(src) {
  const toc = [];
  const used = new Map();

  const marked = new Marked({
    gfm: true,
    renderer: {
      heading({ tokens, depth }) {
        const text = this.parser.parseInline(tokens);
        if (depth > 3) return `<h${depth}>${text}</h${depth}>\n`;
        let id = slugify(text) || `section-${toc.length + 1}`;
        const n = used.get(id) || 0;
        used.set(id, n + 1);
        if (n) id = `${id}-${n}`;
        if (depth >= 2) toc.push({ id, text: text.replace(/<[^>]+>/g, ""), depth });
        return `<h${depth} id="${id}"><a class="anchor" href="#${id}" aria-hidden="true" tabindex="-1">#</a>${text}</h${depth}>\n`;
      },
      blockquote({ tokens }) {
        let body = this.parser.parse(tokens);
        const m = /^<p>\s*\[!(NOTE|TIP|WARNING|KEY)\]\s*(?:<br>)?\s*/i.exec(body);
        if (!m) return `<blockquote>${body}</blockquote>\n`;
        const kind = m[1].toUpperCase();
        body = body.replace(m[0], "<p>").replace(/<p>\s*<\/p>/, "");
        return `<aside class="callout callout-${kind.toLowerCase()}" role="note"><p class="callout-label">${CALLOUTS[kind]}</p>${body}</aside>\n`;
      },
      image({ href, title, text }) {
        const cap = title ? `<figcaption>${title}</figcaption>` : "";
        return `<figure><img src="${escapeAttr(href)}" alt="${escapeAttr(text)}" loading="lazy" decoding="async" />${cap}</figure>`;
      },
      paragraph({ tokens }) {
        // A paragraph that only holds an image becomes a bare <figure> (no <p> wrapper)
        if (tokens.length === 1 && tokens[0].type === "image") return this.parser.parseInline(tokens) + "\n";
        return `<p>${this.parser.parseInline(tokens)}</p>\n`;
      },
      link({ href, title, tokens }) {
        const text = this.parser.parseInline(tokens);
        const external = /^https?:\/\//.test(href);
        const t = title ? ` title="${escapeAttr(title)}"` : "";
        return external
          ? `<a href="${escapeAttr(href)}"${t} target="_blank" rel="noreferrer">${text}<span class="sr-only"> (opens in a new tab)</span></a>`
          : `<a href="${escapeAttr(href)}"${t}>${text}</a>`;
      },
      table(token) {
        // default table markup, wrapped so wide tables scroll instead of overflowing on phones
        const html = Renderer.prototype.table.call(this, token);
        return `<div class="table-wrap">${html}</div>`;
      },
    },
  });

  const html = marked.parse(src);
  return { html, toc };
}
