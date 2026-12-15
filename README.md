# Aero FCRIT website

Official site of Aero FCRIT, the aeromodelling and UAV club of Fr. C. Rodrigues Institute of Technology, Vashi:
**Team Garuda** (fixed-wing) and **Team Thestral** (multirotor).

Vite + React 18, Tailwind CSS 3, `motion`, React Router 6. Contact form email via a Vercel serverless function
(`api/contact.js`) or the local Express server (`server/`). Design system notes: [`REDESIGN.md`](REDESIGN.md).
Image conventions: [`docs/ASSETS.md`](docs/ASSETS.md).

```bash
npm install
npm run dev        # site on http://localhost:5173
npm run dev:all    # site + contact API on :4000 (needs server/.env, see server/.env.example)
npm run build      # production build → dist/
npm run preview    # serve the build
```

Pushing to `main` deploys on Vercel. Required Vercel env vars: `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`.

---

## Add a blog post

1. Copy `src/content/blog/_TEMPLATE.md` to `src/content/blog/<post-slug>.md`.
   The file name is the URL: `/blog/<post-slug>` (lowercase, hyphens).
2. Fill in the frontmatter:

   ```yaml
   ---
   title: "How a multirotor holds a hover"
   summary: "One or two sentences for cards and the article header."
   date: 2026-12-15
   author: "Full Name"
   authorRole: "Team Thestral · Avionics"      # optional
   category: "UAV Tech"                         # see list below
   tags: [pid, flight-controller]               # optional
   cover: /images/blog/<post-slug>/cover.webp   # optional, 1600×1000 works well
   coverAlt: "Describe the cover photo"
   featured: false                              # true = large card at the top of /blog
   draft: false                                 # true = visible in `npm run dev` only
   ---
   ```

   **Categories:** `UAV Tech` · `Aerodynamics` · `Team Garuda` · `Team Thestral` · `Competitions` · `Workshops`
3. Write the body in Markdown. Put images in `public/images/blog/<post-slug>/`.
   - `##` / `###` headings build the sticky **Table of Contents** automatically.
   - Callouts: start a quote with `[!NOTE]`, `[!TIP]`, `[!KEY]` or `[!WARNING]`.
   - Captioned figure: `![alt text](/images/blog/<slug>/fig.webp "Fig. 1 — Caption")`
   - Tables, lists, code and inline SVG diagrams all work.
4. Commit and push. Read time, related articles, the home-page "Latest from the Blog" grid,
   the Blog nav link, the Ctrl+K search entry and the sitemap entry all update automatically.
   (The Blog link and home section stay hidden until the first non-draft post exists.)

## Add the 3D CAD models

Drop the exports in `public/models/` with these names and push:

- `public/models/thestral.glb`: Team Thestral drone (AeroTHON 2026 project page)
- `public/models/garuda.glb`: Team Garuda plane (DDC 2026 Fixed-Wing project page)

Until a file is there, the page shows the cover photo and a labelled placeholder preview.
Using `.stl`, `.obj` or `.gltf`, a Z-up CAD export, or another project: change `modelUrl` /
`modelUpAxis` / `modelRotation` in `src/data/projects.js`. Full guide: [`docs/CAD-MODELS.md`](docs/CAD-MODELS.md).

The viewer rotates freely in every direction (no angle locks), pans, zooms, and has Reset View,
Auto-Rotate (off by default), Wireframe/Solid and Fullscreen. three.js only downloads on project pages.

## Colour theme

The site uses the **Stratos Navy** palette: CSS variables in `:root` in `src/index.css`, read by
Tailwind (`tailwind.config.js`). Division colours: `garuda` (`#ff8f45`) and `thestral` (`#4fe0c6`);
use `divisionText()` / `divisionBg()` from `src/lib/division.js` or the Badge `tone="garuda"|"thestral"`.
Compare other palettes at `/theme-preview` (palettes live in `src/theme/palettes.js`).

## Contact & sponsorship hub

Inquiry tabs and their extra fields live in `src/data/inquiries.js`. Each submission is emailed to
`aerofcrit0@gmail.com` with the inquiry type in the subject and the extra fields listed in a table
(`api/_lib/contactEmail.js`, shared by the Vercel function and the local server).
Deep links: `/contact?type=sponsorship|collaboration|technical|general`, and
`/contact?type=sponsorship&tier=Technical%20Partner` preselects a tier.

## Site-wide search (Ctrl+K / ⌘K)

Press **Ctrl+K**, **⌘K** or **/** anywhere, or use the search button in the nav. The index is built from the
data files (pages, divisions, projects and their 3D models, blog posts, competition results, contact
options), so new content appears without extra work: `src/components/command/paletteIndex.js`.

## Division inspector

The Garuda vs Thestral comparison on the home page reads spec-sheet rows from each division's flagship
project. Choose the flagship and rows in `INSPECTOR` in `src/data/site.js`.
