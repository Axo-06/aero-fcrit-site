# Aero FCRIT: design & UX audit (Dec 2026)

> **Status (16 Dec 2026):** P1-1 to P1-5 done: partners strip with /sponsors link, divisions showcase on the home page, measured contrast >= 4.5:1 on all text, unverified specs replaced by TBD markers, heavy photos compressed to WebP (263–343 KB). Earlier (15 Dec): Stratos Navy applied site-wide. Done from the recommendations: P1-1 (partners strip + tier links on the home page), P1-3 (small-label contrast), division colours across the site, and contact routes on the home page. The divisions showcase and a home 3D section were not adopted.

Live palette review: open **`/theme-preview`** (e.g. `localhost:5173/theme-preview`).
Keys **1–4** switch palette, **hold C** (or the "Hold: live" button) to compare with the current site,
**Specs** shows hex codes and measured WCAG contrast. The page is `noindex`, not linked anywhere,
and production pages are unchanged (verified pixel-identical before/after the token refactor).

---

## 1. Current-state audit

### What already works
- **Coherent design system.** One easing curve, one type system (Big Shoulders / Plex Sans / Plex Mono),
  CVA-based components, consistent spacing. It reads as an engineering team, not a generic college club.
- **Contrast at full strength is good.** Body text 13.7:1, muted text 8.5:1 on background, CTA label on brass 7.4:1.
- **Mobile layout is solid.** No horizontal overflow on any route at 375 px; nav collapses cleanly.
- **Data-driven stats.** Member count, wins and seasons are computed, so they can't drift from the record.

### Weak spots (in priority order)

| # | Issue | Who it hurts | Evidence |
|---|---|---|---|
| 1 | **No sponsor proof on the home page.** Logos and tiers only live on `/sponsors`; the home page never says who already backs the club. | Sponsors | Home sections: hero, stats, capabilities, fleet, process, gallery, results, join. No partners. |
| 2 | **Divisions are invisible on the home page.** Garuda vs Thestral is the club's core structure, but a first-time visitor only sees it in the footer sentence and the About page. | Students, judges | Divisions section exists only on `/about`. |
| 3 | **Small labels fail contrast.** Mono labels at 0.66 rem use muted text at 60–70% opacity: **3.5–4.3 : 1 on cards** (AA needs 4.5). Affects spec-line keys, card meta, gallery captions. | Everyone, esp. outdoor/phone reading | `text-inkdim/60` ×4, `/70` ×7, `/50` ×1 in source. |
| 4 | **Placeholder data is shown as fact.** All Team Garuda specs (span, MTOW, airfoil, endurance) and some Thestral values are invented, plus 3 project photos render as blueprint tiles with file paths visible. | Judges (credibility risk) | `// PLACEHOLDER` tags in `projects.js`. |
| 5 | **Every accent is shared by both divisions.** Brass = CTA *and* Garuda-ish, cyan = data *and* Thestral-ish. Nothing lets a visitor tell which team a project, result or article belongs to at a glance. | Everyone | No division tokens existed. |
| 6 | **Heavy images.** `about-01.jpeg` 2.7 MB, `about-02.jpeg` 4 MB, `thestral-aerothon-2026-quadrotor01.jpg` 3.9 MB, served raw (no -sm/-md variants). | Phone users, Lighthouse score | `public/images/…` |
| 7 | **Home page has no route for sponsors/collaborators.** The only CTAs are "Explore the fleet" and "Join the club"; sponsorship is one secondary button at the very bottom. | Sponsors, event organisers | `Hero.jsx`, `JoinCTA.jsx` |
| 8 | **Gallery/process sections are long for little new information** relative to sponsor proof and division clarity. | Sponsors (skim readers) | Home is ~7 screens tall on desktop. |

### Journeys
- **Sponsors** need, in 30 seconds: who you are → proof (results, reach, current partners) → what they get (tiers) → how to start. Today steps 2–4 require leaving the home page.
- **Judges & faculty** need: technical depth (spec sheets, design rationale, CFD/test evidence) and honesty. Placeholder specs undercut this more than anything else.
- **Students** need: what the divisions do, time commitment, how to apply. Divisions and the joining info (8–10 h/week, ₹3,000 fee) are buried in `/about` and `/contact`.

---

## 2. Palette options

All measured with WCAG 2.1 formulas (`src/theme/palettes.js → contrastReport`). "Border" = primary text at 10% over the background.

| Role | **Hangar (live)** | **A · Hangar Refined** | **B · Stratos Navy** | **C · Carbon Afterburner** |
|---|---|---|---|---|
| Primary background | `#122420` | `#0f1f1b` | `#0b1220` | `#111214` |
| Surface / card | `#1a342c` | `#162d26` | `#111b2e` | `#18191c` |
| Elevated surface | `#213f36` | `#1f3b33` | `#18253d` | `#222428` |
| Primary text | `#f1ecdd` | `#f5f1e6` | `#eef2f8` | `#f4f2ee` |
| Muted text | `#afc0b6` | `#bfcec5` | `#a9b6c8` | `#abafb6` |
| Border / grid | `#283833` | `#26342f` | `#222836` | `#28282a` |
| Technical accent | `#7fc8be` | `#86d3c8` | `#72c7f2` | `#8fbadc` |
| **Brand accent** | `#ce9e52` | `#dcaa5e` | `#f4b440` | `#ff6b35` |
| **Team Garuda** | — (brass) | `#f0a43c` flame-gold | `#ff8f45` sunset-orange | `#ffb22e` gold |
| **Team Thestral** | — (cyan) | `#a99cff` twilight-violet | `#4fe0c6` mint | `#4cc6ff` electric-blue |

