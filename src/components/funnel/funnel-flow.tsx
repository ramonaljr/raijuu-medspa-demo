"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  CalendarCheck2,
  CheckCircle2,
  Clock3,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  UserRound,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { AutomationTrace } from "@/components/funnel/automation-trace";
import {
  CONSULT_SLOTS,
  FUNNEL_EXPERIENCE_OPTIONS,
  FUNNEL_GOAL_OPTIONS,
  FUNNEL_PLAN_OPTIONS,
  FUNNEL_TIMELINE_OPTIONS,
  buildSmsPreview,
  buildWebhookPayload,
  scoreMedspaLead,
  type CrmLead,
} from "@/lib/solene-data";

interface FunnelFlowProps {
  initialGoal?: string;
  initialVip?: boolean;
  onLeadSubmitted: (lead: CrmLead) => void;
  onSlotBooked: (leadId: string, slotLabel: string, smsText: string) => void;
  onOpenCrm: (leadId?: string) => void;
}

const STEP_META = [
  { id: 0, label: "Skin Goal" },
  { id: 1, label: "Experience" },
  { id: 2, label: "Plan & Budget" },
  { id: 3, label: "Contact" },
] as const;

export function FunnelFlow({
  initialGoal,
  initialVip = false,
  onLeadSubmitted,
  onSlotBooked,
  onOpenCrm,
}: FunnelFlowProps) {
  const rawReducedMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);

  const normalizedGoal = useMemo(() => {
    if (!initialGoal) return FUNNEL_GOAL_OPTIONS[0].value;
    const match = FUNNEL_GOAL_OPTIONS.find((opt) => opt.value === initialGoal);
    return match ? match.value : FUNNEL_GOAL_OPTIONS[0].value;
  }, [initialGoal]);

  const [step, setStep] = useState(0);
  const [goal, setGoal] = useState(normalizedGoal);
  const [experience, setExperience] = useState<string>(FUNNEL_EXPERIENCE_OPTIONS[0].value);
  const [timeline, setTimeline] = useState<string>(FUNNEL_TIMELINE_OPTIONS[0].value);
  const [planPreference, setPlanPreference] = useState<string>(
    initialVip ? "vip-glow" : FUNNEL_PLAN_OPTIONS[0].value
  );

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");

  const [submittedLeadId, setSubmittedLeadId] = useState<string | null>(null);
  const [selectedSlotId, setSelectedSlotId] = useState<string | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (initialGoal && FUNNEL_GOAL_OPTIONS.some((o) => o.value === initialGoal)) {
      setGoal(initialGoal);
    }
  }, [initialGoal]);

  useEffect(() => {
    if (initialVip) {
      setPlanPreference("vip-glow");
    }
  }, [initialVip]);

  const reducedMotion = mounted && Boolean(rawReducedMotion);

  const scoreResult = useMemo(
    () =>
      scoreMedspaLead({
        goal,
        experience,
        planPreference,
        timeline,
      }),
    [goal, experience, planPreference, timeline]
  );

  const selectedSlot = useMemo(
    () => CONSULT_SLOTS.find((slot) => slot.id === selectedSlotId),
    [selectedSlotId]
  );

  const slotLabel = selectedSlot
    ? `${selectedSlot.date} · ${selectedSlot.time} (${selectedSlot.provider})`
    : undefined;

  const smsText = useMemo(
    () => buildSmsPreview(firstName || "Elena", scoreResult, slotLabel),
    [firstName, scoreResult, slotLabel]
  );

  const webhookPayload = useMemo(
    () =>
      buildWebhookPayload({
        firstName: firstName || "Elena",
        lastName: lastName || "Vance",
        email: email || "elena.vance@example.com",
        phone: phone || "(480) 555-0194",
        goal,
        experience,
        planPreference,
        timeline,
        slotLabel,
        score: scoreResult,
      }),
    [
      firstName,
      lastName,
      email,
      phone,
      goal,
      experience,
      planPreference,
      timeline,
      slotLabel,
      scoreResult,
    ]
  );

  function handlePrefillSample() {
    setFirstName("Elena");
    setLastName("Vance");
    setEmail("elena.vance@example.com");
    setPhone("(480) 555-0194");
    setError("");
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!firstName.trim() || !email.trim().includes("@") || !phone.trim()) {
      setError("Please add your first name, a valid email, and mobile number (or click Prefill sample guest).");
      return;
    }

    setError("");
    const leadId = `live-${Date.now()}`;
    const fullName = `${firstName.trim()} ${lastName.trim()}`.trim();
    const initialSms = buildSmsPreview(firstName.trim(), scoreResult);

    const newLead: CrmLead = {
      id: leadId,
      name: fullName,
      phone: phone.trim(),
      email: email.trim(),
      treatmentInterest: scoreResult.goalLabel,
      planLabel: scoreResult.planLabel,
      lifetimeValue: scoreResult.estimatedLtvUsd,
      estSavings: scoreResult.estimatedVipSavings,
      score: scoreResult.score,
      stage: "consult-scored",
      source: "Live Consult Funnel",
      createdAt: "Just now",
      isLiveSubmission: true,
      messages: [
        {
          id: `${leadId}-m1`,
          sender: "ai",
          text: initialSms,
          time: "Just now",
        },
      ],
    };

    onLeadSubmitted(newLead);
    setSubmittedLeadId(leadId);
  }

  function handleBookSlot(slotId: string) {
    setSelectedSlotId(slotId);
    const chosen = CONSULT_SLOTS.find((s) => s.id === slotId);
    if (!chosen || !submittedLeadId) return;
    const label = `${chosen.date} · ${chosen.time} (${chosen.provider})`;
    const bookedSms = buildSmsPreview(firstName.trim() || "there", scoreResult, label);
    onSlotBooked(submittedLeadId, label, bookedSms);
  }

  function handleReset() {
    setSubmittedLeadId(null);
    setSelectedSlotId(null);
    setStep(0);
    setError("");
  }

  /* ------------------------------------------------------------------------ */
  /*                              RESULT VIEW                                 */
  /* ------------------------------------------------------------------------ */

  if (submittedLeadId) {
    return (
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="space-y-6"
      >
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Personalized Treatment Plan & VIP Estimate */}
          <div className="rounded-3xl border border-peach/25 bg-peach p-6 text-evergreen shadow-2xl shadow-black/20 sm:p-8 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-evergreen px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-peach">
                <CheckCircle2 className="h-3.5 w-3.5 text-coral" aria-hidden="true" />
                Live Synced to GHL CRM
              </span>
              <span className="rounded-full border border-evergreen/15 bg-pure/80 px-3 py-1 font-mono text-[11px] font-semibold text-evergreen">
                Fit Score {scoreResult.score} / 99 · {scoreResult.tier}
              </span>
            </div>

            <h2 className="mt-5 font-serif text-4xl leading-[1.08] text-evergreen sm:text-5xl">
              Your {scoreResult.goalLabel} plan is ready, {firstName.trim()}.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-evergreen/75">
              {scoreResult.summaryNote}
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-2xl border border-evergreen/10 bg-pure p-3.5">
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-ink">
                  Annual Plan Est.
                </p>
                <p className="mt-1 font-serif text-2xl text-evergreen tabular-nums">
                  ${scoreResult.estimatedLtvUsd.toLocaleString()}
                </p>
              </div>
              <div className="rounded-2xl border border-coral/25 bg-pure p-3.5">
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-coral">
                  VIP Savings
                </p>
                <p className="mt-1 font-serif text-2xl text-coral tabular-nums">
                  ${scoreResult.estimatedVipSavings.toLocaleString()}
                </p>
              </div>
              <div className="rounded-2xl border border-evergreen/10 bg-pure p-3.5">
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-ink">
                  Monthly Option
                </p>
                <p className="mt-1 font-serif text-2xl text-evergreen tabular-nums">
                  ${scoreResult.vipMonthlyUsd}/mo
                </p>
              </div>
              <div className="rounded-2xl border border-evergreen/10 bg-pure p-3.5">
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-ink">
                  First Visit Est.
                </p>
                <p className="mt-1 font-serif text-2xl text-evergreen tabular-nums">
                  ${scoreResult.estimatedFirstVisitUsd}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-evergreen/12 pt-5">
              <button
                type="button"
                onClick={() => onOpenCrm(submittedLeadId)}
                className="inline-flex items-center gap-2 rounded-full bg-evergreen px-6 py-3 text-sm font-semibold text-pure transition-colors hover:bg-coral"
              >
                Inspect in GHL CRM →
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 rounded-full border border-evergreen/20 bg-pure/70 px-4 py-3 text-xs font-semibold text-evergreen transition-colors hover:bg-pure"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Start another inquiry
              </button>
            </div>
          </div>

          {/* 1:1 Consult Slot Picker */}
          <div className="flex flex-col rounded-3xl border border-white/12 bg-evergreen-card p-6 sm:p-7 lg:col-span-5">
            <div className="flex items-center gap-2 text-peach">
              <CalendarCheck2 className="h-4 w-4 text-coral" aria-hidden="true" />
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em]">
                Hold a 1:1 Consult Slot
              </span>
            </div>
            <h3 className="mt-2 font-serif text-2xl text-pure">
              {scoreResult.recommendedConsultDuration}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-muted-inverse">
              Picking a time instantly promotes your card from{" "}
              <span className="text-peach">Consult Scored</span> to{" "}
              <span className="text-peach">Consult Booked</span> inside the GHL CRM tab.
            </p>

            <div className="mt-5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
              {CONSULT_SLOTS.map((slot) => {
                const isSelected = selectedSlotId === slot.id;
                return (
                  <button
                    key={slot.id}
                    type="button"
                    onClick={() => handleBookSlot(slot.id)}
                    className={`flex items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left transition-all ${
                      isSelected
                        ? "border-coral bg-coral text-pure shadow-lg shadow-coral/25"
                        : "border-white/12 bg-white/[0.04] text-pure hover:border-peach/45 hover:bg-evergreen-elevated"
                    }`}
                  >
                    <div>
                      <p className="text-sm font-semibold">
                        {slot.date} · {slot.time}
                      </p>
                      <p
                        className={`mt-0.5 text-xs ${
                          isSelected ? "text-white/90" : "text-muted-inverse"
                        }`}
                      >
                        {slot.provider}
                      </p>
                    </div>
                    <span
                      className={`inline-flex shrink-0 items-center rounded-full px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] ${
                        isSelected
                          ? "bg-pure text-evergreen"
                          : "bg-white/10 text-peach"
                      }`}
                    >
                      {isSelected ? "Held" : "Hold"}
                    </span>
                  </button>
                );
              })}
            </div>

            {selectedSlot && (
              <div className="mt-4 rounded-2xl border border-coral/35 bg-coral/12 px-4 py-3 text-xs text-peach">
                Slot held for{" "}
                <strong className="text-pure">
                  {selectedSlot.date} at {selectedSlot.time}
                </strong>
                . Stage updated live in CRM!
              </div>
            )}
          </div>
        </div>

        {/* 4s Replayable Automation Trace */}
        <AutomationTrace
          payload={webhookPayload}
          smsText={smsText}
          guestName={`${firstName} ${lastName}`.trim() || "Guest"}
          autoPlay
        />
      </motion.div>
    );
  }

  /* ------------------------------------------------------------------------ */
  /*                           4-STEP QUALIFIER VIEW                          */
  /* ------------------------------------------------------------------------ */

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Main Interactive Qualifier Card */}
      <div className="rounded-3xl border border-white/12 bg-evergreen-card/95 p-6 shadow-2xl shadow-black/25 sm:p-8 lg:col-span-8">
        {/* Stepper Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
          <div className="flex items-center gap-2">
            {STEP_META.map((item, idx) => {
              const active = idx === step;
              const complete = idx < step;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    if (idx <= step) setStep(idx);
                  }}
                  className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? "border-coral bg-coral text-pure"
                      : complete
                        ? "border-peach/40 bg-peach/12 text-peach hover:bg-peach/20"
                        : "border-white/10 bg-white/[0.03] text-white/45"
                  }`}
                >
                  <span className="font-mono text-[10px]">0{idx + 1}</span>
                  <span className="hidden sm:inline">{item.label}</span>
                </button>
              );
            })}
          </div>
          <span className="font-mono text-[11px] text-muted-inverse">
            Step {step + 1} of 4
          </span>
        </div>

        <AnimatePresence mode="wait">
          {step === 0 && (
            <motion.div
              key="step-0"
              initial={reducedMotion ? false : { opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, x: -14 }}
              transition={{ duration: 0.25 }}
              className="mt-6"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-peach">
                01 · Primary Skin Goal
              </p>
              <h2 className="mt-2 font-serif text-3xl text-pure sm:text-4xl">
                What would feel most restorative for your skin?
              </h2>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {FUNNEL_GOAL_OPTIONS.map((opt) => {
                  const selected = goal === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setGoal(opt.value)}
                      className={`group rounded-2xl border p-4 text-left transition-all ${
                        selected
                          ? "border-coral bg-coral/15 shadow-lg shadow-coral/10"
                          : "border-white/10 bg-white/[0.03] hover:border-white/25 hover:bg-white/[0.06]"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-sm font-semibold text-pure">{opt.label}</p>
                        <span
                          className={`mt-0.5 h-4 w-4 shrink-0 rounded-full border-2 transition-colors ${
                            selected
                              ? "border-coral bg-coral"
                              : "border-white/25 group-hover:border-peach/60"
                          }`}
                        />
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-muted-inverse">
                        {opt.sublabel}
                      </p>
                      <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.12em] text-peach/90">
                        Est. plan value ${opt.baseValue.toLocaleString()}
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="mt-7 flex justify-end">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="inline-flex items-center gap-2 rounded-full bg-coral px-6 py-3 text-sm font-semibold text-pure transition-colors hover:bg-coral-hover"
                >
                  Continue
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </motion.div>
          )}

          {step === 1 && (
            <motion.div
              key="step-1"
              initial={reducedMotion ? false : { opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, x: -14 }}
              transition={{ duration: 0.25 }}
              className="mt-6"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-peach">
                02 · Treatment Experience &amp; Pacing
              </p>
              <h2 className="mt-2 font-serif text-3xl text-pure sm:text-4xl">
                How familiar are you with medical aesthetics?
              </h2>
              <div className="mt-6 grid gap-3">
                {FUNNEL_EXPERIENCE_OPTIONS.map((opt) => {
                  const selected = experience === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setExperience(opt.value)}
                      className={`flex items-center justify-between gap-4 rounded-2xl border p-4 text-left transition-all ${
                        selected
                          ? "border-coral bg-coral/15"
                          : "border-white/10 bg-white/[0.03] hover:border-white/25"
                      }`}
                    >
                      <div>
                        <p className="text-sm font-semibold text-pure">{opt.label}</p>
                        <p className="mt-1 text-xs text-muted-inverse">{opt.sublabel}</p>
                      </div>
                      <span
                        className={`h-4 w-4 shrink-0 rounded-full border-2 ${
                          selected ? "border-coral bg-coral" : "border-white/25"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              <div className="mt-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-inverse">
                  Ideal Visit Timeline
                </p>
                <div className="mt-2.5 grid gap-2.5 sm:grid-cols-3">
                  {FUNNEL_TIMELINE_OPTIONS.map((opt) => {
                    const selected = timeline === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => setTimeline(opt.value)}
                        className={`rounded-2xl border px-3.5 py-3 text-left transition-colors ${
                          selected
                            ? "border-peach bg-peach text-evergreen"
                            : "border-white/10 bg-white/[0.03] text-pure hover:border-white/25"
                        }`}
                      >
                        <p className="text-xs font-semibold">{opt.label}</p>
                        <p
                          className={`mt-1 text-[11px] ${
                            selected ? "text-evergreen/75" : "text-muted-inverse"
                          }`}
                        >
                          {opt.sublabel}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-7 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setStep(0)}
                  className="rounded-full border border-white/15 px-5 py-2.5 text-xs font-semibold text-white/80 hover:border-white/35 hover:text-pure"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="inline-flex items-center gap-2 rounded-full bg-coral px-6 py-3 text-sm font-semibold text-pure transition-colors hover:bg-coral-hover"
                >
                  Continue
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step-2"
              initial={reducedMotion ? false : { opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, x: -14 }}
              transition={{ duration: 0.25 }}
              className="mt-6"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-peach">
                03 · Membership / Budget Preference
              </p>
              <h2 className="mt-2 font-serif text-3xl text-pure sm:text-4xl">
                How would you like to structure your visits?
              </h2>
              <div className="mt-6 grid gap-3">
                {FUNNEL_PLAN_OPTIONS.map((opt) => {
                  const selected = planPreference === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setPlanPreference(opt.value)}
                      className={`flex flex-wrap items-center justify-between gap-4 rounded-2xl border p-4 text-left transition-all ${
                        selected
                          ? "border-coral bg-coral/15"
                          : "border-white/10 bg-white/[0.03] hover:border-white/25"
                      }`}
                    >
                      <div>
                        <p className="text-sm font-semibold text-pure">{opt.label}</p>
                        <p className="mt-1 text-xs text-muted-inverse">{opt.sublabel}</p>
                      </div>
                      <div className="text-right">
                        {opt.monthlyEst > 0 ? (
                          <p className="font-serif text-xl text-peach tabular-nums">
                            ${opt.monthlyEst}/mo
                          </p>
                        ) : (
                          <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-white/70">
                            Pay per visit
                          </p>
                        )}
                        {opt.vipDiscountPct > 0 && (
                          <p className="font-mono text-[10px] text-coral">
                            Save ~{opt.vipDiscountPct}%
                          </p>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-7 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="rounded-full border border-white/15 px-5 py-2.5 text-xs font-semibold text-white/80 hover:border-white/35 hover:text-pure"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="inline-flex items-center gap-2 rounded-full bg-coral px-6 py-3 text-sm font-semibold text-pure transition-colors hover:bg-coral-hover"
                >
                  Final Step
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.form
              key="step-3"
              onSubmit={handleSubmit}
              initial={reducedMotion ? false : { opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, x: -14 }}
              transition={{ duration: 0.25 }}
              className="mt-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-peach">
                    04 · Guest Details
                  </p>
                  <h2 className="mt-2 font-serif text-3xl text-pure sm:text-4xl">
                    Where should we send your plan preview?
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={handlePrefillSample}
                  className="inline-flex items-center gap-1.5 rounded-full border border-peach/40 bg-peach/12 px-4 py-2 text-xs font-semibold text-peach transition-colors hover:bg-peach hover:text-evergreen"
                >
                  <UserRound className="h-3.5 w-3.5" aria-hidden="true" />
                  Prefill sample guest
                </button>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="solene-fn"
                    className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-inverse"
                  >
                    First Name
                  </label>
                  <input
                    id="solene-fn"
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="Elena"
                    className="mt-1.5 w-full rounded-2xl border border-white/15 bg-evergreen px-4 py-3 text-sm text-pure placeholder:text-white/30 outline-none transition-colors focus:border-coral"
                  />
                </div>
                <div>
                  <label
                    htmlFor="solene-ln"
                    className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-inverse"
                  >
                    Last Name
                  </label>
                  <input
                    id="solene-ln"
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="Vance"
                    className="mt-1.5 w-full rounded-2xl border border-white/15 bg-evergreen px-4 py-3 text-sm text-pure placeholder:text-white/30 outline-none transition-colors focus:border-coral"
                  />
                </div>
                <div>
                  <label
                    htmlFor="solene-email"
                    className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-inverse"
                  >
                    Email Address
                  </label>
                  <input
                    id="solene-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="elena.vance@example.com"
                    className="mt-1.5 w-full rounded-2xl border border-white/15 bg-evergreen px-4 py-3 text-sm text-pure placeholder:text-white/30 outline-none transition-colors focus:border-coral"
                  />
                </div>
                <div>
                  <label
                    htmlFor="solene-phone"
                    className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-inverse"
                  >
                    Mobile (SMS Preview)
                  </label>
                  <input
                    id="solene-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="(480) 555-0194"
                    className="mt-1.5 w-full rounded-2xl border border-white/15 bg-evergreen px-4 py-3 text-sm text-pure placeholder:text-white/30 outline-none transition-colors focus:border-coral"
                  />
                </div>
              </div>

              {error && (
                <p className="mt-4 rounded-xl border border-coral/45 bg-coral/15 px-3.5 py-2.5 text-xs text-peach">
                  {error}
                </p>
              )}

              <p className="mt-4 flex items-center gap-2 text-[11px] text-muted-inverse">
                <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-coral" aria-hidden="true" />
                Demo mode only — submitting adds a live record to the GHL CRM tab in this browser.
              </p>

              <div className="mt-7 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="rounded-full border border-white/15 px-5 py-2.5 text-xs font-semibold text-white/80 hover:border-white/35 hover:text-pure"
                >
                  Back
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-coral px-6 py-3 text-sm font-semibold text-pure shadow-lg shadow-coral/25 transition-colors hover:bg-coral-hover"
                >
                  Reveal My Skin Plan
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </motion.form>
          )}
        </AnimatePresence>
      </div>

      {/* Right Column: Live Plan & Fit Score Preview */}
      <aside className="flex flex-col gap-4 lg:col-span-4">
        <div className="rounded-3xl border border-peach/20 bg-peach p-6 text-evergreen shadow-xl shadow-black/15">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-evergreen/70">
              Live AI Fit Preview
            </span>
            <span className="rounded-full bg-evergreen px-2.5 py-1 font-mono text-[10px] font-semibold text-peach">
              {scoreResult.tier}
            </span>
          </div>

          <div className="mt-4 flex items-baseline gap-2">
            <span className="font-serif text-5xl text-evergreen tabular-nums">
              {scoreResult.score}
            </span>
            <span className="font-mono text-xs text-evergreen/60">/ 99 score</span>
          </div>

          <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-evergreen/12">
            <div
              className="h-full rounded-full bg-coral transition-all duration-300"
              style={{ width: `${scoreResult.score}%` }}
            />
          </div>

          <div className="mt-5 space-y-2.5 border-t border-evergreen/12 pt-4 text-xs">
            <div className="flex items-center justify-between gap-2">
              <span className="text-evergreen/70">Selected Focus</span>
              <span className="font-semibold text-evergreen">{scoreResult.goalLabel}</span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-evergreen/70">Plan Structure</span>
              <span className="font-semibold text-evergreen">{scoreResult.planLabel}</span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-evergreen/70">Est. Annual Value</span>
              <span className="font-mono font-semibold text-evergreen tabular-nums">
                ${scoreResult.estimatedLtvUsd.toLocaleString()}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-evergreen/70">VIP Annual Savings</span>
              <span className="font-mono font-semibold text-coral tabular-nums">
                ${scoreResult.estimatedVipSavings.toLocaleString()}
              </span>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-white/10 bg-evergreen-card p-5">
          <div className="flex items-center gap-2 text-peach">
            <Clock3 className="h-4 w-4 text-coral" aria-hidden="true" />
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em]">
              What Happens Next
            </span>
          </div>
          <ol className="mt-3 space-y-2.5 text-xs leading-relaxed text-muted-inverse">
            <li>
              <strong className="text-pure">1. Instant CRM sync:</strong> Your card appears live in the MedSpa GHL Kanban.
            </li>
            <li>
              <strong className="text-pure">2. 31-sec concierge SMS:</strong> Automated prep guide + consult hold prompt fires.
            </li>
            <li>
              <strong className="text-pure">3. VISIA 3D consult:</strong> Unhurried 1:1 roadmap with transparent pricing.
            </li>
          </ol>
        </div>
      </aside>
    </div>
  );
}
