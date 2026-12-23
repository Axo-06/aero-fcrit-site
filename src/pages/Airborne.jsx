import { HAS_AIRBORNE } from "../lib/airborne.js";
import { usePageMeta } from "../lib/usePageMeta.js";
import AirborneBanner from "../components/sections/AirborneBanner.jsx";
import NotFound from "./NotFound.jsx";

export default function Airborne() {
  usePageMeta({ title: "Airborne 2027", description: "Airborne 2027 registrations are live. Register and view the brochure.", path: "/airborne" });
  if (!HAS_AIRBORNE) return <NotFound />;
  return (
    <div className="flex min-h-[80dvh] flex-col justify-center pt-24">
      <AirborneBanner />
    </div>
  );
}
