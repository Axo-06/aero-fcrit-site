// vite-plugin-blog.js
// Exposes `virtual:blog-index`: metadata (frontmatter + read time) for every
// Markdown post in src/content/blog/. Article bodies are NOT included here;
// they are lazy-loaded per article (see src/lib/blog.js), so the main bundle
// stays small no matter how many posts are added.
//
// Rules
//   - One post per file: src/content/blog/<slug>.md  (the file name is the URL slug)
//   - Files starting with "_" are ignored (templates, notes)
//   - `draft: true` posts show in `npm run dev` only, never in production builds

import fs from "node:fs";
import path from "node:path";

const VIRTUAL_ID = "virtual:blog-index";
const RESOLVED_ID = "\0" + VIRTUAL_ID;

export const BLOG_CATEGORIES = ["UAV Tech", "Aerodynamics", "Team Garuda", "Team Thestral", "Competitions", "Workshops"];

/** Minimal frontmatter parser: `key: value` lines, quoted strings, booleans and [a, b] lists. */
export function parseFrontmatter(src) {
  const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(src);
  if (!m) return { data: {}, body: src };
  const data = {};
  for (const line of m[1].split(/\r?\n/)) {
    const kv = /^([A-Za-z][\w-]*)\s*:\s*(.*)$/.exec(line.trim());
    if (!kv) continue;
    let v = kv[2].trim();
    if (/^\[.*\]$/.test(v)) {
      v = v
        .slice(1, -1)
        .split(",")
        .map((s) => s.trim().replace(/^["']|["']$/g, ""))
        .filter(Boolean);
    } else if (v === "true" || v === "false") {
      v = v === "true";
    } else {
      v = v.replace(/^["'](.*)["']$/, "$1");
    }
    data[kv[1]] = v;
  }
  return { data, body: src.slice(m[0].length) };
}

function readTime(body) {
  const words = body
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/<[^>]+>/g, " ")
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

export default function blogPlugin({ dir = "src/content/blog" } = {}) {
  let root = process.cwd();
  let isBuild = false;
  const abs = () => path.resolve(root, dir);

  function collect(ctx) {
    const folder = abs();
    if (!fs.existsSync(folder)) return [];
    const posts = [];
    for (const file of fs.readdirSync(folder)) {
      if (!file.endsWith(".md") || file.startsWith("_")) continue;
      const full = path.join(folder, file);
      ctx?.addWatchFile?.(full);
      const { data, body } = parseFrontmatter(fs.readFileSync(full, "utf8"));
      if (isBuild && data.draft) continue;
      const slug = file.replace(/\.md$/, "");
      if (!data.title) {
        ctx?.warn?.(`[blog] ${file} has no "title" in its frontmatter; skipped.`);
        continue;
      }
      if (data.category && !BLOG_CATEGORIES.includes(data.category)) {
        ctx?.warn?.(`[blog] ${file}: unknown category "${data.category}". Use one of: ${BLOG_CATEGORIES.join(", ")}`);
      }
      posts.push({
        slug,
        title: data.title,
        summary: data.summary || "",
        date: data.date || "",
        author: data.author || "Aero FCRIT",
        authorRole: data.authorRole || "",
        category: data.category || "UAV Tech",
        tags: Array.isArray(data.tags) ? data.tags : [],
        cover: data.cover || "",
        coverAlt: data.coverAlt || data.title,
        featured: !!data.featured,
        draft: !!data.draft,
        readTime: readTime(body),
      });
    }
    // Newest first; undated posts last
    return posts.sort((a, b) => String(b.date).localeCompare(String(a.date)));
  }

  return {
    name: "aero-blog",
    configResolved(config) {
      root = config.root;
      isBuild = config.command === "build";
    },
    resolveId(id) {
      if (id === VIRTUAL_ID) return RESOLVED_ID;
    },
    load(id) {
      if (id !== RESOLVED_ID) return;
      const posts = collect(this);
      return `export const POSTS = ${JSON.stringify(posts)};\nexport const CATEGORIES = ${JSON.stringify(BLOG_CATEGORIES)};`;
    },
    // Production build: append /blog and published post URLs to dist/sitemap.xml (only when posts exist)
    writeBundle(options) {
      const out = path.join(options.dir || path.resolve(root, "dist"), "sitemap.xml");
      if (!fs.existsSync(out)) return;
      const xml = fs.readFileSync(out, "utf8");
      const base = (/<loc>(https?:\/\/[^/<]+)/.exec(xml) || [])[1];
      if (!base) return;
      const posts = collect();
      if (!posts.length) return;
      const urls = [`  <url><loc>${base}/blog</loc></url>`, ...posts
        .map((p) => `  <url><loc>${base}/blog/${p.slug}</loc>${p.date ? `<lastmod>${p.date}</lastmod>` : ""}</url>`)
        ].join("\n");
      fs.writeFileSync(out, xml.replace("</urlset>", `${urls}\n</urlset>`));
    },
    configureServer(server) {
      // New / deleted / edited posts refresh the index during `npm run dev`
      const refresh = (file) => {
        if (!file.startsWith(abs()) || !file.endsWith(".md")) return;
        const mod = server.moduleGraph.getModuleById(RESOLVED_ID);
        if (mod) {
          server.moduleGraph.invalidateModule(mod);
          server.ws.send({ type: "full-reload" });
        }
      };
      server.watcher.add(abs());
      server.watcher.on("add", refresh);
      server.watcher.on("unlink", refresh);
      server.watcher.on("change", refresh);
    },
  };
}