| Contrast | Live | A | B | C |
|---|---|---|---|---|
| Body text / background | 13.7 AAA | 15.1 AAA | 16.7 AAA | 16.8 AAA |
| Muted text / card | 7.0 AAA | 8.9 AAA | 8.4 AAA | 8.0 AAA |
| CTA label / brand accent | 7.4 AAA | 8.8 AAA | 10.7 AAA | 7.0 AA |
| Muted 70% label / card | **4.3 fail** | 5.2 AA | 4.8 AA | 4.6 AA |
| Garuda / Thestral on card | 5.5 / 6.9 | 7.0 / 6.2 | 7.6 / 10.5 | 9.8 / 9.1 |

**How they differ**
- **A · Hangar Refined:** lowest risk. Keeps the green identity people already recognise from posters and social, fixes the small-label contrast, and adds clearly separated division colours.
- **B · Stratos Navy:** most "aerospace programme" to sponsors and judges (avionics/defence colour language). Highest contrast overall; amber CTAs pop hardest. Loses the distinctive green.
- **C · Carbon Afterburner:** most modern/motorsport; neutral graphite makes photos, flight video and 3D models the colour. Single orange accent is bold but the CTA contrast (7.0) is the lowest of the new set.

**My recommendation:** **B (Stratos Navy)** if the main goal this season is sponsorship; **A (Hangar Refined)** if brand continuity with existing posters/merch matters more. Either way, also do recommendation P1-3 (label opacity) below, which fixes contrast in every palette.

To apply one: copy its values from `src/theme/palettes.js` into `:root` in `src/index.css` (one block, nothing else changes).

---

## 3. Prioritised recommendations

**P1: do first (high impact, low effort)**
1. **Partners strip + tier links on the home page** (shown in the preview as "Backed by industry"): greyscale logo wall, "Become a sponsor" + "Deck (PDF)" CTAs, the three tiers linking straight to the pre-filled contact form.
2. **Divisions showcase on the home page** (shown in the preview): two cards using division colours, flagship airframe, status and airframe count, linking to the flagship project.
3. **Fix small-label contrast:** never go below `text-inkdim/80` for text under 14 px (about 12 class swaps).
4. **Replace or hide placeholder specs** before judges see the site; show "TBC" rather than invented numbers.
5. **Compress the three 2.7–4 MB images** with `npm run images` and point the pages at the `-md/-lg` variants.

**P2: sponsorship & credibility**
6. Add a **reach line** to the sponsor section (Instagram followers, event footfall, competitions attended per season). Sponsors buy audience.
7. **Results timeline with photos** on `/achievements` (the file names are already set; drop the photos in).
8. **Flight-test media:** a short muted loop per flagship project (≤2 MB) next to its spec sheet; judges value evidence of flying over renders.
9. **"Partner spotlight" cards:** one line per sponsor on what they supplied ("JLC3DP: SLS frame for AeroTHON 2026"). Concrete, and it flatters the sponsor.

**P3: projects & 3D CAD**
10. **Subsystem breakdown** per project: tabs for Airframe / Propulsion / Avionics / Payload, each with 2–3 spec rows and a photo, instead of one long spec table.
11. **Exploded or annotated 3D view:** publish CAD as named parts (`motor_fr`, `battery`) so the viewer can list and highlight them; hotspots link to the subsystem tab.
12. **Design-rationale block:** "Why this configuration" plus one CFD/FEA image per airframe. This is what judges and faculty look for.

**P4: content, engagement & polish**
13. **Blog:** launch with 3–4 posts across both divisions; add author photos and a "From Team Garuda / Thestral" tag in the division colour; share cards (OG images) per post.
14. **Command palette:** add "Recent" and quick actions ("Download sponsorship deck", "Apply to join") as the empty-state list; show the ⌘K hint on first visit only.
15. **Home length:** merge "Process" into "Capabilities" and cut the gallery preview to one row; the page drops by about 1.5 screens.
16. **Performance:** preload the hero poster, keep three.js lazy (it is), and add `fetchpriority="high"` only to the hero image.
17. **Accessibility:** add a visible "Skip to content" test to QA, ensure every icon-only button has a label (done for new components), and give the decorative hero video `aria-hidden` plus a text alternative for its caption.

---

## 4. Proposed homepage order (as built in `/theme-preview`)

Hero → Numbers strip → **Divisions** → Fleet → **3D CAD** → **Latest from the blog** (+ reading sample) → National results → **Partners & tiers** → **Contact routes** → Join CTA → Footer.

The bold sections are new and exist only on the preview page until you approve them.

## 5. What changed technically
- All colours now come from CSS variables (`:root` in `src/index.css`) with identical default values; Tailwind tokens read them (`tailwind.config.js`). Two new tokens: `garuda`, `thestral`.
- Palettes: `src/theme/palettes.js` (with contrast helpers). Preview page: `src/pages/ThemePreview.jsx`.
- The 3D viewer's grid and accent colours follow the active palette.
