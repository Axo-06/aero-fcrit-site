import { useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { AlertCircle, ArrowRight, Check, Loader2 } from "lucide-react";
import { CONTACT } from "../data/site.js";
import { EASE } from "../lib/motion.js";
import { usePageMeta } from "../lib/usePageMeta.js";
import { cn } from "../lib/utils.js";
import PageHeader from "../components/sections/PageHeader.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Card } from "../components/ui/Card.jsx";
import { Section } from "../components/ui/Section.jsx";

// Dev: Vite proxies /api → http://localhost:4000 (server/index.js)
// Prod: Vercel serves api/contact.js at /api/contact
const API_BASE = import.meta.env.VITE_API_BASE || "";
const ENDPOINT = `${API_BASE}/api/contact`;

const TOPICS = ["Joining the club", "Sponsorship", "Collaboration / research", "Media", "Something else"];
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Limits mirror the server-side checks in api/contact.js
function validate(v) {
  const e = {};
  if (!v.name.trim()) e.name = "Please enter your name.";
  else if (v.name.length > 200) e.name = "Name is too long.";
  if (!v.email.trim()) e.email = "Please enter your email.";
  else if (!EMAIL.test(v.email.trim())) e.email = "That email address doesn't look right.";
  if (!v.message.trim()) e.message = "Please write a message.";
  else if (v.message.trim().length < 10) e.message = "A little more detail, please (10+ characters).";
  else if (v.message.length > 5000) e.message = "Message is too long (5000 characters max).";
  return e;
}

const EMPTY = { name: "", email: "", topic: TOPICS[0], message: "", company: "" };

export default function Contact() {
  usePageMeta({
    title: "Join / Contact",
    description: "Apply to join Aero FCRIT, enquire about sponsorship, or get in touch with the team.",
    path: "/contact",
  });

  const [values, setValues] = useState(EMPTY);
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [serverError, setServerError] = useState("");
  const formRef = useRef(null);
  const errors = validate(values);

  const set = (k) => (e) => setValues((v) => ({ ...v, [k]: e.target.value }));
  const blur = (k) => () => setTouched((t) => ({ ...t, [k]: true }));
  const show = (k) => touched[k] && errors[k];

  async function onSubmit(e) {
    e.preventDefault();
    setTouched({ name: true, email: true, message: true });
    if (Object.keys(errors).length) {
      const first = ["name", "email", "message"].find((k) => errors[k]);
      formRef.current?.querySelector(`[name="${first}"]`)?.focus();
      return;
    }
    setStatus("sending");
    setServerError("");
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          subject: values.topic,
          message: values.message.trim(),
          company: values.company, // honeypot
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "We couldn't send your message. Please try again.");
      setStatus("success");
      setValues(EMPTY);
      setTouched({});
    } catch (err) {
      setStatus("error");
      setServerError(
        err instanceof TypeError ? "Network error. Check your connection and try again." : err.message
      );
    }
  }

  return (
    <>
      <PageHeader
        index="05"
        label="Join / Contact"
        title={["Fly with us"]}
        lede="Students from any branch, sponsors, mentors and collaborators are welcome. Tell us a little about yourself and we'll reply by email."
      />

      <Section space="md">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Details */}
          <aside className="lg:col-span-4">
            <dl className="space-y-8">
              <div>
                <dt className="label">Email</dt>
                <dd className="mt-2">
                  <a href={`mailto:${CONTACT.email}`} className="text-lg text-ink underline-offset-4 hover:text-brass hover:underline">
                    {CONTACT.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="label">Workshop</dt>
                <dd className="mt-2 text-inkdim">{CONTACT.address}</dd>
              </div>
              <div>
                <dt className="label">Social</dt>
                <dd className="mt-2 flex gap-5">
                  {CONTACT.socials.map((s) => (
                    <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="text-ink hover:text-brass">
                      {s.label}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ))}
                </dd>
              </div>
              <div className="border-t border-hairline pt-8">
                <dt className="label">Joining?</dt>
                <dd className="mt-2 text-sm leading-relaxed text-inkdim">
                  No experience needed. Expect 8–10 hours a week and a ₹3,000 membership fee. Mention your branch, year
                  and which division interests you.
                </dd>
              </div>
            </dl>
          </aside>

          {/* Form */}
          <Card tone="panel" marks className="p-6 sm:p-8 lg:col-span-8">
            <AnimatePresence mode="wait" initial={false}>
              {status === "success" ? (
                <motion.div
                  key="ok"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6, ease: EASE }}
                  role="status"
                  className="flex min-h-[26rem] flex-col items-start justify-center"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-linecyan/50 text-linecyan">
                    <Check size={22} strokeWidth={1.5} />
                  </span>
                  <h2 className="mt-6 text-display-md uppercase">Message received</h2>
                  <p className="mt-3 max-w-md text-inkdim">
                    Thanks for reaching out. Someone from the team will reply to your email within a few days.
                  </p>
                  <Button variant="secondary" className="mt-8" onClick={() => setStatus("idle")}>
                    Send another message
                  </Button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  ref={formRef}
                  noValidate
                  onSubmit={onSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4, ease: EASE }}
                  className="grid gap-5 sm:grid-cols-2"
                  aria-describedby={status === "error" ? "form-error" : undefined}
                >
                  {/* Honeypot: hidden from people, bots fill it */}
                  <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                    <label>
                      Company
                      <input type="text" name="company" tabIndex={-1} autoComplete="off" value={values.company} onChange={set("company")} />
                    </label>
                  </div>

                  <Field label="Name" error={show("name")}>
                    {(p) => <input {...p} name="name" autoComplete="name" value={values.name} onChange={set("name")} onBlur={blur("name")} />}
                  </Field>
                  <Field label="Email" error={show("email")}>
                    {(p) => (
                      <input {...p} name="email" type="email" inputMode="email" autoComplete="email" value={values.email} onChange={set("email")} onBlur={blur("email")} />
                    )}
                  </Field>
                  <Field label="I'm interested in" className="sm:col-span-2">
                    {(p) => (
                      <select {...p} name="topic" value={values.topic} onChange={set("topic")} className={cn(p.className, "appearance-none bg-[length:12px] bg-[right_1rem_center] bg-no-repeat pr-10")} style={{ backgroundImage: "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 8' fill='none' stroke='%23afc0b6' stroke-width='1.2'><path d='M1 1l5 5 5-5'/></svg>\")" }}>
                        {TOPICS.map((t) => (
                          <option key={t} className="bg-hangardeep">{t}</option>
                        ))}
                      </select>
                    )}
                  </Field>
                  <Field label="Message" error={show("message")} className="sm:col-span-2" hint={`${values.message.length} / 5000`}>
                    {(p) => <textarea {...p} name="message" rows={6} value={values.message} onChange={set("message")} onBlur={blur("message")} className={cn(p.className, "resize-y")} />}
                  </Field>

                  <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                    <AnimatePresence>
                      {status === "error" && (
                        <motion.p
                          id="form-error"
                          role="alert"
                          initial={{ opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.4, ease: EASE }}
                          className="flex items-start gap-2 text-sm text-ink"
                        >
                          <AlertCircle size={16} strokeWidth={1.5} className="mt-0.5 shrink-0 text-signal" />
                          <span>
                            {serverError} You can also email{" "}
                            <a className="underline underline-offset-4 hover:text-brass" href={`mailto:${CONTACT.email}`}>
                              {CONTACT.email}
                            </a>
                            .
                          </span>
                        </motion.p>
                      )}
                    </AnimatePresence>
                    <Button type="submit" size="lg" disabled={status === "sending"} className="sm:ml-auto" aria-live="polite">
                      {status === "sending" ? (
                        <>
                          <Loader2 size={16} strokeWidth={1.5} className="animate-spin" /> Sending
                        </>
                      ) : (
                        <>
                          Send message <ArrowRight size={16} strokeWidth={1.5} />
                        </>
                      )}
                    </Button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </Card>
        </div>
      </Section>
    </>
  );
}

function Field({ label, error, hint, className, children }) {
  const id = useId();
  const errId = `${id}-err`;
  return (
    <div className={className}>
      <div className="mb-2 flex items-baseline justify-between">
        <label htmlFor={id} className="label text-ink">
          {label}
        </label>
        {hint && <span className="font-mono text-micro text-inkdim/70 tabular">{hint}</span>}
      </div>
      {children({ id, className: "field", "aria-invalid": error ? "true" : undefined, "aria-describedby": error ? errId : undefined })}
      <AnimatePresence initial={false}>
        {error && (
          <motion.p
            id={errId}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="mt-2 flex items-center gap-1.5 text-[0.82rem] text-ink"
          >
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-signal" />
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
