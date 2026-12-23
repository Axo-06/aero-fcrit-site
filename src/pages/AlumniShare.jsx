import { useState } from "react";
import { preparePhoto } from "../lib/photo.js";
import { usePageMeta } from "../lib/usePageMeta.js";
import PageHeader from "../components/sections/PageHeader.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Card } from "../components/ui/Card.jsx";
import { Section } from "../components/ui/Section.jsx";
import { Turnstile, TURNSTILE_KEY } from "../components/ui/Turnstile.jsx";

const API_BASE = import.meta.env.VITE_API_BASE || "";

const FIELDS = [
  { name: "name", label: "Full name", required: true, maxLength: 100, autoComplete: "name" },
  { name: "email", label: "Email (not published)", required: true, type: "email", maxLength: 254, autoComplete: "email" },
  { name: "batch", label: "Batch (passing-out year)", required: true, inputMode: "numeric", pattern: "(19|20)[0-9]{2}", maxLength: 4 },
  { name: "role", label: "Current role", maxLength: 100, autoComplete: "organization-title" },
  { name: "company", label: "Company or university", maxLength: 100, autoComplete: "organization" },
  { name: "linkedin", label: "LinkedIn link", type: "url", maxLength: 200, placeholder: "https://www.linkedin.com/in/…" },
];

export default function AlumniShare() {
  usePageMeta({ title: "Share your story", description: "Aero FCRIT alumni: send us your testimonial and photo.", path: "/alumni/share" });
  const [photo, setPhoto] = useState("");
  const [photoError, setPhotoError] = useState("");
  const [token, setToken] = useState("");
  const [status, setStatus] = useState("idle"); // idle | sending | done
  const [error, setError] = useState("");

  async function onPhoto(e) {
    const file = e.target.files[0];
    setPhoto("");
    setPhotoError("");
    if (!file) return;
    try {
      setPhoto(await preparePhoto(file));
    } catch {
      e.target.value = "";
      setPhotoError("That file couldn't be read. Try a JPG or PNG photo.");
    }
  }

  async function onSubmit(e) {
    e.preventDefault();
    if (status === "sending") return;
    if (TURNSTILE_KEY && !token) return setError("The spam check isn't finished. Wait a moment and send again.");
    const data = Object.fromEntries(new FormData(e.currentTarget));
    delete data.file;
    setStatus("sending");
    setError("");
    try {
      const res = await fetch(`${API_BASE}/api/alumni`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, consent: data.consent === "on", photo: photo.split(",")[1] || "", turnstileToken: token }),
      });
      const out = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(out.error || "We couldn't send your story. Please try again.");
      setStatus("done");
    } catch (err) {
      setStatus("idle");
      setError(err instanceof TypeError ? "Network error. Check your connection and try again." : err.message);
      window.turnstile?.reset();
    }
  }

  return (
    <>
      <PageHeader index="ALUMNI" label="Share your story" title="Tell them where you flew" lede="Were you part of Aero FCRIT? Send us a few words and a photo. We review every story before it goes on the site." />
      <Section space="md">
        <Card tone="panel" marks className="mx-auto max-w-3xl p-6 sm:p-8">
          {status === "done" ? (
            <div role="status" className="py-12">
              <h2 className="text-display-md uppercase">Story received</h2>
              <p className="mt-3 text-inkdim">Thank you. The team will review it before it appears on the site.</p>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
              {FIELDS.map(({ label, ...f }) => (
                <label key={f.name} className="block">
                  <span className="label mb-2 block text-ink">{label}{f.required && " *"}</span>
                  <input {...f} className="field" />
                </label>
              ))}
              <label className="block sm:col-span-2">
                <span className="label mb-2 block text-ink">Division</span>
                <select name="division" className="field">
                  <option value="" className="bg-hangardeep">Select…</option>
                  <option className="bg-hangardeep">Team Garuda</option>
                  <option className="bg-hangardeep">Team Thestral</option>
                </select>
              </label>
              <label className="block sm:col-span-2">
                <span className="label mb-2 block text-ink">Your quote * (up to 300 characters)</span>
                <textarea name="quote" required maxLength={300} rows={3} className="field" />
              </label>
              <label className="block sm:col-span-2">
                <span className="label mb-2 block text-ink">Longer story (optional)</span>
                <textarea name="story" maxLength={3000} rows={6} className="field" />
              </label>
              <div className="flex items-center gap-4 sm:col-span-2">
                {photo && <img src={photo} alt="Your photo preview" className="h-20 w-20 shrink-0 rounded-full object-cover" />}
                <label className="block min-w-0">
                  <span className="label mb-2 block text-ink">Your photo (optional)</span>
                  <input type="file" name="file" accept="image/*" onChange={onPhoto} className="max-w-full text-sm text-inkdim" />
                  {photoError && <span role="alert" className="mt-2 block text-sm text-ink">{photoError}</span>}
                </label>
              </div>
              {/* Honeypot: hidden from people, bots fill it */}
              <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute left-[-9999px]" />
              <label className="flex items-start gap-3 text-sm text-inkdim sm:col-span-2">
                <input type="checkbox" name="consent" required className="mt-1" />
                <span>Aero FCRIT may publish my name, photo, quote and the details above (not my email) on its website. I can ask for removal at any time.</span>
              </label>
              <Turnstile onToken={setToken} className="sm:col-span-2" />
              {error && <p role="alert" className="text-sm text-ink sm:col-span-2">{error}</p>}
              <Button type="submit" size="lg" className="sm:col-span-2 sm:justify-self-end">
                {status === "sending" ? "Sending…" : "Send my story"}
              </Button>
            </form>
          )}
        </Card>
      </Section>
    </>
  );
}
