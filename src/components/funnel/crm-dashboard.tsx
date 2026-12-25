"use client";

import { CrmShell } from "@/components/crm/crm-shell";
import {
  addNote,
  addTask,
  day,
  setRecord,
} from "@/components/crm/store";
import {
  formatMoney,
  type CrmConfig,
  type CrmProps,
  type ObjectRecord,
} from "@/components/crm/types";
import {
  BASE_PATH,
  CRM_SIMULATED_LEADS,
  CRM_STAGES,
  type CrmLead,
} from "@/lib/solene-data";

const ODDS = [0.1, 0.35, 0.65, 0.85];

const PROVIDERS = ["Elena Chen", "Maya Laurent"];

const isActiveStatus = (v: unknown) =>
  String(v ?? "").toLowerCase() === "active";

const CONFIG: CrmConfig<CrmLead> = {
  basePath: BASE_PATH,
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
  stages: [
    ...CRM_STAGES.map((s, i) => ({
      id: s.id,
      label: s.label,
      odds: ODDS[i],
      kind: "open" as const,
    })),
    {
      id: "package-purchased",
      label: "Package Purchased",
      odds: 1,
      kind: "won",
    },
    {
      id: "lapsed",
      label: "Lapsed",
      odds: 0,
      kind: "lost",
    },
  ],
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
          options: PROVIDERS,
        },
        {
          id: "membership",
          label: "Membership",
          type: "relation",
          targetObject: "memberships",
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
        membership: "rec-0",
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
        date: day(2),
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
        membership: "rec-1",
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
    {
      when: {
        type: "objectUpdated",
        object: "sessions",
        field: "status",
        value: "Done",
      },
      steps: [
        {
          type: "message",
          channel: "sms",
          text: "Hi {name}, thank you for visiting Solene today. For the next 24 hours, avoid saunas, heavy workouts, and active retinoids, and wear mineral SPF tomorrow morning.",
        },
        {
          type: "task",
          title: "Send 24h post-care check-in to {name}",
          days: 1,
        },
      ],
    },
    {
      when: {
        type: "dateDue",
        scope: "deals",
        dateField: "birthday",
        offsetDays: 0,
      },
      steps: [
        {
          type: "message",
          channel: "email",
          text: "Happy birthday, {name}! Enjoy a complimentary LED glow boost on your next Solene visit this month.",
        },
        {
          type: "task",
          title: "Apply VIP birthday perk credit for {name}",
          days: 0,
        },
      ],
    },
    {
      when: {
        type: "dateDue",
        scope: "sessions",
        dateField: "date",
        offsetDays: 90,
      },
      steps: [
        {
          type: "task",
          title: "Invite {name} for their 90-day touch-up visit",
          days: 0,
        },
      ],
    },
  ],
  templates: [
    {
      name: "Pre-Visit Prep & Consent",
      channel: "email",
      body: "Hi {name}, we are looking forward to seeing you for {interest}. Please pause retinoids and exfoliants 5 days before your visit and complete your digital consent form ahead of arrival.",
    },
    {
      name: "24h Post-Care",
      channel: "sms",
      body: "Hi {name}, checking in 24 hours after your Solene visit! Keep your barrier calm with gentle cleanser, moisturizer, and mineral SPF. Reply anytime if you have questions.",
    },
    {
      name: "90-Day Touch-Up",
      channel: "sms",
      body: "Hi {name}, it has been about 90 days since your last session—the ideal window to maintain your results. Shall we reserve a slot with your provider this week?",
    },
    {
      name: "VIP Birthday Perk",
      channel: "email",
      body: "Happy birthday, {name}! As a thank-you from Solene, we added a complimentary LED cellular glow boost to your account for your next visit this month.",
    },
  ],
  calendarResource: {
    label: "Provider",
    field: "provider",
    objectId: "sessions",
    options: PROVIDERS,
  },
  events: [
    {
      title: "Mila Navarro — BBL + VISIA Consult",
      start: `${day(0)}T11:00`,
      end: `${day(0)}T12:00`,
      dealId: "spa-lead-2",
      recordId: "rec-4",
      objectId: "sessions",
      resource: "Elena Chen",
      status: "confirmed",
      notes: "VISIA 3D baseline scan and pigment calibration.",
    },
    {
      title: "Savannah Cho — Balance Consult",
      start: `${day(1)}T10:15`,
      end: `${day(1)}T11:00`,
      dealId: "spa-lead-4",
      resource: "Maya Laurent",
      status: "confirmed",
      notes: "First-time neuromodulator consultation.",
    },
    {
      title: "Claire Sato — HydraFacial Follow-Up",
      start: `${day(2)}T14:00`,
      end: `${day(2)}T15:00`,
      dealId: "spa-lead-3",
      recordId: "rec-5",
      objectId: "sessions",
      resource: "Maya Laurent",
      status: "confirmed",
      notes: "VIP monthly credit visit + barrier check.",
    },
    {
      title: "Nadia Okafor — Event Glow Facial",
      start: `${day(3)}T09:30`,
      end: `${day(3)}T10:30`,
      dealId: "spa-lead-6",
      resource: "Elena Chen",
      status: "tentative",
      notes: "Pending consent form confirmation.",
    },
    {
      title: "Aria Kensington — Collagen Session 2",
      start: `${day(6)}T11:00`,
      end: `${day(6)}T12:00`,
      dealId: "spa-lead-1",
      recordId: "rec-3",
      objectId: "sessions",
      resource: "Elena Chen",
      status: "confirmed",
      notes: "VIP member session 2 of 3; deduct credit upon completion.",
    },
  ],
  savedViews: [
    {
      name: "VIP Members",
      scope: "deals",
      mode: "table",
      filters: [{ field: "stage", op: "is", value: "vip-member" }],
      sort: { field: "value", desc: true },
      hidden: [],
    },
    {
      name: "Missing Consent",
      scope: "deals",
      mode: "table",
      filters: [{ field: "consent", op: "is", value: "false" }],
      sort: { field: "score", desc: true },
      hidden: [],
    },
    {
      name: "Follow-Up Due",
      scope: "sessions",
      mode: "table",
      filters: [{ field: "status", op: "is", value: "Follow-up due" }],
      sort: { field: "date", desc: false },
      hidden: [],
    },
  ],
  dealActions: [
    {
      id: "check-consent-gate",
      label: "Check Consent Gate",
      run: (deal, state) => {
        const signed = Boolean(deal.values.consent);
        if (signed) {
          return addNote(
            state,
            deal.id,
            "Consent Gate Cleared: Signed consent form is verified on file. Ready for treatment.",
          );
        }
        let next = addNote(
          state,
          deal.id,
          "Consent Gate Warning: Consent form is NOT signed yet. Send the Pre-Visit Prep & Consent template before proceeding.",
        );
        const taskTitle = `Collect signed consent form from ${deal.name}`;
        const alreadyOpen = next.tasks.some(
          (t) => !t.done && t.dealId === deal.id && t.title === taskTitle,
        );
        if (!alreadyOpen) {
          next = addTask(next, {
            title: taskTitle,
            due: day(0),
            dealId: deal.id,
          });
        }
        return next;
      },
    },
  ],
  recordActions: [
    {
      id: "mark-done-deduct-credit",
      label: "Mark Done & Deduct Credit",
      objectId: "sessions",
      run: (record, state) => {
        const name = String(record.values.name ?? "Treatment");
        let next = setRecord(
          state,
          record.id,
          (r) => ({ ...r, values: { ...r.values, status: "Done" } }),
          { rules: true, changedField: "status" },
        );
        const relId =
          typeof record.relations?.membership === "string"
            ? record.relations.membership
            : typeof record.values.membership === "string"
              ? record.values.membership
              : undefined;
        let membership: ObjectRecord | undefined = relId
          ? next.records.find(
              (r) => r.id === relId && r.object === "memberships",
            )
          : undefined;
        if (!membership && record.dealId) {
          membership = next.records.find(
            (r) =>
              r.object === "memberships" &&
              r.dealId === record.dealId &&
              ["active", "trial"].includes(
                String(r.values.status ?? "").toLowerCase(),
              ),
          );
        }
        if (membership) {
          const prevCredits = Number(membership.values.credits ?? 0);
          const nextCredits = Math.max(0, prevCredits - 1);
          next = setRecord(
            next,
            membership.id,
            (r) => ({
              ...r,
              values: { ...r.values, credits: nextCredits },
            }),
            { rules: true, changedField: "credits" },
          );
          if (record.dealId) {
            next = addNote(
              next,
              record.dealId,
              prevCredits > 0
                ? `Completed "${name}" and deducted 1 credit from ${String(membership.values.name ?? "Membership")} (${prevCredits} -> ${nextCredits} left).`
                : `Completed "${name}". Linked membership has 0 visit credits remaining.`,
            );
          }
        } else if (record.dealId) {
          next = addNote(
            next,
            record.dealId,
            `Completed "${name}" (no linked membership found to deduct a credit).`,
          );
        }
        return next;
      },
    },
  ],
  overviewExtras: [
    {
      id: "active-membership-mrr",
      label: "Active Membership MRR",
      tone: "accent",
      value: (state) => {
        const cur = state.settings?.currency ?? "USD";
        const mrr = state.records
          .filter(
            (r) =>
              r.object === "memberships" && isActiveStatus(r.values.status),
          )
          .reduce((sum, r) => sum + Number(r.values.monthly ?? 0), 0);
        return formatMoney(mrr, cur);
      },
      detail: (state) => {
        const active = state.records.filter(
          (r) => r.object === "memberships" && isActiveStatus(r.values.status),
        );
        const trials = state.records.filter(
          (r) =>
            r.object === "memberships" &&
            String(r.values.status ?? "").toLowerCase() === "trial",
        ).length;
        return `${active.length} active${trials ? ` · ${trials} trial` : ""}`;
      },
    },
    {
      id: "member-credits-left",
      label: "Member Credits Left",
      tone: "positive",
      value: (state) => {
        const total = state.records
          .filter((r) => r.object === "memberships")
          .reduce((sum, r) => sum + Math.max(0, Number(r.values.credits ?? 0)), 0);
        return String(total);
      },
      detail: () => "Redeemable via Treatments",
    },
    {
      id: "missing-consent",
      label: "Missing Consent",
      tone: "warning",
      value: (state) =>
        String(state.deals.filter((d) => !d.values.consent).length),
      detail: (state) => `of ${state.deals.length} guests`,
    },
    {
      id: "follow-ups-due",
      label: "Follow-Ups Due",
      value: (state) =>
        String(
          state.records.filter(
            (r) =>
              r.object === "sessions" &&
              String(r.values.status ?? "").toLowerCase() === "follow-up due",
          ).length,
        ),
      detail: () => "Scheduled touch-ups",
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
    tags: (lead as CrmLead & { tags?: string[] }).tags,
    values: { plan: lead.planLabel, savings: lead.estSavings },
    messages: lead.messages.map((m) => ({
      id: m.id,
      role:
        m.sender === "guest" ? "in" : m.sender === "studio" ? "out" : "auto",
      text: m.text,
      time: m.time,
    })),
  }),
  onFunnelLead: (lead, deal) => {
    const ext = lead as CrmLead & {
      bookedSlotStart?: string;
      bookedSlotEnd?: string;
      bookedResource?: string;
      tags?: string[];
    };
    const utmKeys = [
      "utm_source",
      "utm_medium",
      "utm_campaign",
      "utm_content",
      "utm_term",
      "gclid",
      "fbclid",
      "msclkid",
      "ref",
      "referrer",
    ] as const;
    const preservedUtm: Record<string, string> = {};
    for (const key of utmKeys) {
      const val = deal.values?.[key];
      if (typeof val === "string" && val.trim()) preservedUtm[key] = val;
    }

    const matchedProvider =
      ext.bookedResource && PROVIDERS.includes(ext.bookedResource)
        ? ext.bookedResource
        : PROVIDERS.find((p) => (lead.consultSlot ?? "").includes(p)) ??
          PROVIDERS[0];

    const hasSlot = Boolean(lead.consultSlot || ext.bookedSlotStart);
    const startIso = ext.bookedSlotStart || `${day(1)}T10:00:00`;
    const endIso = ext.bookedSlotEnd || `${day(1)}T10:45:00`;
    const visitDate = startIso.slice(0, 10);
    const isVip = lead.planLabel === "VIP Glow Membership";
    const membershipId = isVip
      ? `rec-funnel-memberships-${deal.id}-0`
      : undefined;
    const sessionId = `rec-funnel-sessions-${deal.id}-0`;

    const records: Array<{
      id?: string;
      object: string;
      values: Record<string, string | number | boolean>;
      relations?: Record<string, string | string[]>;
    }> = [];

    if (membershipId) {
      records.push({
        id: membershipId,
        object: "memberships",
        values: {
          name: "VIP Glow",
          status: "Trial",
          monthly: 289,
          credits: 1,
          renews: day(30),
        },
      });
    }

    records.push({
      id: sessionId,
      object: "sessions",
      ...(membershipId ? { relations: { membership: membershipId } } : {}),
      values: {
        name: lead.treatmentInterest || deal.title,
        status: hasSlot ? "Booked" : "Planned",
        visit: 1,
        area: "Full face",
        provider: matchedProvider,
        ...(membershipId ? { membership: membershipId } : {}),
        date: visitDate,
      },
    });

    return {
      values: {
        ...preservedUtm,
        plan: lead.planLabel,
        savings: lead.estSavings,
      },
      ...(hasSlot
        ? {
            event: {
              id: `evt-funnel-${deal.id}`,
              title: `${deal.name} — ${deal.title} Consult`,
              start: startIso,
              end: endIso,
              dealId: deal.id,
              recordId: sessionId,
              objectId: "sessions",
              resource: matchedProvider,
              status: "confirmed" as const,
              notes: lead.consultSlot
                ? `Booked via funnel: ${lead.consultSlot}`
                : "Booked via consult funnel",
            },
          }
        : {}),
      records,
    };
  },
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
export const CRM_LOOK = {
  steps: CONFIG.steps,
  theme: CONFIG.theme,
  storageKey: "crm:Solene",
  basePath: CONFIG.basePath,
};
