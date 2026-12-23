// Link previews: WhatsApp, LinkedIn etc. don't run JavaScript, so at build time
// write one HTML file per page with that page's title, description and image.
// Keep the text in step with the usePageMeta() calls in src/pages.
import fs from "node:fs";
import path from "node:path";
import { PROJECTS } from "./src/data/projects.js";
import { SITE } from "./src/data/site.js";
import { readAlumni } from "./vite-plugin-alumni.js";
import { parseFrontmatter } from "./vite-plugin-blog.js";

const PAGES = [
  ["/projects", "Fleet", "Fixed-wing aircraft and autonomous multirotors designed and flown by Aero FCRIT, with spec sheets."],
  ["/gallery", "Gallery", "Builds, flight tests, competitions and workshop photos from Aero FCRIT."],
  ["/achievements", "Flight record", "National ranks, titles and prize money won by Aero FCRIT's Team Garuda and Team Thestral since 2020."],
  ["/team", "Team", "Faculty advisors, leadership and sub-teams of Aero FCRIT: Team Garuda (fixed-wing) and Team Thestral (multirotor)."],
  ["/about", "About", "Mission, history and faculty of Aero FCRIT, the SAE India student-chapter UAV club at FCRIT Vashi."],
  ["/sponsors", "Sponsors", "Partner with Aero FCRIT: put your components and brand on national-winning UAVs. Sponsorship tiers and deck."],
  ["/airborne", "Airborne 2027", "Airborne 2027 registrations are live. Register and view the brochure."],
  ["/news", "News", "Latest results, builds and announcements from Aero FCRIT."],
  ["/faq", "FAQ", "Joining, time commitment, fees and sponsorship: common questions about Aero FCRIT."],
  ["/contact", "Contact & Sponsorship", "Sponsor or partner with Aero FCRIT, invite us for a workshop or event, send a technical or media query, or ask about joining the club."],
];

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const absolute = (src) => (/^https?:/.test(src) ? src : SITE.url + encodeURI(src));

export function pageHtml(template, route, title, description, image) {
  const t = esc(`${title} — ${SITE.name}`);
  const values = {
    description: esc(description),
    "og:title": t,
    "og:description": esc(description),
    "og:url": esc(SITE.url + route),
    "og:image": esc(absolute(image || SITE.ogImage)),
    "twitter:title": t,
    "twitter:description": esc(description),
    "twitter:image": esc(absolute(image || SITE.ogImage)),
  };
  let html = template
    .replace(/<title>[\s\S]*?<\/title>/, () => `<title>${t}</title>`)
    .replace(/(<link\s+rel="canonical"\s+href=")[^"]*/, (_, a) => a + esc(SITE.url + route));
  for (const [key, value] of Object.entries(values)) {
    html = html.replace(new RegExp(`(<meta\\s+(?:name|property)="${key}"\\s+content=")[^"]*`), (_, a) => a + value);
  }
  // These described the home page image only
  if (image) html = html.replace(/\s*<meta\s+property="og:image:(width|height|alt)"[^>]*>/g, "");
  return html;
}

function blogPages(root) {
  const folder = path.resolve(root, "src/content/blog");
  return fs
    .readdirSync(folder)
    .filter((f) => f.endsWith(".md") && !f.startsWith("_"))
    .map((f) => ({ slug: f.slice(0, -3), ...parseFrontmatter(fs.readFileSync(path.join(folder, f), "utf8")).data }))
    .filter((p) => p.title && !p.draft)
    .map((p) => [`/blog/${p.slug}`, p.title, p.summary || SITE.description, p.cover]);
}

export default function metaPlugin() {
  let root;
  let out;
  return {
    name: "aero-meta",
    apply: "build",
    configResolved(c) {
      root = c.root;
      out = path.resolve(c.root, c.build.outDir);
    },
    closeBundle() {
      const index = path.join(out, "index.html");
      if (!fs.existsSync(index)) return;
      const template = fs.readFileSync(index, "utf8");
      const posts = blogPages(root);
      const alumni = readAlumni(root, true).length > 0;
      const pages = [
        ...PAGES,
        ...PROJECTS.map((p) => [`/projects/${p.slug}`, p.name, p.summary, p.cover]),
        ...(posts.length ? [["/blog", "Aero Blog", "Articles on aerospace, aviation, UAV technology, aeromodelling and club life from Aero FCRIT."], ...posts] : []),
        ...(alumni ? [["/alumni", "Alumni", "Where Aero FCRIT members went next, in their own words."]] : []),
      ];
      for (const [route, ...meta] of pages) {
        const dir = path.join(out, route);
        fs.mkdirSync(dir, { recursive: true });
        fs.writeFileSync(path.join(dir, "index.html"), pageHtml(template, route, ...meta));
      }
      const sitemap = path.join(out, "sitemap.xml");
      if (alumni && fs.existsSync(sitemap)) {
        const xml = fs.readFileSync(sitemap, "utf8");
        fs.writeFileSync(sitemap, xml.replace("</urlset>", `  <url><loc>${SITE.url}/alumni</loc></url>\n</urlset>`));
      }
    },
  };
}
