import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { FEATURED_GALLERY } from "../../data/gallery.js";
import { Button } from "../ui/Button.jsx";
import { CornerMarks } from "../ui/CornerMarks.jsx";
import { SmartImage } from "../ui/SmartImage.jsx";
import { Section, SectionHeading } from "../ui/Section.jsx";
import { RevealGroup, RevealItem } from "../ui/Reveal.jsx";
import { CATEGORY_LABEL } from "../gallery/GalleryTile.jsx";

/** 6-image strip of `featured: true` photos, each deep-linking into the gallery lightbox. */
export default function GalleryPreview({ index = "04" }) {
  return (
    <Section space="lg" tone="deep" rule>
      <SectionHeading
        index={index}
        label="Gallery"
        title="On the field"
        lede="Builds, flight tests and competition days."
        action={
          <Button asChild variant="secondary">
            <Link to="/gallery">
              Full gallery <ArrowRight size={15} strokeWidth={1.5} />
            </Link>
          </Button>
        }
      />
      <RevealGroup
        step={0.06}
        className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 lg:grid-cols-6"
      >
        {FEATURED_GALLERY.map((g, i) => (
          <RevealItem key={g.id} className="w-[68vw] shrink-0 snap-start sm:w-auto">
            <Link
              to={`/gallery?photo=${encodeURIComponent(g.id)}`}
              aria-label={`View photo: ${g.caption}`}
              className="group relative block overflow-hidden rounded-[4px] border border-hairline shadow-gloss transition-[transform,border-color] duration-500 ease-aero hover:-translate-y-[3px] hover:border-hairlinestrong"
            >
              <SmartImage
                src={g.thumb || g.src}
                alt={g.alt}
                width={4}
                height={5}
                color={g.color}
                sizes="(min-width: 1024px) 16vw, (min-width: 640px) 33vw, 68vw"
                imgClassName="transition-transform duration-[1200ms] ease-aero group-hover:scale-[1.03]"
              />
              <CornerMarks hover inset={8} />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-hangardeep/85 to-transparent p-3 pt-10">
                <span className="font-mono text-micro uppercase text-linecyan">
                  {String(i + 1).padStart(2, "0")} · {CATEGORY_LABEL[g.category]}
                </span>
              </span>
            </Link>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
