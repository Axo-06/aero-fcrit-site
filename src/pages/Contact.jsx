import { useEffect, useId, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { AlertCircle, ArrowRight, ArrowUpRight, Check, Copy, Download, Loader2, MapPin, Mail } from "lucide-react";
import { CONTACT } from "../data/site.js";
import { SPONSOR_DECK } from "../data/content.js";
import { INQUIRY_TYPES, getInquiry } from "../data/inquiries.js";
import { EASE } from "../lib/motion.js";
import { usePageMeta } from "../lib/usePageMeta.js";
import { cn } from "../lib/utils.js";
import PageHeader from "../components/sections/PageHeader.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Card } from "../components/ui/Card.jsx";
import { Section } from "../components/ui/Section.jsx";
import { Turnstile, TURNSTILE_KEY } from "../components/ui/Turnstile.jsx";
import { IconSwap } from "../components/ui/IconSwap.jsx";
import { copyText, toast } from "../components/ui/Toast.jsx";

// Dev: Vite proxies /api → http://localhost:4000 (server/index.js)
// Prod: Vercel serves api/contact.js at /api/contact
const API_BASE = import.meta.env.VITE_API_BASE || "";
const ENDPOINT = `${API_BASE}/api/contact`;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const URL_RE = /^https?:\/\/[^\s.]+\.[^\s]+$/i;
const DEFAULT_TYPE = "sponsorship";
const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Fr. C. Rodrigues Institute of Technology, Sector 9A, Vashi, Navi Mumbai")}`;

// Limits mirror the server-side checks in api/contact.js
function validate(v, type) {
  const e = {};
  if (!v.name.trim()) e.name = "Please enter your name.";
  else if (v.name.length > 200) e.name = "Name is too long.";
  if (!v.email.trim()) e.email = "Please enter your email.";
  else if (!EMAIL.test(v.email.trim())) e.email = "That email address doesn't look right.";
  if (!v.message.trim()) e.message = "Please write a message.";
  else if (v.message.trim().length < 10) e.message = "A little more detail, please (10+ characters).";
  else if (v.message.length > 5000) e.message = "Message is too long (5000 characters max).";
  const d = v.details[type.id] || {};
  for (const f of type.fields) {
    const val = (d[f.name] || "").trim();
    if (f.required && !val) e[f.name] = `Please enter ${f.label.toLowerCase().replace(/ \(optional\)$/, "")}.`;
    else if (val.length > 300) e[f.name] = "That's too long (300 characters max).";
    else if (val && f.type === "url" && !URL_RE.test(val)) e[f.name] = "Enter a full link starting with https://";
    else if (val && f.type === "number" && !(Number(val) > 0)) e[f.name] = "Enter a number above zero.";
  }
  return e;
}

const EMPTY = { name: "", email: "", message: "", company: "", details: {} };

export default function Contact() {
  usePageMeta({
    title: "Contact & Sponsorship",
    description:
      "Sponsor or partner with Aero FCRIT, invite us for a workshop or event, send a technical or media query, or ask about joining the club.",
    path: "/contact",
  });

  const [params, setParams] = useSearchParams();
  const type = getInquiry(params.get("type") || DEFAULT_TYPE);

  const [values, setValues] = useState(() => {
    // Prefill the sponsorship tier from /contact?type=sponsorship&tier=Technical%20Partner
    const tier = params.get("tier");
    const opt = tier && INQUIRY_TYPES[0].fields.find((f) => f.name === "tier")?.options.find((o) => o.startsWith(tier));
    return opt ? { ...EMPTY, details: { sponsorship: { tier: opt } } } : EMPTY;
  });
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [serverError, setServerError] = useState("");
  const formRef = useRef(null);
  const [token, setToken] = useState("");
  const mounted = useRef(true);
  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);
  const errors = useMemo(() => validate(values, type), [values, type]);

  const setTab = (id) => {
    const next = new URLSearchParams(params);
    next.set("type", id);
    next.delete("tier");
    setParams(next, { replace: true });
    setTouched({});
    if (status !== "sending") setStatus("idle");
  };

  const set = (k) => (e) => setValues((v) => ({ ...v, [k]: e.target.value }));
  const setDetail = (k) => (e) =>
    setValues((v) => ({ ...v, details: { ...v.details, [type.id]: { ...(v.details[type.id] || {}), [k]: e.target.value } } }));
  const blur = (k) => () => setTouched((t) => ({ ...t, [k]: true }));
  const show = (k) => touched[k] && errors[k];

  async function onSubmit(e) {
    e.preventDefault();
    const order = ["name", "email", ...type.fields.map((f) => f.name), "message"];
    setTouched(Object.fromEntries(order.map((k) => [k, true])));
    const first = order.find((k) => errors[k]);
    if (status === "sending") return;
    if (first) {
      formRef.current?.querySelector(`[name="${first}"]`)?.focus();
      return;
    }
    if (TURNSTILE_KEY && !token) {
      setStatus("error");
      setServerError("The spam check isn't finished. Wait a moment and send again.");
      return;
    }
    setStatus("sending");
    setServerError("");
    const d = values.details[type.id] || {};
    const details = type.fields
      .map((f) => ({ label: f.label.replace(/ \(optional\)$/, ""), value: (d[f.name] || "").trim() }))
      .filter((x) => x.value);
    const org = (d.organization || d.institution || "").trim();
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        keepalive: true, // still delivers if the visitor leaves straight away
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          inquiryType: type.id,
          name: values.name.trim(),
          email: values.email.trim(),
          subject: org ? `${type.short}: ${org}` : type.short,
          details,
          message: values.message.trim(),
          company: values.company, // honeypot
          turnstileToken: token,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "We couldn't send your message. Please try again.");
      setStatus("success");
      setValues((v) => ({ ...EMPTY, details: { ...v.details, [type.id]: {} } }));
      setTouched({});
    } catch (err) {
      if (!mounted.current) toast("Your message didn't send. Please try again.", { tone: "info", duration: 6000 });
      setStatus("error");
      setServerError(err instanceof TypeError ? "Network error. Check your connection and try again." : err.message);
    }
  }

  return (
    <>
      <PageHeader
        index="05"
        label="Contact & Sponsorship"
        title={["Work with us"]}
        lede="Sponsors, event organisers, journalists and future members: pick what you're getting in touch about and we'll route it to the right people."
      />

      <Section space="md">
        <InquiryTabs value={type.id} onChange={setTab} />

        <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Form */}
          <Card
            tone="panel"
            marks
            className="p-6 sm:p-8 lg:col-span-8"
            role="tabpanel"
            id={`inq-panel`}
            aria-labelledby={`inq-tab-${type.id}`}
          >
            <AnimatePresence mode="wait" initial={false}>
              {status === "sending" || status === "success" ? (
                <motion.div
                  key="ok"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, transition: { duration: 0.1 } }}
                  transition={{ duration: 0.6, ease: EASE }}
                  role="status"
                  className="flex min-h-104 flex-col items-start justify-center"
                >
                  <span className={cn("relative flex h-12 w-12 items-center justify-center rounded-full border border-linecyan/50 text-linecyan", status === "success" && "pulse-confirm")}>
                    <IconSwap id={status}>
                      {status === "success" ? <Check size={22} strokeWidth={1.5} /> : <Loader2 size={22} strokeWidth={1.5} className="animate-spin" />}
                    </IconSwap>
                  </span>
                  <h2 className="mt-6 text-display-md uppercase">{status === "success" ? "Message received" : "Sending your message"}</h2>
                  <p className="mt-3 max-w-md text-inkdim">
                    {status === "success"
                      ? `Thanks for reaching out about ${type.short.toLowerCase()}. Someone from the team will reply to your email within a few days.`
                      : "Almost there. If it doesn't go through, your form comes back with everything you typed."}
                  </p>
                  <Button variant="secondary" className="mt-8" disabled={status !== "success"} onClick={() => setStatus("idle")}>
                    Send another message
                  </Button>
                </motion.div>
              ) : (
                <motion.form
                  key={`form-${type.id}`}
                  ref={formRef}
                  noValidate
                  onSubmit={onSubmit}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, transition: { duration: 0.1 } }}
                  transition={{ duration: 0.35, ease: EASE }}
                  className="grid gap-5 sm:grid-cols-2"
                  aria-describedby={status === "error" ? "form-error" : undefined}
                >
                  <div className="sm:col-span-2">
                    <h2 className="text-display-sm uppercase">{type.label}</h2>
                    <p className="mt-2 max-w-xl text-[0.95rem] text-inkdim">{type.blurb}</p>
                  </div>

                  {/* Honeypot: hidden from people, bots fill it */}
                  <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
                    <label>
                      Company
                      <input type="text" name="company" tabIndex={-1} autoComplete="off" value={values.company} onChange={set("company")} />
                    </label>
                  </div>

                  <Field label="Name" required error={show("name")}>
                    {(p) => <input {...p} name="name" autoComplete="name" value={values.name} onChange={set("name")} onBlur={blur("name")} />}
                  </Field>
                  <Field label="Email" required error={show("email")}>
                    {(p) => (
                      <input {...p} name="email" type="email" inputMode="email" autoComplete="email" value={values.email} onChange={set("email")} onBlur={blur("email")} />
                    )}
                  </Field>

                  {type.fields.map((f) => (
                    <DynamicField
                      key={`${type.id}-${f.name}`}
                      field={f}
                      value={values.details[type.id]?.[f.name] || ""}
                      onChange={setDetail(f.name)}
                      onBlur={blur(f.name)}
                      error={show(f.name)}
                    />
                  ))}

                  <Field
                    label={type.messageLabel}
                    required
                    error={show("message")}
                    className="sm:col-span-2"
                    hint={`${values.message.length} / 5000`}
                  >
                    {(p) => (
                      <textarea
                        {...p}
                        name="message"
                        rows={6}
                        placeholder={type.messagePlaceholder}
                        value={values.message}
                        onChange={set("message")}
                        onBlur={blur("message")}
                        className={cn(p.className, "resize-y")}
                      />
                    )}
                  </Field>

                  <Turnstile onToken={setToken} className="sm:col-span-2" />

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
                    <Button type="submit" size="lg" className="sm:ml-auto">
                      Send {type.id === "general" ? "message" : "enquiry"} <ArrowRight size={16} strokeWidth={1.5} />
                    </Button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </Card>

          <ClubInfoPanel type={type} />
        </div>
      </Section>
    </>
  );
}

