"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  BellRing,
  Bot,
  CalendarCheck2,
  CheckCircle2,
  KanbanSquare,
  MessageSquare,
  Plus,
  Send,
  Sparkles,
  Timer,
  TrendingUp,
  Workflow,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { AutomationTrace } from "@/components/funnel/automation-trace";
import {
  CRM_STAGES,
  buildSmsPreview,
  buildWebhookPayload,
  scoreMedspaLead,
  type CrmLead,
  type CrmStageId,
} from "@/lib/solene-data";

type CrmSubTab = "opportunities" | "conversations" | "automations";

const QUICK_REPLIES = [
  "Yes, hold Thursday at 11 AM",
  "Tell me about VIP Glow Membership",
  "Is there downtime after BBL laser?",
] as const;

const WORKFLOW_NODES = [
  {
    id: "n1",
    number: "01",
    title: "IG/Web Funnel Trigger",
    metric: "100% captured",
    detail: "Reel Ads, IG DM replies & Glow Matcher quiz submissions.",
    accent: "coral",
  },
  {
    id: "n2",
    number: "02",
    title: "AI Skin Fit Scoring",
    metric: "0.4s scoring",
    detail: "Scores primary concern, event deadline & VIP LTV tier.",
    accent: "peach",
  },
  {
    id: "n3",
    number: "03",
    title: "GHL VIP Pipeline",
    metric: "Auto-staged",
    detail: "Upserts guest record & advances IG → Consult Scored.",
    accent: "coral",
  },
  {
    id: "n4",
    number: "04",
    title: "Concierge Slack Alert",
    metric: "VIP routed",
    detail: "Instant brief to MD / Lead NP for high-value requests.",
    accent: "peach",
  },
  {
    id: "n5",
    number: "05",
    title: "Instant SMS & Pre-Care Guide",
    metric: "31 sec avg.",
    detail: "Two-way SMS slot offer, deposit link & retinoid prep card.",
    accent: "coral",
  },
] as const;

function getAiReplyForChip(text: string, guestName: string): string {
  const first = guestName.split(" ")[0] || "there";
  const lower = text.toLowerCase();
  if (lower.includes("thursday") || lower.includes("11 am")) {
    return `Wonderful, ${first}! Thursday at 11:00 AM is held for your 1:1 VISIA 3D Skin Consult with Dr. Bennett. We just texted your calm pre-care card and directions to Camelback Rd.`;
  }
  if (lower.includes("vip")) {
    return `Our VIP Glow Membership banks a predictable monthly credit toward treatments—unlocking 16% preferred pricing on neuromodulators, BBL sessions & monthly HydraFacials, plus priority Thu/Sat blocks.`;
  }
  if (lower.includes("downtime") || lower.includes("bbl")) {
    return `Minimal downtime! Most guests feel gentle warmth for 2–3 hours after BBL laser, and sun pigment subtly rises for 3–5 days before revealing glass-clear skin. Pause retinoids 5 days prior.`;
  }
  return `Thanks ${first}! Solene Concierge noted your reply and notified our Scottsdale/Austin desk. Want me to reserve Thursday at 11 AM or Friday at 10:15 AM for your consult?`;
}

interface CrmDashboardProps {
  leads: CrmLead[];
  selectedLeadId: string;
  onSelectLead: (leadId: string) => void;
  onAdvanceStage: (leadId: string) => void;
  onSimulateLead: () => CrmLead;
  onAppendMessage: (
    leadId: string,
    sender: "guest" | "ai" | "studio",
    text: string
  ) => void;
}

