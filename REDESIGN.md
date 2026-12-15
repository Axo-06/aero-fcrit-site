# Aero FCRIT redesign: "Matte-glossy hangar"

## 1. Design rationale

The site now reads as an engineering organisation rather than a club page. Hangar greens stay dominant on matte, noise-textured surfaces; gloss is used sparingly, as 1px top highlights, soft specular gradients and glass on the nav, lightbox and CTAs only. Brass marks action and achievement, cyan carries technical linework and data, and signal orange appears only as status dots. Big Shoulders sets tight uppercase headlines over Plex Sans body copy, with Plex Mono for every label, index and spec, which gives the spec-sheet feel. The hero is full-bleed onboard flight footage from the club's own aircraft, graded dark under the headline, with a glass feed label. Motion is calm: one easing curve, no springs that overshoot, transform/opacity only, and `prefers-reduced-motion` respected throughout. Every number on the site is computed from the data files, so stats stay true as results are added.

**New dependencies: none.** Everything uses the existing stack (motion, CVA, Radix Slot, lucide, tailwind-merge). The lightbox and masonry are in-house.

## 2. What changed

**Routes** (all lazy-loaded, per-page title/description/OG/canonical):
`/` · `/projects` · `/projects/:slug` · `/gallery` (supports `?photo=<id>`) · `/achievements` · `/team` · `/about` · `/sponsors` · `/news` · `/faq` · `/blog` · `/blog/:slug` · `/contact` (supports `?type=`) · 404.
Redirects: `/join` → `/contact?type=general`, `/fleet` → `/projects`.

> **Dec 2026 additions** (blog, 3D CAD viewer, inquiry hub, Ctrl+K search, division inspector): see [`README.md`](README.md). Existing URLs are unchanged.

**Kept as-is:** the Express + Nodemailer backend (`server/`, `api/contact.js`), the contact payload shape (`name, email, subject, message, company` honeypot), the `vercel.json` SPA rewrite (cache headers added), fonts, palette, sponsorship deck PDF, member-portal link.

**Carried over verbatim into data files:** the full competition record, the 35-person roster, faculty, sponsor tiers, FAQ, news.

**Removed** (still in git history): the news ticker, contrail cursor, click sounds, flight-sim/keyboard easter eggs, console art, black-hole/liquid-glass demo components, the auto-hiding hero, and the already-hidden Aircraft/Drones/Alumni pages. (The Blog page was later rebuilt; see README.) The unused legacy component files were deleted in Dec 2026. These were the "gimmick" layer the brief asked to drop. The photos from `src/assets/` now live, optimised, in `public/images/`. The two videos (`first_flight.mp4`, `Special_Clip.mp4`) are no longer used. They remain in git history: `git checkout HEAD -- src/assets/first_flight.mp4` restores one.

## 3. File tree

```
src/
  main.jsx  App.jsx  index.css
  lib/        utils.js (cn) · motion.js · image.js · usePageMeta.js · useMediaQuery.js
  data/       site.js · projects.js · gallery.js · team.js · achievements.js · content.js
  components/
    ui/       Button · Card · Badge · Container · Section · CornerMarks · Reveal · CountUp · Magnetic · MaskedLines · SmartImage
    layout/   Navbar · Footer · Logo · PageTransition · ScrollProgress
    sections/ Hero · CredibilityStrip · Capabilities · FeaturedProjects · ProjectCard · ProcessTimeline · GalleryPreview · AchievementsPreview · JoinCTA · PageHeader
    gallery/  GalleryGrid · GalleryTile · Lightbox · FilterBar
    art/      AirfoilIcon
  pages/      Home · Projects · ProjectDetail · Gallery · Team · Achievements · About · Sponsors · News · FAQ · Contact · NotFound
scripts/make-variants.mjs        image → -sm/-md/-lg WebP (sharp via npx)
docs/ASSETS.md                   full image asset map + 30-second gallery how-to
public/images/…                  your 8 photos converted (gallery variants, covers, about, achievement crops) + logo
public/media/hero/               hero video (0.9–1.2 MB) + poster
public/icons/ · public/og/       app icons + 1200×630 share card (generated from the crest + AeroTHON photo)
tailwind.config.js  index.html  vercel.json  package.json (one script alias added)  public/sitemap.xml
```

## 4. Gallery system (summary)

