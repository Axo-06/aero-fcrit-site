# Image asset map

Vite serves `public/` from the site root: `public/images/gallery/builds/x-lg.webp` is referenced in code as `/images/gallery/builds/x-lg.webp`.

**Every missing file renders as a blueprint placeholder tile** (panel colour, grid, airfoil glyph, and the expected path in mono). Nothing ever shows a broken image. Each placeholder is marked in the code with `// IMAGE: <path>`, so `grep -rn "IMAGE:" src` lists them all.

✅ = already in the repo (converted from the photos that were in `src/assets`) · ⬜ = still needed

| File path | Used in | Recommended size | Aspect | What the photo should show | Status |
|---|---|---|---|---|---|
| `public/favicon.svg` | index.html | 64×64 vector | 1:1 | Line mark on dark tile | ✅ in repo |
| `public/manifest.webmanifest` | index.html | — | — | PWA manifest (existing) | ✅ in repo |
| `public/icons/apple-touch-icon.png` | index.html | 180×180 | 1:1 | Club crest on #0c1a17 | ✅ in repo |
| `public/icons/icon-192.png` | manifest | 192×192 | 1:1 | Club crest on #0c1a17 | ✅ in repo |
| `public/icons/icon-512.png` | manifest | 512×512 | 1:1 | Club crest on #0c1a17 (also maskable, keep 18% padding) | ✅ in repo |
| `public/og/og-image.jpg` | index.html, usePageMeta | 1200×630 | 1.91:1 | Social share card: hero photo, dark overlay, logo | ✅ in repo |
| `public/images/logo/aero-fcrit-logo.png` | layout/Logo.jsx | 687×298 (transparent) | 2.3:1 | Official crest, cream on transparent. Swap for `aero-fcrit-logo.svg` when a vector exists | ✅ in repo |
| `public/images/logo/aero-fcrit-mark.svg` | favicon source | 64×64 vector | 1:1 | Simplified line mark | ✅ in repo |
| `public/images/hero/hero-main.webp` | sections/Hero.jsx | 2400×1350 | 16:9 | Optional. Wide, calm shot of an aircraft in flight or on the strip at golden hour; shown at 22% opacity behind the line art | ⬜ needed |
| `public/images/hero/hero-mobile.webp` | sections/Hero.jsx | 900×1200 | 3:4 | Optional. Portrait crop of the same scene | ⬜ needed |
| `public/images/about/about-01.webp` | pages/About.jsx | 1600×1066 | 3:2 | Whole club group photo | ✅ in repo |
| `public/images/about/about-02.webp` | pages/About.jsx | 1000×1250 | 4:5 | Lab / workshop scene with an airframe and faculty | ✅ in repo |
| `public/images/about/about-03.webp` | (reserved, not yet used) | 1600×1066 | 3:2 | Workshop wide shot | ⬜ optional |
| `public/images/achievements/aerothon-2026.webp` | pages/Achievements.jsx, sections/AchievementsPreview.jsx | 1200×800 | 3:2 | Team Thestral on stage, AeroTHON 2026 | ✅ in repo |
| `public/images/achievements/ddc-2026.webp` | pages/Achievements.jsx | 1200×800 | 3:2 | Team Garuda at SAEISS DDC 2026 (podium or flight line) | ⬜ needed |
| `public/images/projects/thestral-aerothon-2026-quadrotor/cover.webp` | sections/ProjectCard.jsx, pages/ProjectDetail.jsx | 1600×1000 | 16:10 | AeroTHON 2026 Quadrotor: clean 3/4 view of the airframe, uncluttered background | ✅ in repo |
| `public/images/projects/thestral-aerothon-2026-quadrotor/01.webp` | pages/ProjectDetail.jsx (build log) | 2000×1333 | 1.50:1 | Payload winch mechanism, close-up | ⬜ needed |
| `public/images/projects/thestral-aerothon-2026-quadrotor/02.webp` | pages/ProjectDetail.jsx (build log) | 2000×1333 | 1.50:1 | Avionics stack with companion computer | ⬜ needed |
| `public/images/projects/garuda-ddc-2026-fixed-wing/cover.webp` | sections/ProjectCard.jsx, pages/ProjectDetail.jsx | 1600×1000 | 16:10 | DDC 2026 Fixed-Wing: clean 3/4 view of the airframe, uncluttered background | ✅ in repo |
| `public/images/projects/garuda-ddc-2026-fixed-wing/01.webp` | pages/ProjectDetail.jsx (build log) | 2000×1333 | 1.50:1 | Wing structure during build | ⬜ needed |
| `public/images/projects/garuda-ddc-2026-fixed-wing/02.webp` | pages/ProjectDetail.jsx (build log) | 2000×1333 | 1.50:1 | CFD pressure contour of the main wing | ⬜ needed |
| `public/images/projects/garuda-twin-boom-airframe/cover.webp` | sections/ProjectCard.jsx, pages/ProjectDetail.jsx | 1600×1000 | 16:10 | Twin-Boom Airframe: clean 3/4 view of the airframe, uncluttered background | ✅ in repo |
| `public/images/projects/thestral-tilt-vtol/cover.webp` | sections/ProjectCard.jsx, pages/ProjectDetail.jsx | 1600×1000 | 16:10 | Tri-Rotor Tilt VTOL: clean 3/4 view of the airframe, uncluttered background | ⬜ needed |
| `public/images/projects/thestral-tilt-vtol/01.webp` | pages/ProjectDetail.jsx (build log) | 2000×1250 | 8:5 | CAD render of the tilt-rotor VTOL | ⬜ needed |
| `public/images/projects/thestral-addc-quadrotor/cover.webp` | sections/ProjectCard.jsx, pages/ProjectDetail.jsx | 1600×1000 | 16:10 | ADDC Quadrotor: clean 3/4 view of the airframe, uncluttered background | ✅ in repo |
| `public/images/projects/<slug>/03.webp … 06.webp` | pages/ProjectDetail.jsx | ≈2000 long edge | any | More build-log photos: add them to that project's `gallery` array | ⬜ optional |
| `public/images/team/yuvraj-nalavde.webp` | pages/Team.jsx (leadership grid) | 800×1000 | 4:5 | Portrait of Yuvraj Nalavde: head and shoulders, plain background, even light | ⬜ needed |
| `public/images/team/vedang-vaishampayan.webp` | pages/Team.jsx (leadership grid) | 800×1000 | 4:5 | Portrait of Vedang Vaishampayan: head and shoulders, plain background, even light | ⬜ needed |
| `public/images/team/vinay-desai.webp` | pages/Team.jsx (leadership grid) | 800×1000 | 4:5 | Portrait of Vinay Desai: head and shoulders, plain background, even light | ⬜ needed |
| `public/images/team/aditya-salgaonkar.webp` | pages/Team.jsx (leadership grid) | 800×1000 | 4:5 | Portrait of Aditya Salgaonkar: head and shoulders, plain background, even light | ⬜ needed |
| `public/images/team/yash-patil.webp` | pages/Team.jsx (leadership grid) | 800×1000 | 4:5 | Portrait of Yash Patil: head and shoulders, plain background, even light | ⬜ needed |
| `public/images/team/shreyas-chavan.webp` | pages/Team.jsx (leadership grid) | 800×1000 | 4:5 | Portrait of Shreyas Chavan: head and shoulders, plain background, even light | ⬜ needed |
| `public/images/team/rucha-manorkar.webp` | pages/Team.jsx (leadership grid) | 800×1000 | 4:5 | Portrait of Rucha Manorkar: head and shoulders, plain background, even light | ⬜ needed |
| `public/images/team/siddhee-mhatre.webp` | pages/Team.jsx (leadership grid) | 800×1000 | 4:5 | Portrait of Siddhee Mhatre: head and shoulders, plain background, even light | ⬜ needed |
| `public/images/team/atharva-thakur.webp` | pages/Team.jsx (leadership grid) | 800×1000 | 4:5 | Portrait of Atharva Thakur: head and shoulders, plain background, even light | ⬜ needed |
| `public/images/team/sahil-patil.webp` | pages/Team.jsx (leadership grid) | 800×1000 | 4:5 | Portrait of Sahil Patil: head and shoulders, plain background, even light | ⬜ needed |
| `public/images/team/<firstname-lastname>.webp` | data/team.js (members) | 800×1000 | 4:5 | Portraits for other members are wired in the data but not displayed yet | ⬜ optional |
| `public/images/sponsors/<name>.svg` | pages/Sponsors.jsx | ≤ 400×160, transparent | ≈2.5:1 | Partner logo, single colour or white preferred; add to `SPONSORS` in data/content.js | ⬜ when you have sponsors |
| `public/images/gallery/builds/thestral-quadrotor-aerothon-2026-{sm,md,lg}.webp` | gallery/GalleryTile.jsx, gallery/Lightbox.jsx, sections/GalleryPreview.jsx | 600w / 1200w / 2000w (orig. 1280×1706) | 640:853 | Team Thestral's quadrotor with LiDAR and GPS mast, resting on grass with its AeroTHON 2026 badge | ✅ in repo |
| `public/images/gallery/competitions/aerothon-2026-winners-{sm,md,lg}.webp` | gallery/GalleryTile.jsx, gallery/Lightbox.jsx, sections/GalleryPreview.jsx | 600w / 1200w / 2000w (orig. 1280×960) | 4:3 | Team Thestral on stage holding the winners' cheque at the AeroTHON 2026 valedictory ceremony | ✅ in repo |
| `public/images/gallery/builds/garuda-fixed-wing-dusk-{sm,md,lg}.webp` | gallery/GalleryTile.jsx, gallery/Lightbox.jsx, sections/GalleryPreview.jsx | 600w / 1200w / 2000w (orig. 800×1066) | 400:533 | Blue, white and red high-wing aircraft on a dry field at dusk | ✅ in repo |
| `public/images/gallery/team-events/aero-fcrit-crew-{sm,md,lg}.webp` | gallery/GalleryTile.jsx, gallery/Lightbox.jsx, sections/GalleryPreview.jsx | 600w / 1200w / 2000w (orig. 1600×1200) | 4:3 | Around twenty club members posing together outdoors at night | ✅ in repo |
| `public/images/gallery/builds/garuda-twin-boom-airframe-{sm,md,lg}.webp` | gallery/GalleryTile.jsx, gallery/Lightbox.jsx, sections/GalleryPreview.jsx | 600w / 1200w / 2000w (orig. 1178×870) | 589:435 | Twin-boom fixed-wing aircraft with a white fuselage pod on grass | ✅ in repo |
| `public/images/gallery/workshop/thestral-design-review-{sm,md,lg}.webp` | gallery/GalleryTile.jsx, gallery/Lightbox.jsx, sections/GalleryPreview.jsx | 600w / 1200w / 2000w (orig. 800×1066) | 400:533 | Students and faculty standing behind a quadrotor and laptop on a lab bench | ✅ in repo |
| `public/images/gallery/competitions/saeindia-southern-section-podium-{sm,md,lg}.webp` | gallery/GalleryTile.jsx, gallery/Lightbox.jsx | 600w / 1200w / 2000w (orig. 800×600) | 4:3 | Team members and officials on stage in front of a SAEINDIA banner, holding certificates | ✅ in repo |
| `public/images/gallery/competitions/technoxian-2026-auditorium-{sm,md,lg}.webp` | gallery/GalleryTile.jsx, gallery/Lightbox.jsx | 600w / 1200w / 2000w (orig. 1599×899) | 1.78:1 | Audience seated in a large auditorium facing a stage screen | ✅ in repo |
| `public/images/gallery/flight-tests/garuda-hand-launch-{sm,md,lg}.webp` | gallery/GalleryTile.jsx, gallery/Lightbox.jsx | 600w / 1200w / 2000w (orig. 2000×1333) | 1.50:1 | Pilot hand-launching a fixed-wing aircraft | ⬜ needed |
| `public/images/gallery/flight-tests/thestral-autonomy-trial-{sm,md,lg}.webp` | gallery/GalleryTile.jsx, gallery/Lightbox.jsx | 600w / 1200w / 2000w (orig. 1600×2000) | 4:5 | Quadrotor hovering above a landing marker during an autonomous trial | ⬜ needed |
| `public/images/gallery/flight-tests/payload-drop-test-{sm,md,lg}.webp` | gallery/GalleryTile.jsx, gallery/Lightbox.jsx | 600w / 1200w / 2000w (orig. 2000×1125) | 16:9 | Payload being lowered on a tether from a hovering drone | ⬜ needed |
| `public/images/gallery/flight-tests/garuda-low-pass-{sm,md,lg}.webp` | gallery/GalleryTile.jsx, gallery/Lightbox.jsx | 600w / 1200w / 2000w (orig. 2000×1333) | 1.50:1 | Fixed-wing aircraft in a low pass over the runway | ⬜ needed |
| `public/images/gallery/builds/propulsion-thrust-bench-{sm,md,lg}.webp` | gallery/GalleryTile.jsx, gallery/Lightbox.jsx | 600w / 1200w / 2000w (orig. 2000×1333) | 1.50:1 | Motor and propeller mounted on a thrust test stand | ⬜ needed |
| `public/images/gallery/workshop/wing-layup-{sm,md,lg}.webp` | gallery/GalleryTile.jsx, gallery/Lightbox.jsx | 600w / 1200w / 2000w (orig. 1600×2000) | 4:5 | Wing ribs and spar being assembled on a build board | ⬜ needed |
| `public/images/gallery/workshop/avionics-harness-{sm,md,lg}.webp` | gallery/GalleryTile.jsx, gallery/Lightbox.jsx | 600w / 1200w / 2000w (orig. 2000×1333) | 1.50:1 | Close-up of a flight controller and wiring harness being soldered | ⬜ needed |
| `public/images/gallery/competitions/ddc-2026-flight-line-{sm,md,lg}.webp` | gallery/GalleryTile.jsx, gallery/Lightbox.jsx | 600w / 1200w / 2000w (orig. 2000×1333) | 1.50:1 | Team Garuda at the flight line during SAEISS DDC 2026 | ⬜ needed |
| `public/images/gallery/team-events/induction-workshop-{sm,md,lg}.webp` | gallery/GalleryTile.jsx, gallery/Lightbox.jsx | 600w / 1200w / 2000w (orig. 2000×1333) | 1.50:1 | Senior members teaching first-years at an induction workshop | ⬜ needed |
| `public/images/gallery/team-events/outreach-demo-{sm,md,lg}.webp` | gallery/GalleryTile.jsx, gallery/Lightbox.jsx | 600w / 1200w / 2000w (orig. 1600×2000) | 4:5 | Students watching a drone demonstration on campus | ⬜ needed |

