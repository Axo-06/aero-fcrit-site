import { usePageMeta } from "../lib/usePageMeta.js";
import { HAS_AIRBORNE } from "../lib/airborne.js";
import AirborneCallout from "../components/sections/AirborneCallout.jsx";
import { HAS_ALUMNI } from "../lib/alumni.js";
import AlumniSpotlight from "../components/sections/AlumniSpotlight.jsx";
import { HAS_POSTS } from "../lib/blog.js";
import Hero from "../components/sections/Hero.jsx";
import CredibilityStrip from "../components/sections/CredibilityStrip.jsx";
import DivisionsShowcase from "../components/sections/DivisionsShowcase.jsx";
import FeaturedProjects from "../components/sections/FeaturedProjects.jsx";
import GalleryPreview from "../components/sections/GalleryPreview.jsx";
import AchievementsPreview from "../components/sections/AchievementsPreview.jsx";
import PartnersStrip from "../components/sections/PartnersStrip.jsx";
import LatestPosts from "../components/sections/LatestPosts.jsx";
import ContactRoutes from "../components/sections/ContactRoutes.jsx";
import JoinCTA from "../components/sections/JoinCTA.jsx";

// Numbered sections in order. Section numbers ("01 / Divisions") are assigned
// from this list, so hiding the blog (no posts yet) never leaves a gap.
const SECTIONS = [
  { key: "divisions", C: DivisionsShowcase },
  { key: "fleet", C: FeaturedProjects },
  { key: "gallery", C: GalleryPreview },
  { key: "record", C: AchievementsPreview },
  { key: "alumni", C: AlumniSpotlight, show: HAS_ALUMNI },
  { key: "partners", C: PartnersStrip },
  { key: "blog", C: LatestPosts, show: HAS_POSTS },
  { key: "contact", C: ContactRoutes },
].filter((s) => s.show !== false);

export default function Home() {
  usePageMeta({ path: "/" });
  return (
    <>
      <Hero />
      {HAS_AIRBORNE && <AirborneCallout />}
      <CredibilityStrip />
      {SECTIONS.map(({ key, C }, i) => (
        <C key={key} index={String(i + 1).padStart(2, "0")} />
      ))}
      <JoinCTA />
    </>
  );
}
