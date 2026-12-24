import { useEffect } from "react";
import { HAS_AIRBORNE } from "../lib/airborne.js";
import { usePageMeta } from "../lib/usePageMeta.js";
import AirborneCallout from "../components/sections/AirborneCallout.jsx";
import { AIRBORNE_DETAILS as D } from "../data/airborne.js";
import NotFound from "./NotFound.jsx";

export default function Airborne() {
  // Recolour the whole page, header and footer included, while it is open
  useEffect(() => {
    document.documentElement.classList.add("theme-airborne");
    return () => document.documentElement.classList.remove("theme-airborne");
  }, []);
  usePageMeta({ title: "Airborne 2K27", description: "Airborne 2K27 registrations are live. Register and view the brochure.", path: "/airborne" });
  if (!HAS_AIRBORNE) return <NotFound />;
  return (
    <div className="flex min-h-[80dvh] flex-col justify-center pt-24">
      <AirborneCallout />
      <section className="mx-auto w-full max-w-5xl px-5 py-12 sm:px-8">
        <div className="grid gap-6 md:grid-cols-3">
          {D.days.map(([t, x]) => (
            <article key={t} className="rounded-[4px] border border-linecyan/25 bg-panel p-6">
              <h2 className="label text-brass">{t}</h2>
              <p className="mt-3 text-ink">{x}</p>
            </article>
          ))}
        </div>
        <h2 className="label mt-10 text-brass">What you get</h2>
        <ul className="mt-3 list-disc pl-5 text-ink">{D.perks.map((x) => <li key={x}>{x}</li>)}</ul>
        <h2 className="label mt-10 text-brass">Contact</h2>
        <ul className="mt-3 text-ink">
          {D.contacts.map(([n, t]) => <li key={t}>{n}: <a className="underline" href={`tel:+91${t}`}>{t}</a></li>)}
        </ul>
      </section>
    </div>
  );
}