## Naming conventions

- Lowercase, hyphen-separated, no spaces or special characters: `garuda-wing-layup-2026`, not `Wing Layup (final).JPG`.
- Gallery photos come in three widths with a suffix: `name-sm.webp` (600w), `name-md.webp` (1200w), `name-lg.webp` (2000w). `gallery.js` points at the `-lg` file and the others are derived automatically.
- Project folders use the project's `slug` from `src/data/projects.js`: `cover.webp`, then `01.webp`, `02.webp`, …
- Team portraits: `firstname-lastname.webp`, matching the `photo` field in `src/data/team.js`.
- Achievement photos: `<event>-<year>.webp`, e.g. `ddc-2026.webp`.

## Format

WebP at quality ~80 (AVIF optional). Never upload camera originals; a 6 MB JPEG becomes ~150–400 KB.

### Convert a folder of originals (sharp via npx, nothing added to package.json)

```bash
npx -y -p sharp@0.33 node scripts/make-variants.mjs ./originals/builds ./public/images/gallery/builds
# or, using the npm alias:
npm run images -- ./originals/builds ./public/images/gallery/builds
# add --avif to also write .avif files
```

For every image this writes `-sm/-md/-lg.webp`, respects EXIF rotation, never upscales, and prints the `width`, `height` and `color` values to paste into `gallery.js`.

