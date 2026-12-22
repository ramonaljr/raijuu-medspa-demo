"use client";

import { CrmShell } from "@/components/crm/crm-shell";
import { day } from "@/components/crm/store";
import type { CrmConfig, CrmProps } from "@/components/crm/types";
import {
  CRM_SIMULATED_LEADS,
  CRM_STAGES,
  type CrmLead,
} from "@/lib/solene-data";

const ODDS = [0.1, 0.35, 0.65, 0.85];

const CONFIG: CrmConfig<CrmLead> = {
  brand: "Solene",
  greetingName: "Claire",
  person: "guest",
  people: "guests",
  valueLabel: "Plan value",
  monthly: [
    52000, 58000, 61000, 67000, 72000, 78000, 74000, 81000, 86000, 92000, 97000,
    63000,
  ],
  monthlyTarget: 75000,
  stages: CRM_STAGES.map((s, i) => ({
    id: s.id,
    label: s.label,
    odds: ODDS[i],
  })),
  theme: {
    bg: "#f5ece7",
    card: "#ffffff",
    ink: "#0a1d19",
    muted: "#5a6561",
    line: "#eaded7",
    a: ["#f2583b", "#0a1d19"],
    b: ["#f9d8cb", "#0a1d19"],
    dark: ["#06231f", "#ffffff"],
    hi: ["#fceae2", "#0a1d19"],
    chart: "#d6432a",
    radius: 20,
    pill: 999,
    headingFont: "var(--font-sans)",
  },
  steps: [
    {
      title: "The quiz is finished",
      detail: "The guest shares their skin goals, timing and any questions.",
    },
    {
      title: "The guest is matched",
      detail: "Goals and timing point to a treatment and a practitioner.",
    },
    {
      title: "A contact and a deal are created",
      detail: "The plan and its value stay on one card.",
    },
    {
      title: "A text goes out",
      detail: "It thanks the guest and offers a consultation time.",
    },
    {
      title: "The consultation is booked",
      detail: "The slot lands on the calendar and the card moves along.",
    },
  ],
  asks: [
    {
      text: "Does it hurt?",
      reply: (d) =>
        `Most guests describe mild pressure. Your practitioner will go through ${d.title} and numbing options first.`,
    },
    {
      text: "How long before my event?",
      reply: (d) =>
        "Four weeks is a safe gap for most treatments. We will confirm the right timing at your consultation.",
    },
    {
      text: "What does membership include?",
      reply: (d) =>
        "A monthly treatment credit and member pricing. We can walk you through it at your visit.",
    },
  ],
  fields: [
    {
      id: "plan",
      label: "Plan",
      type: "choice",
      options: [
        "Single Signature Visit",
        "3-Session Curated Series",
        "VIP Glow Membership",
      ],
    },
    { id: "savings", label: "Member savings", type: "money" },
    {
      id: "skin",
      label: "Skin type",
      type: "choice",
      options: ["Dry", "Oily", "Combination", "Sensitive"],
    },
    { id: "birthday", label: "Birthday", type: "date" },
    { id: "allergies", label: "Allergies", type: "text" },
    { id: "consent", label: "Consent form signed", type: "yesno" },
  ],
  objects: [
    {
      id: "memberships",
      label: "Memberships",
      single: "Membership",
      fields: [
        { id: "name", label: "Membership", type: "text" },
        {
          id: "status",
          label: "Status",
          type: "choice",
          options: ["Trial", "Active", "Paused", "Ended"],
        },
        { id: "monthly", label: "Monthly price", type: "money" },
        { id: "credits", label: "Visits left", type: "number" },
        { id: "renews", label: "Renews on", type: "date" },
      ],
    },
    {
      id: "sessions",
      label: "Treatments",
      single: "Treatment",
      fields: [
        { id: "name", label: "Treatment", type: "text" },
        {
          id: "status",
          label: "Status",
          type: "choice",
          options: ["Planned", "Booked", "Done", "Follow-up due"],
        },
        { id: "visit", label: "Visit number", type: "number" },
        { id: "area", label: "Area", type: "text" },
        {
          id: "provider",
          label: "Provider",
          type: "choice",
          options: ["Elena Chen", "Maya Laurent"],
        },
        { id: "date", label: "Date", type: "date" },
      ],
    },
  ],
  records: () => [
    {
      object: "memberships",
      person: "Aria Kensington",
      values: {
        name: "VIP Glow",
        status: "Active",
        monthly: 289,
        credits: 1,
        renews: day(11),
      },
    },
    {
      object: "memberships",
      person: "Claire Sato",
      values: {
        name: "VIP Glow",
        status: "Active",
        monthly: 289,
        credits: 2,
        renews: day(18),
      },
    },
    {
      object: "memberships",
      person: "Nadia Okafor",
      values: {
        name: "VIP Glow",
        status: "Trial",
        monthly: 289,
        credits: 1,
        renews: day(26),
      },
    },
    {
      object: "sessions",
      person: "Aria Kensington",
      values: {
        name: "Collagen biostimulator",
        status: "Booked",
        visit: 2,
        area: "Cheeks",
        provider: "Elena Chen",
        date: day(6),
      },
    },
    {
      object: "sessions",
      person: "Mila Navarro",
      values: {
        name: "BBL laser and HydraFacial",
        status: "Planned",
        visit: 1,
        area: "Full face",
        provider: "Elena Chen",
      },
    },
    {
      object: "sessions",
      person: "Claire Sato",
      values: {
        name: "HydraFacial and LED",
        status: "Follow-up due",
        visit: 4,
        area: "Full face",
        provider: "Maya Laurent",
        date: day(-3),
      },
    },
  ],
  companies: {
    fields: [
      { id: "perk", label: "Member perk", type: "text" },
      { id: "referrals", label: "Guests sent", type: "number" },
    ],
    records: () => [
      {
        name: "The Alder Hotel",
        people: ["Aria Kensington", "Mila Navarro"],
        values: {
          status: "Partner",
          industry: "Hotel",
          perk: "10% off the first facial",
          referrals: 14,
        },
      },
      {
        name: "Veil & Vow Bridal",
        people: ["Claire Sato"],
        values: {
          status: "Partner",
          industry: "Weddings",
          perk: "Bridal glow package",
          referrals: 9,
        },
      },
      {
        name: "Forma Pilates",
        people: ["Nadia Okafor"],
        values: {
          status: "Active",
          industry: "Fitness",
          perk: "Free skin scan",
          referrals: 6,
        },
      },
      {
        name: "Lumen Law Group",
        values: { status: "Prospect", industry: "Law firm" },
      },
    ],
  },
  rules: [
    {
      when: { type: "created" },
      if: { field: "value", op: "more", value: "2500" },
      steps: [{ type: "task", title: "Send {name} the consent form", days: 0 }],
    },
    {
      when: { type: "stage", stage: "consult-booked" },
      steps: [
        {
          type: "task",
          title: "Check {name}'s allergies before the visit",
          days: 1,
        },
      ],
    },
    {
      when: { type: "stage", stage: "vip-member" },
      steps: [
        {
          type: "message",
          text: "Welcome, {name}. Your membership is on, and your first visit is ready to book.",
        },
        { type: "wait", amount: 2, unit: "days" },
        {
          type: "check",
          filter: { field: "stage", op: "is", value: "vip-member" },
        },
        {
          type: "task",
          title: "Help {name} book the first member visit",
          days: 0,
        },
      ],
    },
  ],
  toDeal: (lead) => ({
    id: lead.id,
    name: lead.name,
    email: lead.email,
    phone: lead.phone,
    title: lead.treatmentInterest,
    value: lead.lifetimeValue,
    score: lead.score,
    stage: lead.stage,
    owner: "Studio team",
    source: lead.source,
    age: lead.createdAt,
    slot: lead.consultSlot,
    live: lead.isLiveSubmission,
    values: { plan: lead.planLabel, savings: lead.estSavings },
    messages: lead.messages.map((m) => ({
      id: m.id,
      role:
        m.sender === "guest" ? "in" : m.sender === "studio" ? "out" : "auto",
      text: m.text,
      time: m.time,
    })),
  }),
  sample: (n, id) => ({
    ...CRM_SIMULATED_LEADS[n % CRM_SIMULATED_LEADS.length],
    id,
    stage: "ig-lead",
    createdAt: "Just now",
    isLiveSubmission: true,
  }),
};

export function CrmDashboard(props: CrmProps<CrmLead>) {
  return <CrmShell config={CONFIG} {...props} />;
}

/** Shared with the form, so both sides show the same steps and colours */
export const CRM_LOOK = { steps: CONFIG.steps, theme: CONFIG.theme };
