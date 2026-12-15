// Blog helpers.
// Metadata comes from the build-time index (vite-plugin-blog.js); bodies are
// lazy-loaded one article at a time.
import { POSTS, CATEGORIES } from "virtual:blog-index";

export { POSTS, CATEGORIES };
export const HAS_POSTS = POSTS.length > 0;

export const getPostMeta = (slug) => POSTS.find((p) => p.slug === slug);

// Lazy loaders: one chunk per article
const BODIES = import.meta.glob(["../content/blog/*.md", "!../content/blog/_*.md"], { query: "?raw", import: "default" });

export async function loadPostBody(slug) {
  const loader = BODIES[`../content/blog/${slug}.md`];
  if (!loader) return null;
  const raw = await loader();
  return raw.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, "");
}

/** Same category first, then everything else; newest first; excludes the current post. */
export function relatedPosts(post, n = 3) {
  const others = POSTS.filter((p) => p.slug !== post.slug);
  const same = others.filter((p) => p.category === post.category);
  const rest = others.filter((p) => p.category !== post.category);
  return [...same, ...rest].slice(0, n);
}

export function formatDate(d) {
  if (!d) return "";
  const date = new Date(`${d}T00:00:00`);
  if (Number.isNaN(date.getTime())) return String(d);
  return date.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

export const categoryTone = (c) => (c === "Team Garuda" ? "garuda" : c === "Team Thestral" ? "thestral" : "cyan");
