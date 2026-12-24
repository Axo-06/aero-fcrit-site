import { ArrowUpRight, FileText, Share2 } from "lucide-react";
import { AIRBORNE } from "../../lib/airborne.js";
import { AIRBORNE_DETAILS as D } from "../../data/airborne.js";
import { Button } from "../ui/Button.jsx";

export default function AirborneCallout() {
  const { qr, brochure, registerUrl } = AIRBORNE;
  const shareText = `AIRBORNE 2K27: a three-day UAV workshop by Aero FCRIT, 28–30 January 2027. Teams of 2–4, ₹1500 per team. ${window.location.origin}/airborne`;
  return (
    <section aria-labelledby="airborne-title" className="theme-airborne relative isolate overflow-hidden border-y-2 border-brass bg-[#0f0f10] px-5 py-12 sm:px-8 md:py-16">
      <div className="mx-auto max-w-6xl text-center md:text-left">
        <img
          src="/events/airborne-2027/pilot.jpg"
          alt=""
          className="pointer-events-none absolute inset-y-0 right-0 -z-10 h-full w-full object-cover object-top opacity-20 md:w-1/2 md:opacity-90 md:[mask-image:linear-gradient(90deg,transparent,black_45%)]"
        />
        <div className="md:max-w-2xl">
          <p className="label text-brass">Registrations are live now</p>
          <h2 id="airborne-title" className="mt-3 text-display-lg uppercase tracking-tight">Airborne 2K27</h2>
          <p className="mt-3 text-lede text-ink">
            {D.about}
          </p>
          <p className="label mt-4 text-ink">{D.facts.join("  ·  ")}</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3 md:justify-start">
            {registerUrl && (
              <Button asChild size="lg">
                <a href={registerUrl} target="_blank" rel="noreferrer">
                  Register now <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
                </a>
              </Button>
            )}
            {brochure && (
              <Button asChild size="lg" variant="secondary">
                <a href={brochure} target="_blank" rel="noreferrer">
                  <FileText size={16} strokeWidth={1.5} aria-hidden="true" /> View brochure
                </a>
              </Button>
            )}
            <Button asChild size="lg" variant="secondary">
              <a href={`https://wa.me/?text=${encodeURIComponent(shareText)}`} target="_blank" rel="noreferrer">
                <Share2 size={16} strokeWidth={1.5} aria-hidden="true" /> Share on WhatsApp
              </a>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <a href="/events/airborne-2027/poster.jpeg" target="_blank" rel="noreferrer">View poster</a>
            </Button>
          </div>
          {qr && (
            <div className="mt-8 flex flex-col items-center gap-4 md:flex-row">
              <img src={qr} alt="QR code to register for AIRBORNE 2K27" width={144} height={144} className="h-36 w-36 shrink-0 rounded-[4px] bg-white object-contain p-2" />
              <p className="label text-inkdim">Or scan to register</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
