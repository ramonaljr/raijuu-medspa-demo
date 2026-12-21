"use client";

import { CrmShell } from "@/components/crm/crm-shell";
import type { CrmConfig, CrmProps, MessageRole } from "@/components/crm/types";
import {
  CRM_SIMULATED_LEADS,
  CRM_STAGES,
  type CrmLead,
  type CrmStageId,
} from "@/lib/solene-data";

const newId = (id: string) =>
  `${id}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;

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
    fields: [
      { label: "Plan", value: lead.planLabel },
      {
        label: "Member savings",
        value: `$${lead.estSavings.toLocaleString("en-US")}`,
      },
    ],
    messages: lead.messages.map((m) => ({
      id: m.id,
      role:
        m.sender === "guest" ? "in" : m.sender === "studio" ? "out" : "auto",
      text: m.text,
      time: m.time,
    })),
  }),
  move: (lead, stage) => ({ ...lead, stage: stage as CrmStageId }),
  addMessage: (lead, role: MessageRole, text) => ({
    ...lead,
    messages: [
      ...lead.messages,
      {
        id: newId(lead.id),
        sender: role === "in" ? "guest" : role === "out" ? "studio" : "ai",
        text,
        time: "Just now",
      },
    ],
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
