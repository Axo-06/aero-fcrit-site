import { usePageMeta } from "../lib/usePageMeta.js";
import Hero from "../components/sections/Hero.jsx";
import CredibilityStrip from "../components/sections/CredibilityStrip.jsx";
import Capabilities from "../components/sections/Capabilities.jsx";
import FeaturedProjects from "../components/sections/FeaturedProjects.jsx";
import ProcessTimeline from "../components/sections/ProcessTimeline.jsx";
import GalleryPreview from "../components/sections/GalleryPreview.jsx";
import AchievementsPreview from "../components/sections/AchievementsPreview.jsx";
import DivisionInspector from "../components/sections/DivisionInspector.jsx";
import LatestPosts from "../components/sections/LatestPosts.jsx";
import JoinCTA from "../components/sections/JoinCTA.jsx";

export default function Home() {
  usePageMeta({ path: "/" });
  return (
    <>
      <Hero />
      <CredibilityStrip />
      <Capabilities />
      <FeaturedProjects />
      <DivisionInspector index="03" />
      <ProcessTimeline />
      <GalleryPreview />
      <AchievementsPreview />
      <LatestPosts index="07" />
      <JoinCTA />
    </>
  );
}
