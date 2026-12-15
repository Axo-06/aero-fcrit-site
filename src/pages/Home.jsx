import { usePageMeta } from "../lib/usePageMeta.js";
import { HAS_POSTS } from "../lib/blog.js";
import Hero from "../components/sections/Hero.jsx";
import CredibilityStrip from "../components/sections/CredibilityStrip.jsx";
import DivisionsShowcase from "../components/sections/DivisionsShowcase.jsx";
import Capabilities from "../components/sections/Capabilities.jsx";
import FeaturedProjects from "../components/sections/FeaturedProjects.jsx";
import ProcessTimeline from "../components/sections/ProcessTimeline.jsx";
import GalleryPreview from "../components/sections/GalleryPreview.jsx";
import AchievementsPreview from "../components/sections/AchievementsPreview.jsx";
import PartnersStrip from "../components/sections/PartnersStrip.jsx";
import LatestPosts from "../components/sections/LatestPosts.jsx";
import ContactRoutes from "../components/sections/ContactRoutes.jsx";
import JoinCTA from "../components/sections/JoinCTA.jsx";

// Numbered sections in order. Section numbers ("01 / Capabilities") are assigned
// from this list, so hiding the blog (no posts yet) never leaves a gap.
const SECTIONS = [
  { key: "divisions", C: DivisionsShowcase },
  { key: "capabilities", C: Capabilities },
  { key: "fleet", C: FeaturedProjects },
  { key: "process", C: ProcessTimeline },
  { key: "gallery", C: GalleryPreview },
  { key: "record", C: AchievementsPreview },
  { key: "partners", C: PartnersStrip },
  { key: "blog", C: LatestPosts, show: HAS_POSTS },
  { key: "contact", C: ContactRoutes },
].filter((s) => s.show !== false);

export default function Home() {
  usePageMeta({ path: "/" });
  return (
    <>
      <Hero />
      <CredibilityStrip />
      {SECTIONS.map(({ key, C }, i) => (
        <C key={key} index={String(i + 1).padStart(2, "0")} />
      ))}
      <JoinCTA />
    </>
  );
}