export function CrmDashboard({
  leads,
  selectedLeadId,
  onSelectLead,
  onAdvanceStage,
  onSimulateLead,
  onAppendMessage,
}: CrmDashboardProps) {
  const rawReducedMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const [subTab, setSubTab] = useState<CrmSubTab>("opportunities");
  const [draft, setDraft] = useState("");
  const [isAiTyping, setIsAiTyping] = useState(false);
  const [simNotice, setSimNotice] = useState<string | null>(null);
  const timerRefs = useRef<number[]>([]);

  useEffect(() => {
    setMounted(true);
    return () => {
      timerRefs.current.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  const reducedMotion = mounted && Boolean(rawReducedMotion);

  const selectedLead = useMemo(
    () => leads.find((l) => l.id === selectedLeadId) ?? leads[0],
    [leads, selectedLeadId]
  );

  // Live KPI metrics
  const kpis = useMemo(() => {
    const pipelineUsd = leads.reduce((sum, l) => sum + l.lifetimeValue, 0);
    const vipFitCount = leads.filter((l) => l.score >= 86).length;
    const vipFitPct = leads.length > 0 ? Math.round((vipFitCount / leads.length) * 100) : 0;
    const bookedCount = leads.filter(
      (l) => l.stage === "consult-booked" || l.stage === "vip-member"
    ).length;
    return {
      pipelineUsd,
      vipFitPct,
      bookedCount,
      totalLeads: leads.length,
    };
  }, [leads]);

  const sampleTraceScore = useMemo(
    () =>
      scoreMedspaLead({
        goal: "collagen",
        experience: "experienced",
        planPreference: "vip-glow",
        timeline: "this-week",
      }),
    []
  );

  const tracePayload = useMemo(
    () =>
      buildWebhookPayload({
        firstName: (selectedLead?.name ?? "Aria Kensington").split(" ")[0],
        lastName: (selectedLead?.name ?? "Aria Kensington").split(" ").slice(1).join(" "),
        email: selectedLead?.email ?? "guest@example.com",
        phone: selectedLead?.phone ?? "(480) 555-0148",
        goal: "collagen",
        experience: "experienced",
        planPreference: "vip-glow",
        timeline: "this-week",
        slotLabel: selectedLead?.consultSlot,
        score: sampleTraceScore,
      }),
    [selectedLead, sampleTraceScore]
  );

  const traceSms = useMemo(
    () =>
      buildSmsPreview(
        (selectedLead?.name ?? "Aria").split(" ")[0],
        sampleTraceScore,
        selectedLead?.consultSlot
      ),
    [selectedLead, sampleTraceScore]
  );

  function handleSimulate() {
    const simulated = onSimulateLead();
    setSimNotice(`Incoming IG lead captured: ${simulated.name} — auto-promoting to Consult Scored...`);
    const t = window.setTimeout(() => {
      setSimNotice(`Auto-promoted ${simulated.name} → Consult Scored (AI Score ${simulated.score})`);
    }, 1200);
    const tClear = window.setTimeout(() => setSimNotice(null), 4500);
    timerRefs.current.push(t, tClear);
  }

  function sendGuestMessage(text: string) {
    if (!selectedLead || !text.trim()) return;
    const clean = text.trim();
    onAppendMessage(selectedLead.id, "guest", clean);
    setDraft("");
    setIsAiTyping(true);

    const t = window.setTimeout(() => {
      const reply = getAiReplyForChip(clean, selectedLead.name);
      onAppendMessage(selectedLead.id, "ai", reply);
      setIsAiTyping(false);
    }, 750);
    timerRefs.current.push(t);
  }

  function getNextStageLabel(stage: CrmStageId): string | null {
    const idx = CRM_STAGES.findIndex((s) => s.id === stage);
    if (idx < 0 || idx >= CRM_STAGES.length - 1) return null;
    return CRM_STAGES[idx + 1].label;
  }

  return (
    <div className="space-y-6">
      {/* Top Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-white/12 bg-evergreen-card px-5 py-4 sm:px-6">
        <div className="flex flex-wrap items-center gap-2">
          {(
            [
              { id: "opportunities", label: "Opportunities", icon: KanbanSquare },
              { id: "conversations", label: "Conversations", icon: MessageSquare },
              { id: "automations", label: "Automations", icon: Workflow },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = subTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSubTab(tab.id)}
                className={`relative inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                  active
                    ? "text-pure"
                    : "text-white/70 hover:bg-white/5 hover:text-pure"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="crm-subtab-pill"
                    transition={
                      reducedMotion
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 420, damping: 32 }
                    }
                    className="absolute inset-0 rounded-full bg-coral shadow-md shadow-coral/25"
                  />
                )}
                <Icon className="relative z-10 h-3.5 w-3.5" aria-hidden="true" />
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={handleSimulate}
          className="inline-flex items-center gap-2 rounded-full border border-peach/40 bg-peach px-4 py-2 text-xs font-semibold text-evergreen transition-colors hover:bg-pure"
        >
          <Plus className="h-3.5 w-3.5 text-coral" aria-hidden="true" />
          Simulate IG Ad Lead
        </button>
      </div>

      {simNotice && (
        <div className="flex items-center gap-2.5 rounded-2xl border border-coral/40 bg-coral/15 px-4 py-3 text-xs font-medium text-peach">
          <BellRing className="h-4 w-4 shrink-0 text-coral" aria-hidden="true" />
          {simNotice}
        </div>
      )}

      {/* 4-Card Live KPI Strip */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-white/10 bg-evergreen-card p-5">
          <div className="flex items-center justify-between text-peach">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-inverse">
              Active Treatment Pipeline
            </span>
            <TrendingUp className="h-4 w-4 text-coral" aria-hidden="true" />
          </div>
          <p className="mt-2 font-serif text-3xl text-pure tabular-nums">
            ${kpis.pipelineUsd.toLocaleString()}
          </p>
          <p className="mt-1 text-[11px] text-muted-inverse">
            {kpis.totalLeads} active aesthetics opportunities
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-evergreen-card p-5">
          <div className="flex items-center justify-between text-peach">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-inverse">
              Avg. Speed-to-Lead
            </span>
            <Timer className="h-4 w-4 text-coral" aria-hidden="true" />
          </div>
          <p className="mt-2 font-serif text-3xl text-pure tabular-nums">
            31 sec
          </p>
          <p className="mt-1 text-[11px] text-muted-inverse">
            IG DM &amp; web quiz auto-SMS reply
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-evergreen-card p-5">
          <div className="flex items-center justify-between text-peach">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-inverse">
              VIP Consult Fit
            </span>
            <Sparkles className="h-4 w-4 text-coral" aria-hidden="true" />
          </div>
          <p className="mt-2 font-serif text-3xl text-pure tabular-nums">
            {kpis.vipFitPct}%
          </p>
          <p className="mt-1 text-[11px] text-muted-inverse">
            Scored ≥ 86 fit for VIP Glow plan
          </p>
        </div>

        <div className="rounded-2xl border border-coral/35 bg-peach p-5 text-evergreen">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-evergreen/70">
              Consults Booked
            </span>
            <CalendarCheck2 className="h-4 w-4 text-coral" aria-hidden="true" />
          </div>
          <p className="mt-2 font-serif text-3xl text-evergreen tabular-nums">
            {kpis.bookedCount}
          </p>
          <p className="mt-1 text-[11px] text-evergreen/70">
            Held slots + active VIP members
          </p>
        </div>
      </div>

      {/* Sub-Tab 1: Opportunities 4-Col Kanban + Guest Inspector */}
      {subTab === "opportunities" && (
        <div className="grid gap-5 xl:grid-cols-12">
          <div className="grid gap-3 md:grid-cols-2 xl:col-span-9 xl:grid-cols-4">
            {CRM_STAGES.map((stage) => {
              const stageLeads = leads.filter((l) => l.stage === stage.id);
              const stageTotal = stageLeads.reduce((s, l) => s + l.lifetimeValue, 0);
              return (
                <div
                  key={stage.id}
                  className="flex min-h-[340px] flex-col rounded-2xl border border-white/10 bg-[#081d18] p-3"
                >
                  <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                    <div>
                      <p className="text-xs font-semibold text-pure">{stage.label}</p>
                      <p className="font-mono text-[10px] text-muted-inverse tabular-nums">
                        ${stageTotal.toLocaleString()}
                      </p>
                    </div>
                    <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-white/10 px-1.5 font-mono text-[10px] font-semibold text-peach">
                      {stageLeads.length}
                    </span>
                  </div>

                  <div className="mt-3 space-y-2.5">
                    {stageLeads.map((lead) => {
                      const isSelected = lead.id === selectedLead?.id;
                      return (
                        <button
                          key={lead.id}
                          type="button"
                          onClick={() => onSelectLead(lead.id)}
                          className={`w-full rounded-2xl border p-3 text-left transition-all ${
                            isSelected
                              ? "border-coral bg-evergreen-elevated shadow-lg shadow-coral/15"
                              : "border-white/10 bg-evergreen-card hover:border-white/25"
                          }`}
                        >
                          <div className="flex flex-wrap items-center justify-between gap-1.5">
                            <span className="text-xs font-semibold text-pure">
                              {lead.name}
                            </span>
                            <span className="rounded-full bg-coral/20 px-2 py-0.5 font-mono text-[9px] font-semibold text-peach">
                              {lead.score} fit
                            </span>
                          </div>

                          {lead.isLiveSubmission && (
                            <span className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-coral px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-[0.08em] text-pure">
                              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-peach" />
                              LIVE SUBMISSION
                            </span>
                          )}

                          <p className="mt-1.5 text-[11px] leading-snug text-muted-inverse">
                            {lead.treatmentInterest}
                          </p>

                          <div className="mt-2.5 flex items-center justify-between border-t border-white/10 pt-2">
                            <span className="font-mono text-[11px] font-semibold text-peach tabular-nums">
                              ${lead.lifetimeValue.toLocaleString()}
                            </span>
                            <span className="font-mono text-[9px] text-white/50">
                              {lead.source}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                    {stageLeads.length === 0 && (
                      <div className="rounded-xl border border-dashed border-white/10 px-3 py-8 text-center text-[11px] text-white/40">
                        No guests in stage
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Guest Inspector */}
          {selectedLead && (
            <aside className="flex flex-col rounded-3xl border border-peach/20 bg-evergreen-card p-5 xl:col-span-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-peach">
                    Guest Inspector
                  </p>
                  <h3 className="mt-1 font-serif text-2xl text-pure">
                    {selectedLead.name}
                  </h3>
                </div>
                <span className="rounded-full bg-peach px-2.5 py-1 font-mono text-[10px] font-bold text-evergreen">
                  {selectedLead.score}
                </span>
              </div>

              {selectedLead.isLiveSubmission && (
                <div className="mt-3 inline-flex w-fit items-center gap-1.5 rounded-full bg-coral/20 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-peach">
                  <CheckCircle2 className="h-3.5 w-3.5 text-coral" aria-hidden="true" />
                  LIVE SUBMISSION
                </div>
              )}

              <dl className="mt-5 space-y-3 border-y border-white/10 py-4 text-xs">
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-inverse">
                    Interest
                  </dt>
                  <dd className="mt-0.5 font-semibold text-pure">
                    {selectedLead.treatmentInterest}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-inverse">
                    Plan &amp; LTV
                  </dt>
                  <dd className="mt-0.5 font-semibold text-peach tabular-nums">
                    ${selectedLead.lifetimeValue.toLocaleString()} · {selectedLead.planLabel}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-inverse">
                    Contact
                  </dt>
                  <dd className="mt-0.5 text-white/85">{selectedLead.phone}</dd>
                  <dd className="break-all text-muted-inverse">{selectedLead.email}</dd>
                </div>
                {selectedLead.consultSlot && (
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-inverse">
                      Held Consult
                    </dt>
                    <dd className="mt-0.5 text-peach">{selectedLead.consultSlot}</dd>
                  </div>
                )}
              </dl>

              <div className="mt-5 space-y-2.5">
                {getNextStageLabel(selectedLead.stage) ? (
                  <button
                    type="button"
                    onClick={() => onAdvanceStage(selectedLead.id)}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-coral px-4 py-2.5 text-xs font-semibold text-pure transition-colors hover:bg-coral-hover"
                  >
                    Advance Stage →
                  </button>
                ) : (
                  <div className="rounded-full border border-peach/30 bg-peach/12 px-4 py-2.5 text-center text-xs font-semibold text-peach">
                    Active VIP Member
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => setSubTab("conversations")}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-semibold text-pure transition-colors hover:border-peach/50 hover:bg-evergreen-elevated"
                >
                  <MessageSquare className="h-3.5 w-3.5 text-peach" aria-hidden="true" />
                  Open SMS Thread
                </button>
              </div>
            </aside>
          )}
        </div>
      )}

      {/* Sub-Tab 2: Conversations (2-Way Guest SMS Inbox) */}
      {subTab === "conversations" && selectedLead && (
        <div className="grid gap-5 lg:grid-cols-12">
          {/* Thread List */}
          <div className="rounded-3xl border border-white/10 bg-[#081d18] p-3 lg:col-span-4">
            <p className="px-2 pb-2 font-mono text-[10px] uppercase tracking-[0.14em] text-peach">
              Active SMS Threads ({leads.length})
            </p>
            <div className="max-h-[460px] space-y-1.5 overflow-y-auto pr-1">
              {leads.map((lead) => {
                const active = lead.id === selectedLead.id;
                const lastMsg = lead.messages[lead.messages.length - 1];
                return (
                  <button
                    key={lead.id}
                    type="button"
                    onClick={() => onSelectLead(lead.id)}
                    className={`w-full rounded-2xl border p-3 text-left transition-colors ${
                      active
                        ? "border-coral bg-evergreen-elevated"
                        : "border-transparent bg-white/[0.02] hover:border-white/15"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-pure">{lead.name}</span>
                      <span className="font-mono text-[9px] text-muted-inverse">
                        {lastMsg?.time ?? lead.createdAt}
                      </span>
                    </div>
                    <p className="mt-1 truncate text-[11px] text-muted-inverse">
                      {lastMsg?.text ?? lead.treatmentInterest}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Conversation */}
          <div className="flex min-h-[500px] flex-col rounded-3xl border border-white/12 bg-evergreen-card p-5 lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-serif text-2xl text-pure">{selectedLead.name}</h3>
                  {selectedLead.isLiveSubmission && (
                    <span className="rounded-full bg-coral px-2 py-0.5 font-mono text-[9px] font-bold uppercase text-pure">
                      LIVE
                    </span>
                  )}
                </div>
                <p className="text-xs text-muted-inverse">
                  {selectedLead.treatmentInterest} · {selectedLead.phone}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-coral/35 bg-coral/15 px-3 py-1 font-mono text-[10px] font-semibold text-peach">
                <Bot className="h-3.5 w-3.5 text-coral" aria-hidden="true" />
                AI Pre-Care &amp; Booking Active
              </span>
            </div>

            {/* Messages */}
            <div className="mt-4 flex-1 space-y-3 overflow-y-auto pr-1">
              {selectedLead.messages.map((msg) => {
                const isGuest = msg.sender === "guest";
                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${isGuest ? "items-end" : "items-start"}`}
                  >
                    <div
                      className={`max-w-[82%] rounded-2xl px-4 py-3 text-[13px] leading-relaxed ${
                        isGuest
                          ? "rounded-tr-sm bg-coral text-pure"
                          : "rounded-tl-sm bg-peach text-evergreen"
                      }`}
                    >
                      {msg.text}
                    </div>
                    <span className="mt-1 font-mono text-[10px] text-white/45">
                      {msg.sender === "guest"
                        ? "Guest"
                        : msg.sender === "ai"
                          ? "Solene AI Concierge"
                          : "Studio Team"}{" "}
                      · {msg.time}
                    </span>
                  </div>
                );
              })}

              {isAiTyping && (
                <div className="flex items-start">
                  <div className="rounded-2xl rounded-tl-sm bg-peach/90 px-4 py-2.5 text-xs font-medium text-evergreen">
                    Solene AI is drafting response...
                  </div>
                </div>
              )}
            </div>

            {/* 3 Interactive Quick-Reply Chips */}
            <div className="mt-4 border-t border-white/10 pt-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-inverse">
                Simulate Guest Quick-Reply (triggers 750ms AI auto-response)
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {QUICK_REPLIES.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    disabled={isAiTyping}
                    onClick={() => sendGuestMessage(chip)}
                    className="rounded-full border border-peach/35 bg-peach/12 px-3.5 py-2 text-xs font-medium text-peach transition-colors hover:bg-coral hover:text-pure disabled:opacity-50"
                  >
                    {chip}
                  </button>
                ))}
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  sendGuestMessage(draft);
                }}
                className="mt-3 flex gap-2"
              >
                <input
                  type="text"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder="Type a simulated guest SMS reply..."
                  className="min-w-0 flex-1 rounded-full border border-white/15 bg-evergreen px-4 py-2.5 text-sm text-pure placeholder:text-white/35 outline-none focus:border-coral"
                />
                <button
                  type="submit"
                  disabled={isAiTyping || !draft.trim()}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-coral px-5 py-2.5 text-xs font-semibold text-pure transition-colors hover:bg-coral-hover disabled:opacity-50"
                >
                  <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  Send
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Sub-Tab 3: Automations (5-Node Workflow Graph + Trace) */}
      {subTab === "automations" && (
        <div className="space-y-6">
          <div className="rounded-3xl border border-white/12 bg-evergreen-card p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-peach">
                  MedSpa Automation Architecture
                </p>
                <h3 className="mt-1 font-serif text-3xl text-pure">
                  5-Node Speed-to-Lead Workflow
                </h3>
              </div>
              <span className="rounded-full bg-coral/20 px-3 py-1 font-mono text-[10px] font-semibold text-peach">
                Active · Demo Simulation
              </span>
            </div>

            <div className="mt-6 grid gap-3 lg:grid-cols-5">
              {WORKFLOW_NODES.map((node, index) => (
                <div
                  key={node.id}
                  data-workflow-node={node.id}
                  className="relative flex flex-col rounded-2xl border border-white/12 bg-[#081d18] p-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-coral/20 px-2 py-0.5 font-mono text-[10px] font-semibold text-peach">
                      {node.number}
                    </span>
                    <span className="font-mono text-[10px] text-coral">
                      {node.metric}
                    </span>
                  </div>
                  <h4 className="mt-3 text-sm font-semibold leading-snug text-pure">
                    {node.title}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-inverse">
                    {node.detail}
                  </p>
                  {index < WORKFLOW_NODES.length - 1 && (
                    <ArrowRight
                      aria-hidden="true"
                      className="mt-3 hidden h-4 w-4 text-coral/70 lg:absolute lg:-right-3.5 lg:top-1/2 lg:mt-0 lg:block lg:-translate-y-1/2"
                    />
                  )}
                </div>
              ))}
            </div>
          </div>

          <AutomationTrace
            payload={tracePayload}
            smsText={traceSms}
            guestName={selectedLead?.name ?? "Guest"}
            autoPlay
            compact
          />
        </div>
      )}
    </div>
  );
}