- **Data-driven:** `src/data/gallery.js`. One object per photo; no component edits needed. See `docs/ASSETS.md`.
- **Masonry without JS:** CSS grid whose row height is 1/24 of a column width (container query units), so each tile spans `round(24·h/w)` rows and keeps its aspect ratio with zero layout shift. 1 column below 640px, 2 at 640px and up, 3 at 1024px and up, 4 at 1440px and up.
- **Lightbox:** shared-element open from the tile (`layoutId`), blurred backdrop, prev/next, ← → Esc, touch swipe, focus trap, focus restored to the current photo's tile, body scroll lock, `aria-modal`, caption + `07 / 18` counter, large variant only, neighbours preloaded.
- **Missing files** render a blueprint placeholder with the expected path; on touch screens captions are always visible.

Tested: keyboard open → arrow → Tab trap → Esc focus return; filter; deep link; real touch swipe; contact form validation/error/success; no horizontal overflow on any route at 360 / 768 / 1024; zero console errors.

## 5. Apply to your repo

The zip contains the full project except `.git`, `node_modules`, `dist` and `server/.env`. From your existing local repo:

```bash
git checkout -b redesign
rm -rf src                     # old components are replaced wholesale
# copy everything from the zip's AERO-FCRIT/ folder over your repo folder, then:
npm install                    # no new packages; lockfile unchanged
git add -A && git status       # review, then commit
```

## 6. Run & deploy

```bash
npm install
npm run dev:all      # Vite on :5173 + contact API on :4000 (needs server/.env, see server/.env.example)
npm run build        # production build → dist/
npm run preview      # serve the build locally
```

**Vercel:** push to the connected repo; no config changes are needed. `api/contact.js` deploys as a serverless function. Keep these env vars set in the Vercel project: `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, and `SMTP_PASS`. Contact submissions are sent to `aerofcrit0@gmail.com`; `ALLOWED_ORIGINS` is optional for additional cross-origin callers. Same-origin requests are accepted automatically. Static files take precedence over the SPA rewrite, so missing images fall back to the placeholder tile rather than a broken icon.

## 7. Checklist: things to customise before launch

**Facts I could not verify (search the code for `PLACEHOLDER` / `REPLACE`):**
- [ ] `src/data/site.js` → `SITE.url` (production domain, also in `index.html` and `public/sitemap.xml`), `coords` (approximate), `CONTACT.address` (sector/PIN added by me).
- [ ] `src/data/projects.js`: wingspan, MTOW and endurance for every airframe except the AeroTHON quad's weight and components (those come from the team's build sheet). The DDC 2026 airfoil, construction and propulsion are invented; so are the twin-boom year/status and the ADDC quad's frame size.
- [ ] Project `description` paragraphs and `highlights` in `projects.js`. The AeroTHON quad's is written from the build details; the other four contain prompt text marked `// REPLACE` that shows on the site until you replace it.
- [ ] Gallery captions and years on the 8 real photos marked `// REPLACE` (e.g. which event the Prathyusha/SAEINDIA photo is from).
- [ ] 10 placeholder gallery entries: replace them with real photos, or delete the objects.
- [ ] Capabilities, process and principles copy in `site.js` was written for the redesign; check that it matches how the club actually works.

**Data inconsistencies carried over from the old site:**
- [ ] `achievements.js` lists two Team Garuda results for SAEISS DDC 2026 (AIR 1 and AIR 7 overall). Confirm whether these are different categories, or whether one is outdated.
- [ ] `team.js`: Rucha Manorkar's role says Avionics Head, but her division is Propulsion.
- [ ] Confirm the roster and leadership reflect the current season.

**Images** (full list in `docs/ASSETS.md`):
- [ ] Portraits for all 35 members (`/images/team/<firstname-lastname>.webp`, 800×1000). Initials show until each is added.
- [ ] Achievement photos: one per result, file names already set in `achievements.js` (see `docs/ASSETS.md`). Results without a photo stay plain.
- [ ] Hero: `HERO_CAPTION` in `Hero.jsx` (which airframe the FPV clip is from); swap in a sharper flight video when you have one.
- [ ] Project covers: tilt-VTOL; better-resolution covers for the DDC and ADDC airframes (current ones are 800px wide).
- [ ] Vector logo (`aero-fcrit-logo.svg`) to replace the PNG crest.
- [ ] Sponsor logos → `SPONSORS` array in `src/data/content.js`.

**Links & stats:**
- [ ] `LATEST` headline in `site.js` (hero status line).
- [ ] Home stats are computed from the roster and record. If you want "flight hours" or "airframes built" instead, add the numbers to `CredibilityStrip.jsx`.
- [ ] Social links and the member-portal URL in `site.js`.
