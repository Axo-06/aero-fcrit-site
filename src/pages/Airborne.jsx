import { useEffect } from "react";
import { ArrowUpRight } from "lucide-react";
import { AIRBORNE, HAS_AIRBORNE } from "../lib/airborne.js";
import { usePageMeta } from "../lib/usePageMeta.js";
import { AIRBORNE_DETAILS as D } from "../data/airborne.js";
import { Container } from "../components/ui/Container.jsx";
import NotFound from "./NotFound.jsx";

// Styles live here so this page can look different without affecting the rest of the site
const button = "inline-flex h-12 items-center justify-center gap-2 rounded-sm px-6 font-medium transition-colors duration-150";
const quietLink = "underline decoration-ink/30 underline-offset-4 transition-colors hover:decoration-ink";

export default function Airborne() {
  // Recolour the whole page, header and footer included, while it is open
  useEffect(() => {
    document.documentElement.classList.add("theme-airborne");
    return () => document.documentElement.classList.remove("theme-airborne");
  }, []);
  usePageMeta({ title: "Airborne 2K27", description: "Airborne 2K27 registrations are live. Register and view the brochure.", path: "/airborne" });
  if (!HAS_AIRBORNE) return <NotFound />;

  const { qr, brochure, registerUrl } = AIRBORNE;
  const shareText = `AIRBORNE 2K27: a three-day UAV workshop by Aero FCRIT, 28–30 January 2027. Teams of 2–4, ₹1,500 per team. ${window.location.origin}/airborne`;
  return (
    <div className="pt-20 font-['Barlow',system-ui,sans-serif]">
      <section aria-labelledby="airborne-title" className="relative isolate overflow-hidden py-16 md:py-20">
        <img
          src="/events/airborne-2027/pilot.jpg"
          alt=""
          className="pointer-events-none absolute inset-y-0 right-0 -z-10 h-full w-full object-cover object-top opacity-20 md:w-1/2 md:opacity-90 md:[mask-image:linear-gradient(90deg,transparent,black_45%)]"
        />
        <Container>
          <div className="md:max-w-xl">
            <h1 id="airborne-title" className="text-display-2xl leading-none">Airborne 2K27</h1>
            <p className="mt-4 text-xl leading-normal text-ink">{D.about}</p>
            <ul className="mt-6 grid gap-x-8 gap-y-2 text-ink sm:grid-cols-2">
              {D.facts.map((f) => (
                <li key={f} className="border-t border-hairlinestrong pt-2">{f.replace("₹1500", "₹1,500")}</li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              {registerUrl && (
                <a href={registerUrl} target="_blank" rel="noreferrer" className={`${button} bg-brass text-hangardeep hover:bg-[rgb(var(--c-brass-hi))]`}>
                  Register your team <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
                </a>
              )}
              {brochure && (
                <a href={brochure} target="_blank" rel="noreferrer" className={`${button} border border-hairlinestrong bg-panelhi text-ink hover:border-ink/30`}>
                  View brochure
                </a>
              )}
            </div>
            <p className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[0.9375rem] text-ink">
              <a href="/events/airborne-2027/poster.jpeg" target="_blank" rel="noreferrer" className={quietLink}>View poster</a>
              <a href={`https://wa.me/?text=${encodeURIComponent(shareText)}`} target="_blank" rel="noreferrer" className={quietLink}>Share on WhatsApp</a>
            </p>
            {/* Only useful on a larger screen, where a phone can scan it */}
            {qr && (
              <div className="mt-8 hidden items-center gap-4 md:flex">
                <img src={qr} alt="QR code to register for Airborne 2K27" width={96} height={96} className="h-24 w-24 shrink-0 rounded-sm bg-white object-contain p-1.5" />
                <p className="text-[0.9375rem] text-inkdim">Scan to register from your phone</p>
              </div>
            )}
          </div>
        </Container>
      </section>

      <Container className="py-18 md:py-24">
        <h2 className="text-display-md leading-tight">Three days</h2>
        <ol className="mt-8 grid gap-8 md:grid-cols-3">
          {D.days.map(([t, x]) => (
            <li key={t} className="border-t border-hairlinestrong pt-5">
              <h3 className="text-display-sm leading-tight">{t}</h3>
              <p className="mt-3 text-inkdim">{x}</p>
            </li>
          ))}
        </ol>
        <div className="mt-16 grid gap-12 md:grid-cols-3 md:gap-8">
          <div className="md:col-span-2">
            <h2 className="text-display-md leading-tight">What you get</h2>
            <ul className="mt-5 grid gap-3 text-ink sm:grid-cols-2">
              {D.perks.map((x) => <li key={x} className="border-t border-hairline pt-3">{x}</li>)}
            </ul>
          </div>
          <div>
            <h2 className="text-display-md leading-tight">Contact</h2>
            <ul className="mt-5 grid gap-3">
              {D.contacts.map(([n, t]) => (
                <li key={t} className="flex justify-between gap-4 border-t border-hairline pt-3">
                  {n} <a className={`tabular ${quietLink}`} href={`tel:+91${t}`}>{t}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </div>
  );
}
