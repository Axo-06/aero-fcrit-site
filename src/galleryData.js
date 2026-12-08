// galleryData.js
// Reconstructed from the built app (assets/index-CcFUuBQh.js).
// Central list of gallery media — each entry points at one asset.
// The carousel/gallery component auto-advances every 5s (AUTO_ADVANCE_MS)
// and cycles through each available media item.

import hangarImg from "./assets/hangar.jpg";
import firstFlightVideo from "./assets/first_flight.mp4";
import competitionImg from "./assets/competition.jpg";
import crewImg from "./assets/crew.jpg";

const additionalImages = Object.entries(
  import.meta.glob("./assets/*.{avif,gif,jpeg,jpg,png,svg,webp}", {
    eager: true,
    query: "?url",
    import: "default",
  }),
)
  .filter(
    ([path]) =>
      ![
        "./assets/competition.jpg",
        "./assets/crew.jpg",
        "./assets/hangar.jpg",
        "./assets/logo.png",
      ].includes(path),
  )
  .sort(([pathA], [pathB]) => pathA.localeCompare(pathB))
  .map(([, src], index) => ({
    id: 5 + index,
    type: "image",
    title: "Aero FCRIT",
    caption: "",
    src,
  }));

export const AUTO_ADVANCE_MS = 5000;

export const galleryItems = [
  {
    id: 1,
    type: "image",
    title: "Build days in the hangar",
    caption: "Design and fabrication sessions.",
    src: hangarImg,
  },
  {
    id: 2,
    type: "video",
    title: "First flights",
    caption: "Test flights and maiden voyages.",
    src: firstFlightVideo,
  },
  {
    id: 3,
    type: "image",
    title: "Competition day",
    caption: "Technoxian 2026 competition.",
    src: competitionImg,
  },
  {
    id: 4,
    type: "image",
    title: "The crew",
    caption: "AeroFCRIT Team",
    src: crewImg,
  },
  ...additionalImages,
];
