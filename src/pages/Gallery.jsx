import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { GALLERY, GALLERY_CATEGORIES } from "../data/gallery.js";
import { usePageMeta } from "../lib/usePageMeta.js";
import PageHeader from "../components/sections/PageHeader.jsx";
import FilterBar from "../components/gallery/FilterBar.jsx";
import GalleryGrid from "../components/gallery/GalleryGrid.jsx";
import Lightbox from "../components/gallery/Lightbox.jsx";
import { Section } from "../components/ui/Section.jsx";
import { AirfoilIcon } from "../components/art/AirfoilIcon.jsx";

export default function Gallery() {
  usePageMeta({
    title: "Gallery",
    description: "Builds, flight tests, competitions and workshop photos from Aero FCRIT.",
    path: "/gallery",
  });

  const [params, setParams] = useSearchParams();
  const [cat, setCat] = useState("all");
  const [index, setIndex] = useState(null);

  const items = useMemo(() => (cat === "all" ? GALLERY : GALLERY.filter((g) => g.category === cat)), [cat]);
  const options = GALLERY_CATEGORIES.map((c) => ({
    ...c,
    count: c.id === "all" ? GALLERY.length : GALLERY.filter((g) => g.category === c.id).length,
  }));

  // Deep link: /gallery?photo=<id> opens that photo (used by the home page strip)
  useEffect(() => {
    const id = params.get("photo");
    if (!id) return;
    const i = GALLERY.findIndex((g) => g.id === id);
    if (i >= 0) {
      setCat("all");
      setIndex(i);
    }
  }, [params]);

  function close() {
    setIndex(null);
    if (params.has("photo")) setParams({}, { replace: true });
  }

  return (
    <>
      <PageHeader
        index="02"
        label="Gallery"
        title="Hangar archive"
        lede="Builds, flight tests, competition days and the people behind them. Select any photo to open the viewer; use arrow keys or swipe to move through the set."
      />
      <Section space="sm">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <FilterBar id="gallery" label="Filter photos by category" options={options} value={cat} onChange={(c) => { setCat(c); setIndex(null); }} />
          <p className="label tabular" aria-live="polite">
            {String(items.length).padStart(2, "0")} photos
          </p>
        </div>

        {items.length ? (
          <GalleryGrid items={items} onOpen={(it) => setIndex(items.findIndex((x) => x.id === it.id))} />
        ) : (
          <div className="surface flex flex-col items-center justify-center gap-4 rounded-[4px] py-24 text-center">
            <AirfoilIcon className="h-10 w-28 text-linecyan/50" />
            <p className="label">No photos in this category yet</p>
          </div>
        )}

        <Lightbox items={items} index={index} onIndexChange={setIndex} onClose={close} />
      </Section>
    </>
  );
}