/* ------------------------------------------------------------------ */

function InquiryTabs({ value, onChange }) {
  const refs = useRef([]);
  const onKeyDown = (e, i) => {
    const n = INQUIRY_TYPES.length;
    let j = null;
    if (e.key === "ArrowRight") j = (i + 1) % n;
    if (e.key === "ArrowLeft") j = (i - 1 + n) % n;
    if (e.key === "Home") j = 0;
    if (e.key === "End") j = n - 1;
    if (j === null) return;
    e.preventDefault();
    onChange(INQUIRY_TYPES[j].id);
    refs.current[j]?.focus();
  };
  return (
    <div
      role="tablist"
      aria-label="What are you getting in touch about?"
      className="no-scrollbar -mx-5 flex gap-1.5 overflow-x-auto px-5 pb-1 sm:mx-0 sm:grid sm:grid-cols-2 sm:px-0 lg:grid-cols-4"
    >
      {INQUIRY_TYPES.map((t, i) => {
        const active = t.id === value;
        return (
          <button
            key={t.id}
            ref={(el) => (refs.current[i] = el)}
            id={`inq-tab-${t.id}`}
            type="button"
            role="tab"
            aria-selected={active}
            aria-controls="inq-panel"
            tabIndex={active ? 0 : -1}
            onClick={() => onChange(t.id)}
            onKeyDown={(e) => onKeyDown(e, i)}
            className={cn(
              "group relative shrink-0 rounded-[3px] border px-4 py-3 text-left transition-colors duration-300 sm:py-4",
              active ? "border-transparent text-hangardeep" : "border-hairline text-inkdim hover:border-hairlinestrong hover:text-ink"
            )}
          >
            {active && (
              <motion.span
                layoutId="inq-pill"
                aria-hidden="true"
                className="absolute inset-0 rounded-[3px] bg-specular-brass shadow-brass"
                transition={{ duration: 0.5, ease: EASE }}
              />
            )}
            <span className="relative z-1 flex items-center gap-3">
              <span className={cn("font-mono text-micro tabular", active ? "text-hangardeep/80" : "text-linecyan")}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="whitespace-nowrap font-mono text-[0.72rem] uppercase tracking-[0.12em]">
                <span className="sm:hidden">{t.short}</span>
                <span className="hidden sm:inline">{t.label}</span>
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
}

function ClubInfoPanel({ type }) {
  const [copied, setCopied] = useState(false);
  const onCopy = async () => {
    const ok = await copyText(CONTACT.email);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
    toast(ok ? "Email copied to clipboard" : "Couldn't copy. Select the address instead.", { tone: ok ? "success" : "info" });
  };
  return (
    <aside className="lg:col-span-4" aria-label="Club contact details">
      <div className="space-y-4 lg:sticky lg:top-28">
        <Card tone="deep" className="p-6">
          <p className="label flex items-center gap-2 text-ink">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-linecyan animate-status-pulse" />
            Direct line
          </p>

          <dl className="mt-6 space-y-6">
            <div>
              <dt className="label flex items-center gap-2">
                <Mail size={13} strokeWidth={1.5} aria-hidden="true" /> Email
              </dt>
              <dd className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-2">
                <a href={`mailto:${CONTACT.email}`} className="break-all text-ink underline-offset-4 hover:text-brass hover:underline">
                  {CONTACT.email}
                </a>
                <Button variant="secondary" size="sm" onClick={onCopy} aria-label={`Copy ${CONTACT.email}`}>
                  <IconSwap id={copied ? "done" : "copy"}>
                    {copied ? <Check size={13} strokeWidth={1.5} /> : <Copy size={13} strokeWidth={1.5} />}
                  </IconSwap>{" "}
                  Copy
                </Button>
              </dd>
            </div>
            <div>
              <dt className="label flex items-center gap-2">
                <MapPin size={13} strokeWidth={1.5} aria-hidden="true" /> Workshop
              </dt>
              <dd className="mt-2 text-[0.95rem] leading-relaxed text-inkdim">
                {CONTACT.address}
                <a href={MAPS_URL} target="_blank" rel="noreferrer" className="label mt-2 flex items-center gap-1 hover:text-ink">
                  Open in Maps <ArrowUpRight size={12} strokeWidth={1.5} aria-hidden="true" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </dd>
            </div>
            <div>
              <dt className="label">Social</dt>
              <dd className="mt-2 flex flex-wrap gap-x-5 gap-y-2">
                {CONTACT.socials.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-ink hover:text-brass">
                    {s.label} <ArrowUpRight size={13} strokeWidth={1.5} aria-hidden="true" />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ))}
              </dd>
            </div>
          </dl>
        </Card>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={type.id} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.35, ease: EASE }}>
            {type.id === "sponsorship" && (
              <Card tone="bare" className="p-6">
                <p className="label text-brass">Sponsorship deck</p>
                <p className="mt-2 text-sm leading-relaxed text-inkdim">Tiers, audience reach and past partners, in one PDF.</p>
                <Button asChild variant="secondary" size="sm" className="mt-4">
                  <a href={SPONSOR_DECK} download>
                    <Download size={13} strokeWidth={1.5} /> Download deck (PDF)
                  </a>
                </Button>
              </Card>
            )}
            {type.id === "general" && (
              <Card tone="bare" className="p-6">
                <p className="label text-brass">Joining?</p>
                <p className="mt-2 text-sm leading-relaxed text-inkdim">
                  No experience needed. Expect 8–10 hours a week and a ₹3,000 membership fee. Mention your branch, year and which
                  division interests you.
                </p>
              </Card>
            )}
            {type.id === "collaboration" && (
              <Card tone="bare" className="p-6">
                <p className="label text-brass">Lead time</p>
                <p className="mt-2 text-sm leading-relaxed text-inkdim">
                  Workshops and demo flights work best with a few weeks' notice, especially close to competition season.
                </p>
              </Card>
            )}
            {type.id === "technical" && (
              <Card tone="bare" className="p-6">
                <p className="label text-brass">Media kit</p>
                <p className="mt-2 text-sm leading-relaxed text-inkdim">
                  Need photos or logos? Say what they're for in your message and we'll share originals with credit details.
                </p>
              </Card>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </aside>
  );
}

const SELECT_STYLE = {
  backgroundImage:
    "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 8' fill='none' stroke='%23a9b6c8' stroke-width='1.2'><path d='M1 1l5 5 5-5'/></svg>\")",
};

function DynamicField({ field: f, value, onChange, onBlur, error }) {
  return (
    <Field label={f.label} required={f.required} error={error} className={cn(f.full && "sm:col-span-2")}>
      {(p) =>
        f.type === "select" ? (
          <select
            {...p}
            name={f.name}
            value={value}
            onChange={onChange}
            onBlur={onBlur}
            className={cn(p.className, "appearance-none bg-size-[12px] bg-position-[right_1rem_center] bg-no-repeat pr-10", !value && "text-inkdim/80")}
            style={SELECT_STYLE}
          >
            <option value="" className="bg-hangardeep">Select…</option>
            {f.options.map((o) => (
              <option key={o} value={o} className="bg-hangardeep text-ink">
                {o}
              </option>
            ))}
          </select>
        ) : (
          <input
            {...p}
            name={f.name}
            type={f.type}
            value={value}
            onChange={onChange}
            onBlur={onBlur}
            placeholder={f.placeholder}
            autoComplete={f.autoComplete}
            inputMode={f.type === "number" ? "numeric" : f.type === "tel" ? "tel" : f.type === "url" ? "url" : undefined}
            min={f.type === "number" ? 1 : undefined}
            className={cn(p.className, f.type === "date" && "scheme-dark")}
          />
        )
      }
    </Field>
  );
}

function Field({ label, error, hint, required, className, children }) {
  const id = useId();
  const errId = `${id}-err`;
  return (
    <div className={className}>
      <div className="mb-2 flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="label text-ink">
          {label}
          {required && (
            <span aria-hidden="true" className="ml-1 text-brass">
              *
            </span>
          )}
        </label>
        {hint && <span className="font-mono text-micro text-inkdim/80 tabular">{hint}</span>}
      </div>
      {children({
        id,
        className: "field",
        required,
        "aria-required": required || undefined,
        "aria-invalid": error ? "true" : undefined,
        "aria-describedby": error ? errId : undefined,
      })}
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