**Alternative with cwebp** (if you have libwebp installed):

```bash
for f in originals/builds/*.jpg; do n=$(basename "${f%.*}" | tr 'A-Z ' 'a-z-'); for s in sm:600 md:1200 lg:2000; do cwebp -q 80 -resize ${s#*:} 0 "$f" -o "public/images/gallery/builds/$n-${s%%:*}.webp"; done; done
```

Single images (covers, portraits, achievement photos) don't need variants: crop to the listed aspect ratio and export one WebP at the recommended size.

## How to add a gallery photo in 30 seconds

1. Drop the original in a folder, e.g. `originals/flight-tests/garuda-hand-launch.jpg`.
2. Run:
   ```bash
   npm run images -- ./originals/flight-tests ./public/images/gallery/flight-tests
   ```
   Output: `garuda-hand-launch  width: 4032, height: 3024, color: "#6a7058"`
3. Paste one object into `src/data/gallery.js`:
   ```js
   {
     id: "garuda-hand-launch",
     src: "/images/gallery/flight-tests/garuda-hand-launch-lg.webp",
     alt: "Pilot hand-launching Team Garuda's fixed-wing at the college ground",
     caption: "Hand launch, first flight of the season",
     category: "flight-tests", // builds | flight-tests | competitions | team-events | workshop
     year: 2026,
     width: 4032,
     height: 3024,
     color: "#6a7058",
     featured: false, // true → also appears in the home-page strip (first 6 featured)
   },
   ```
That's it: filter counts, masonry layout, lightbox order and the home strip all update automatically. To replace a placeholder entry, keep its `id`/`src` and drop in files with that name, or delete the placeholder object.
