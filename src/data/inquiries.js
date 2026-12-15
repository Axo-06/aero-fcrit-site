// Inquiry types for the Contact / Sponsorship hub (/contact).
// Each type adds its own fields on top of the shared Name / Email / Message.
// Link straight to a tab with /contact?type=<id>  (e.g. /contact?type=sponsorship&tier=Technical%20Partner)
//
// Field: { name, label, type: "text" | "select" | "date" | "number" | "tel" | "url",
//          required?, options?, placeholder?, autoComplete?, full? (spans both columns) }
// The server (api/contact.js) accepts these as a `details` object and lists them in the email.

import { SPONSOR_TIERS } from "./content.js";

export const INQUIRY_TYPES = [
  {
    id: "sponsorship",
    label: "Sponsorship & Partnerships",
    short: "Sponsorship",
    blurb: "Fund a competition season, supply components, or partner with us on outreach. We'll send the sponsorship deck and a proposal.",
    messageLabel: "How would you like to partner with us?",
    messagePlaceholder: "Budget range, components or services you could offer, timelines, and what you'd like in return.",
    fields: [
      { name: "organization", label: "Company / organisation", type: "text", required: true, autoComplete: "organization" },
      { name: "designation", label: "Your role", type: "text", placeholder: "e.g. Marketing Manager", autoComplete: "organization-title" },
      {
        name: "tier",
        label: "Tier of interest",
        type: "select",
        options: [...SPONSOR_TIERS.map((t) => `${t.name} (${t.range})`), "In-kind / components", "Not sure yet"],
      },
      { name: "phone", label: "Phone (optional)", type: "tel", autoComplete: "tel" },
      { name: "website", label: "Website (optional)", type: "url", placeholder: "https://", autoComplete: "url", full: true },
    ],
  },
  {
    id: "collaboration",
    label: "Workshop / Event Collaboration",
    short: "Workshop / Event",
    blurb: "Invite us for a UAV workshop, guest session, demo flight or exhibition, or co-host an inter-college event.",
    messageLabel: "Tell us about the event",
    messagePlaceholder: "Audience, format, venue, what you'd like us to cover or demonstrate.",
    fields: [
      { name: "institution", label: "Institution / organiser", type: "text", required: true, autoComplete: "organization" },
      {
        name: "eventType",
        label: "Event type",
        type: "select",
        options: ["Hands-on workshop", "Guest lecture / talk", "Competition or hackathon", "Exhibition / demo flight", "Other"],
      },
      { name: "eventDate", label: "Proposed date", type: "date" },
      { name: "attendees", label: "Expected participants", type: "number", placeholder: "e.g. 60" },
    ],
  },
  {
    id: "technical",
    label: "Technical & Media Query",
    short: "Technical / Media",
    blurb: "Questions about our airframes or research, press and interview requests, or photo and video use.",
    messageLabel: "Your question or request",
    messagePlaceholder: "Which project or topic, what you need, and any deadline.",
    fields: [
      {
        name: "queryType",
        label: "Query type",
        type: "select",
        options: ["Technical question", "Press / media", "Interview or feature", "Photo / video usage", "Research collaboration"],
      },
      { name: "organization", label: "Publication / organisation (optional)", type: "text", autoComplete: "organization" },
      { name: "deadline", label: "Deadline (optional)", type: "date" },
    ],
  },
  {
    id: "general",
    label: "General",
    short: "General",
    blurb: "Joining the club, alumni, or anything else. Students from any branch are welcome.",
    messageLabel: "Message",
    messagePlaceholder: "If you're joining: your branch, year and which division interests you.",
    fields: [
      { name: "topic", label: "I'm writing about", type: "select", options: ["Joining the club", "Alumni", "Something else"] },
      { name: "branchYear", label: "Branch & year (students)", type: "text", placeholder: "e.g. Mechanical, SE" },
    ],
  },
];

export const getInquiry = (id) => INQUIRY_TYPES.find((t) => t.id === id) || INQUIRY_TYPES[INQUIRY_TYPES.length - 1];
