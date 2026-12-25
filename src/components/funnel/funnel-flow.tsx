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
import {
  StepHeading,
  StepPrompt,
  focusFirstInvalid,
  useStepGuide,
} from "@/components/funnel/step-guide";
import { NextSteps } from "@/components/crm/next-steps";
import { CRM_LOOK } from "@/components/funnel/crm-dashboard";
import {
  HoneypotField,
  clearFunnelDraft,
  fetchLiveBusyEvents,
  generateUpcomingSlots,
  isHoneypotTripped,
  loadFunnelDraft,
  readBusyEvents,
  saveFunnelDraft,
  subscribeBusyEvents,
  useFunnelCurrency,
  type CalendarInviteInput,
  type SlotOption,
} from "@/components/crm/funnel";
import {
  CONSULT_SLOTS,
  FUNNEL_EXPERIENCE_OPTIONS,
  FUNNEL_GOAL_OPTIONS,
  FUNNEL_PLAN_OPTIONS,
  FUNNEL_TIMELINE_OPTIONS,
  buildSmsPreview,
  scoreMedspaLead,
  type CrmLead,
} from "@/lib/solene-data";

export interface BookedSlotPayload {
  label: string;
  start: string;
  end: string;
  resource?: string;
}

interface MedspaFunnelDraft {
  step: number;
  goal: string;
  experience: string;
  timeline: string;
  planPreference: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
}

interface DisplayConsultSlot {
  id: string;
  date: string;
  time: string;
  provider: string;
  start: string;
  end: string;
  busy: boolean;
  busyReason?: string;
}

const DRAFT_KEY = `${CRM_LOOK.storageKey}:funnel-draft`;
const SLOT_PROVIDERS = ["Elena Chen", "Maya Laurent"] as const;

interface FunnelFlowProps {
  initialGoal?: string;
  initialVip?: boolean;
  onLeadSubmitted: (lead: CrmLead) => void;
  onSlotBooked: (
    leadId: string,
    slot: BookedSlotPayload,
    smsText: string,
  ) => void;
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

  const guide = useStepGuide();
  const { pick } = guide;
  const [step, setStep] = useState(0);
  const [goal, setGoal] = useState(normalizedGoal);
  const [experience, setExperience] = useState<string>(
    FUNNEL_EXPERIENCE_OPTIONS[0].value,
  );
  const [timeline, setTimeline] = useState<string>(
    FUNNEL_TIMELINE_OPTIONS[0].value,
  );
  const [planPreference, setPlanPreference] = useState<string>(
    initialVip ? "vip-glow" : FUNNEL_PLAN_OPTIONS[0].value,
  );

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [error, setError] = useState("");

  const [submittedLeadId, setSubmittedLeadId] = useState<string | null>(null);
  const [selectedSlotId, setSelectedSlotId] = useState<string | null>(null);
  const [draftRestored, setDraftRestored] = useState(false);
  const [draftReady, setDraftReady] = useState(false);
  const [availableSlots, setAvailableSlots] = useState<DisplayConsultSlot[]>(
    () =>
      CONSULT_SLOTS.map((s) => ({
        id: s.id,
        date: s.date,
        time: s.time,
        provider: s.provider,
        start: "",
        end: "",
        busy: false,
      })),
  );

  const { formatMoney } = useFunnelCurrency(CRM_LOOK.storageKey);

  useEffect(() => {
    setMounted(true);

    const saved = loadFunnelDraft<MedspaFunnelDraft>(DRAFT_KEY);
    if (saved) {
      if (
        !initialGoal &&
        saved.goal &&
        FUNNEL_GOAL_OPTIONS.some((o) => o.value === saved.goal)
      ) {
        setGoal(saved.goal);
        pick("goal");
      }
      if (
        saved.experience &&
        FUNNEL_EXPERIENCE_OPTIONS.some((o) => o.value === saved.experience)
      ) {
        setExperience(saved.experience);
        pick("experience");
      }
      if (
        saved.timeline &&
        FUNNEL_TIMELINE_OPTIONS.some((o) => o.value === saved.timeline)
      ) {
        setTimeline(saved.timeline);
        pick("timeline");
      }
      if (
        !initialVip &&
        saved.planPreference &&
        FUNNEL_PLAN_OPTIONS.some((o) => o.value === saved.planPreference)
      ) {
        setPlanPreference(saved.planPreference);
        pick("plan");
      }
      if (typeof saved.firstName === "string") setFirstName(saved.firstName);
      if (typeof saved.lastName === "string") setLastName(saved.lastName);
      if (typeof saved.email === "string") setEmail(saved.email);
      if (typeof saved.phone === "string") setPhone(saved.phone);
      if (typeof saved.step === "number" && saved.step >= 0 && saved.step <= 3) {
        setStep(saved.step);
      }
      setDraftRestored(true);
    }
    setDraftReady(true);
  }, [initialGoal, initialVip, pick]);

  useEffect(() => {
    if (!draftReady || submittedLeadId) return;
    const hasMeaningfulInput =
      step > 0 ||
      Boolean(firstName.trim()) ||
      Boolean(lastName.trim()) ||
      Boolean(email.trim()) ||
      Boolean(phone.trim());
    if (!hasMeaningfulInput) return;
    saveFunnelDraft<MedspaFunnelDraft>(DRAFT_KEY, {
      step,
      goal,
      experience,
      timeline,
      planPreference,
      firstName,
      lastName,
      email,
      phone,
    });
  }, [
    draftReady,
    submittedLeadId,
    step,
    goal,
    experience,
    timeline,
    planPreference,
    firstName,
    lastName,
    email,
    phone,
  ]);

  useEffect(() => {
    let active = true;
    const buildSlots = (busyEvents: ReturnType<typeof readBusyEvents>) => {
      const times = ["9:30 AM", "11:00 AM", "1:30 PM", "3:30 PM"] as const;
      const groups = generateUpcomingSlots({
        days: 2,
        includeWeekends: false,
        times,
        durationMinutes: 45,
        busyEvents,
      });
      const flat: SlotOption[] = groups.flatMap((g) => g.slots).slice(0, 6);
      const next: DisplayConsultSlot[] = flat.map((slot, idx) => {
        const provider = SLOT_PROVIDERS[idx % SLOT_PROVIDERS.length];
        return {
          id: slot.id,
          date: slot.dayLabel,
          time: slot.timeLabel,
          provider,
          start: slot.start,
          end: slot.end,
          busy: slot.busy,
          busyReason: slot.busyReason,
        };
      });
      if (active && next.length > 0) setAvailableSlots(next);
    };

    const refresh = () => {
      const localBusy = readBusyEvents(CRM_LOOK.storageKey);
      buildSlots(localBusy);
      void fetchLiveBusyEvents(CRM_LOOK.basePath).then((liveBusy) => {
        if (active && liveBusy.length > 0) {
          buildSlots([...localBusy, ...liveBusy]);
        }
      });
    };

    refresh();
    const unsubscribe = subscribeBusyEvents(CRM_LOOK.storageKey, refresh);

    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (
      initialGoal &&
      FUNNEL_GOAL_OPTIONS.some((o) => o.value === initialGoal)
    ) {
      setGoal(initialGoal);
      pick("goal");
    }
  }, [initialGoal, pick]);

  useEffect(() => {
    if (initialVip) {
      setPlanPreference("vip-glow");
      pick("plan");
    }
  }, [initialVip, pick]);

  const reducedMotion = mounted && Boolean(rawReducedMotion);

  const scoreResult = useMemo(
    () =>
      scoreMedspaLead({
        goal,
        experience,
        planPreference,
        timeline,
      }),
    [goal, experience, planPreference, timeline],
  );

  const selectedSlot = useMemo(
    () => availableSlots.find((slot) => slot.id === selectedSlotId),
    [availableSlots, selectedSlotId],
  );

  const slotLabel = selectedSlot
    ? `${selectedSlot.date} · ${selectedSlot.time} (${selectedSlot.provider})`
    : undefined;

  const calendarInvite = useMemo<CalendarInviteInput | null>(() => {
    if (!selectedSlot || !selectedSlot.start) return null;
    return {
      title: `Solene ${scoreResult.goalLabel} Consult`,
      start: selectedSlot.start,
      end: selectedSlot.end || undefined,
      description: `${scoreResult.planLabel} · ${scoreResult.recommendedConsultDuration} with ${selectedSlot.provider}.`,
      location: "Solene Aesthetics Studio",
      organizerName: "Solene Aesthetics",
      attendeeName: `${firstName.trim()} ${lastName.trim()}`.trim() || undefined,
      attendeeEmail: email.trim() || undefined,
      uid: submittedLeadId ? `solene-${submittedLeadId}` : undefined,
    };
  }, [selectedSlot, scoreResult, firstName, lastName, email, submittedLeadId]);

  const smsText = useMemo(
    () => buildSmsPreview(firstName || "Elena", scoreResult, slotLabel),
    [firstName, scoreResult, slotLabel],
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
    if (isHoneypotTripped(honeypot)) {
      clearFunnelDraft(DRAFT_KEY);
      setDraftRestored(false);
      setSubmittedLeadId(`live-${Date.now()}`);
      return;
    }
    if (!firstName.trim() || !email.trim().includes("@") || !phone.trim()) {
      setError(
        "Please add your first name, a valid email, and mobile number (or click Prefill sample guest).",
      );
      focusFirstInvalid(event.currentTarget);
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

    clearFunnelDraft(DRAFT_KEY);
    setDraftRestored(false);
    onLeadSubmitted(newLead);
    setSubmittedLeadId(leadId);
  }

  function handleBookSlot(slotId: string) {
    const chosen = availableSlots.find((s) => s.id === slotId);
    if (!chosen || chosen.busy || !submittedLeadId) return;
    setSelectedSlotId(slotId);
    const label = `${chosen.date} · ${chosen.time} (${chosen.provider})`;
    const bookedSms = buildSmsPreview(
      firstName.trim() || "there",
      scoreResult,
      label,
    );
    const fallbackStart = new Date(Date.now() + 86_400_000);
    fallbackStart.setHours(10, 0, 0, 0);
    onSlotBooked(
      submittedLeadId,
      {
        label,
        start: chosen.start || fallbackStart.toISOString(),
        end:
          chosen.end ||
          new Date(fallbackStart.getTime() + 45 * 60_000).toISOString(),
        resource: chosen.provider,
      },
      bookedSms,
    );
  }

  const invalid = {
    name: Boolean(error) && !firstName.trim(),
    email: Boolean(error) && !email.trim().includes("@"),
    phone: Boolean(error) && !phone.trim(),
  };

  function handleReset() {
    clearFunnelDraft(DRAFT_KEY);
    setDraftRestored(false);
    setSubmittedLeadId(null);
    setSelectedSlotId(null);
    setStep(0);
    setFirstName("");
    setLastName("");
    setEmail("");
    setPhone("");
    setHoneypot("");
    setError("");
    guide.reset();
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
          <div className="rounded-3xl border border-coral bg-peach p-6 text-evergreen shadow-2xl shadow-black/20 sm:p-8 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-evergreen px-3 py-1 text-[12px] font-semibold text-peach">
                <CheckCircle2
                  className="h-3.5 w-3.5 text-[#a83519]"
                  aria-hidden="true"
                />
                Sent to the CRM
              </span>
            </div>

            <StepHeading ready={guide.ready} className="mt-5 font-medium tracking-[-0.035em] text-4xl leading-[1.08] text-evergreen sm:text-5xl">
              Your {scoreResult.goalLabel} plan is ready, {firstName.trim()}.
            </StepHeading>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-evergreen/75">
              We matched it with the {scoreResult.planLabel} option. Your first
              visit is a {scoreResult.recommendedConsultDuration}.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-2xl border border-evergreen/10 bg-pure p-3.5">
                <p className="text-[12px] text-muted-ink">Annual Plan Est.</p>
                <p className="mt-1 font-medium tracking-[-0.035em] text-2xl text-evergreen tabular-nums">
                  {formatMoney(scoreResult.estimatedLtvUsd)}
                </p>
              </div>
              <div className="rounded-2xl border border-coral/25 bg-pure p-3.5">
                <p className="text-[12px] text-[#a83519]">VIP Savings</p>
                <p className="mt-1 font-medium tracking-[-0.035em] text-2xl text-[#a83519] tabular-nums">
                  {formatMoney(scoreResult.estimatedVipSavings)}
                </p>
              </div>
              <div className="rounded-2xl border border-evergreen/10 bg-pure p-3.5">
                <p className="text-[12px] text-muted-ink">Monthly Option</p>
                <p className="mt-1 font-medium tracking-[-0.035em] text-2xl text-evergreen tabular-nums">
                  {formatMoney(scoreResult.vipMonthlyUsd)}/mo
                </p>
              </div>
              <div className="rounded-2xl border border-evergreen/10 bg-pure p-3.5">
                <p className="text-[12px] text-muted-ink">First Visit Est.</p>
                <p className="mt-1 font-medium tracking-[-0.035em] text-2xl text-evergreen tabular-nums">
                  {formatMoney(scoreResult.estimatedFirstVisitUsd)}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-evergreen/12 pt-5">
              <button
                type="button"
                onClick={() => onOpenCrm(submittedLeadId)}
                className="inline-flex items-center gap-2 rounded-full bg-evergreen px-6 py-3 text-sm font-semibold text-pure transition-colors hover:bg-evergreen-elevated"
              >
                See it in the CRM →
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
          <div className="flex flex-col rounded-3xl border border-line bg-pure p-6 sm:p-7 lg:col-span-5">
            <div className="flex items-center gap-2 text-[#a83519]">
              <CalendarCheck2
                className="h-4 w-4 text-[#a83519]"
                aria-hidden="true"
              />
              <span className="text-[12px] font-semibold ">
                Hold a 1:1 Consult Slot
              </span>
            </div>
            <h3 className="mt-2 font-medium tracking-[-0.035em] text-2xl text-ink">
              {scoreResult.recommendedConsultDuration}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-muted-ink">
              Choose the time that suits you. You can then see the booking land
              in the CRM tab.
            </p>

            <div className="mt-5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
              {availableSlots.map((slot) => {
                const isSelected = selectedSlotId === slot.id;
                const isBusy = slot.busy && !isSelected;
                return (
                  <button
                    key={slot.id}
                    type="button"
                    aria-pressed={isSelected}
                    disabled={isBusy}
                    onClick={() => handleBookSlot(slot.id)}
                    className={`flex items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left transition-all ${
                      isBusy
                        ? "cursor-not-allowed border-line/70 bg-stone/60 text-muted-ink opacity-70"
                        : isSelected
                          ? "border-coral bg-coral text-pure shadow-lg shadow-coral/25"
                          : "border-line bg-stone text-ink hover:border-coral hover:bg-stone"
                    }`}
                  >
                    <div>
                      <p className="text-sm font-semibold">
                        {slot.date} · {slot.time}
                      </p>
                      <p
                        className={`mt-0.5 text-xs ${
                          isSelected ? "text-pure" : "text-muted-ink"
                        }`}
                      >
                        {slot.provider}
                        {isBusy && slot.busyReason ? ` · ${slot.busyReason}` : ""}
                      </p>
                    </div>
                    <span
                      className={`inline-flex shrink-0 items-center rounded-full px-2.5 py-1 text-[12px] font-semibold ${
                        isBusy
                          ? "bg-muted-ink/15 text-muted-ink"
                          : isSelected
                            ? "bg-pure text-evergreen"
                            : "bg-white/10 text-[#a83519]"
                      }`}
                    >
                      {isBusy ? "Booked" : isSelected ? "Held" : "Hold"}
                    </span>
                  </button>
                );
              })}
            </div>

            {selectedSlot && (
              <div className="mt-4 rounded-2xl border border-coral/35 bg-peach px-4 py-3 text-xs text-[#a83519]">
                Slot held for{" "}
                <strong className="text-ink">
                  {selectedSlot.date} at {selectedSlot.time}
                </strong>
                .
              </div>
            )}
          </div>
        </div>

        <NextSteps
          {...CRM_LOOK}
          name={firstName}
          message={smsText}
          recipientEmail={email.trim() || undefined}
          recipientPhone={phone.trim() || undefined}
          calendarInvite={calendarInvite}
          receipt={{
            title: "Solene Skin Consultation Summary",
            referenceId: submittedLeadId,
            summaryLines: [
              { label: "Focus", value: scoreResult.goalLabel },
              { label: "Plan", value: scoreResult.planLabel },
              {
                label: "Est. Annual Plan",
                value: formatMoney(scoreResult.estimatedLtvUsd),
              },
              {
                label: "VIP Savings",
                value: formatMoney(scoreResult.estimatedVipSavings),
              },
              ...(selectedSlot
                ? [
                    {
                      label: "Consult Slot",
                      value: `${selectedSlot.date} at ${selectedSlot.time} (${selectedSlot.provider})`,
                    },
                  ]
                : []),
            ],
            footer: "Presented by Solene Aesthetics · Demo intake receipt",
          }}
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
      <div className="rounded-3xl border border-line bg-pure p-6 shadow-2xl shadow-black/25 sm:p-8 lg:col-span-8">
        {/* Stepper Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-5">
          <div className="flex items-center gap-2">
            {STEP_META.map((item, idx) => {
              const active = idx === step;
              const complete = idx < step;
              return (
                <button
                  key={item.id}
                  type="button" aria-current={active ? "step" : undefined}
                  onClick={() => {
                    if (idx <= step) setStep(idx);
                  }}
                  className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? "border-coral bg-coral text-pure"
                      : complete
                        ? "border-coral bg-peach text-[#a83519] hover:bg-peach"
                        : "border-line bg-stone text-muted-ink"
                  }`}
                >
                  <span className="text-[12px]">0{idx + 1}</span>
                  <span className="hidden sm:inline">{item.label}</span>
                </button>
              );
            })}
          </div>
          <span className="text-[12px] text-muted-ink">
            Step {step + 1} of 4
          </span>
        </div>

        {draftRestored && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-coral/30 bg-peach/60 px-4 py-2 text-xs text-evergreen">
            <span>Draft restored</span>
            <button
              type="button"
              onClick={handleReset}
              className="font-semibold text-[#a83519] underline-offset-2 hover:underline"
            >
              Start over
            </button>
          </div>
        )}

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
              <p className="text-[12px] text-[#a83519]">
                01 · Primary Skin Goal
              </p>
              <StepHeading ready={guide.ready} className="mt-2 font-medium tracking-[-0.035em] text-3xl text-ink sm:text-4xl">
                What would feel most restorative for your skin?
              </StepHeading>
              <div role="group" aria-label="Skin goal" className="mt-6 grid gap-3 sm:grid-cols-2">
                {FUNNEL_GOAL_OPTIONS.map((opt) => {
                  const selected = guide.picked("goal") && goal === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button" aria-pressed={selected}
                      onClick={() => { setGoal(opt.value); guide.pick("goal"); }}
                      className={`group rounded-2xl border p-4 text-left transition-all ${
                        selected
                          ? "border-coral bg-peach shadow-lg shadow-coral/10"
                          : "border-line bg-stone hover:border-line hover:bg-stone"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-sm font-semibold text-ink">
                          {opt.label}
                        </p>
                        <span
                          className={`mt-0.5 h-4 w-4 shrink-0 rounded-full border-2 transition-colors ${
                            selected
                              ? "border-coral bg-coral"
                              : "border-line group-hover:border-coral"
                          }`}
                        />
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-muted-ink">
                        {opt.sublabel}
                      </p>
                      <p className="mt-3 text-[12px] text-[#a83519]">
                        Est. plan value {formatMoney(opt.baseValue)}
                      </p>
                    </button>
                  );
                })}
              </div>

              <StepPrompt className="mt-5 text-[#a83519]">{guide.prompt}</StepPrompt>

              <div className="mt-7 flex justify-end">
                <button
                  type="button"
                  onClick={() => { if (guide.check({ goal: "a skin goal" })) setStep(1); }}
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
              <p className="text-[12px] text-[#a83519]">
                02 · Treatment Experience &amp; Pacing
              </p>
              <StepHeading ready={guide.ready} className="mt-2 font-medium tracking-[-0.035em] text-3xl text-ink sm:text-4xl">
                How familiar are you with medical aesthetics?
              </StepHeading>
              <div role="group" aria-label="Experience" className="mt-6 grid gap-3">
                {FUNNEL_EXPERIENCE_OPTIONS.map((opt) => {
                  const selected = guide.picked("experience") && experience === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button" aria-pressed={selected}
                      onClick={() => { setExperience(opt.value); guide.pick("experience"); }}
                      className={`flex items-center justify-between gap-4 rounded-2xl border p-4 text-left transition-all ${
                        selected
                          ? "border-coral bg-peach"
                          : "border-line bg-stone hover:border-line"
                      }`}
                    >
                      <div>
                        <p className="text-sm font-semibold text-ink">
                          {opt.label}
                        </p>
                        <p className="mt-1 text-xs text-muted-ink">
                          {opt.sublabel}
                        </p>
                      </div>
                      <span
                        className={`h-4 w-4 shrink-0 rounded-full border-2 ${
                          selected ? "border-coral bg-coral" : "border-line"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              <div className="mt-6">
                <p className="text-[12px] text-muted-ink">
                  Ideal Visit Timeline
                </p>
                <div role="group" aria-label="Visit timeline" className="mt-2.5 grid gap-2.5 sm:grid-cols-3">
                  {FUNNEL_TIMELINE_OPTIONS.map((opt) => {
                    const selected = guide.picked("timeline") && timeline === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button" aria-pressed={selected}
                        onClick={() => { setTimeline(opt.value); guide.pick("timeline"); }}
                        className={`rounded-2xl border px-3.5 py-3 text-left transition-colors ${
                          selected
                            ? "border-peach bg-peach text-evergreen"
                            : "border-line bg-stone text-ink hover:border-line"
                        }`}
                      >
                        <p className="text-xs font-semibold">{opt.label}</p>
                        <p
                          className={`mt-1 text-[12px] ${
                            selected ? "text-evergreen/75" : "text-muted-ink"
                          }`}
                        >
                          {opt.sublabel}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <StepPrompt className="mt-5 text-[#a83519]">{guide.prompt}</StepPrompt>

              <div className="mt-7 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setStep(0)}
                  className="rounded-full border border-line px-5 py-2.5 text-xs font-semibold text-muted-ink hover:border-line hover:text-ink"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={() => { if (guide.check({ experience: "your experience", timeline: "a timeline" })) setStep(2); }}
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
              <p className="text-[12px] text-[#a83519]">
                03 · Membership / Budget Preference
              </p>
              <StepHeading ready={guide.ready} className="mt-2 font-medium tracking-[-0.035em] text-3xl text-ink sm:text-4xl">
                How would you like to structure your visits?
              </StepHeading>
              <div role="group" aria-label="Plan" className="mt-6 grid gap-3">
                {FUNNEL_PLAN_OPTIONS.map((opt) => {
                  const selected = guide.picked("plan") && planPreference === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button" aria-pressed={selected}
                      onClick={() => { setPlanPreference(opt.value); guide.pick("plan"); }}
                      className={`flex flex-wrap items-center justify-between gap-4 rounded-2xl border p-4 text-left transition-all ${
                        selected
                          ? "border-coral bg-peach"
                          : "border-line bg-stone hover:border-line"
                      }`}
                    >
                      <div>
                        <p className="text-sm font-semibold text-ink">
                          {opt.label}
                        </p>
                        <p className="mt-1 text-xs text-muted-ink">
                          {opt.sublabel}
                        </p>
                      </div>
                      <div className="text-right">
                        {opt.monthlyEst > 0 ? (
                          <p className="font-medium tracking-[-0.035em] text-xl text-[#a83519] tabular-nums">
                            {formatMoney(opt.monthlyEst)}/mo
                          </p>
                        ) : (
                          <p className="text-[12px] text-muted-ink">
                            Pay per visit
                          </p>
                        )}
                        {opt.vipDiscountPct > 0 && (
                          <p className="text-[12px] text-[#a83519]">
                            Save ~{opt.vipDiscountPct}%
                          </p>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>

              <StepPrompt className="mt-5 text-[#a83519]">{guide.prompt}</StepPrompt>

              <div className="mt-7 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="rounded-full border border-line px-5 py-2.5 text-xs font-semibold text-muted-ink hover:border-line hover:text-ink"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={() => { if (guide.check({ plan: "how to structure your visits" })) setStep(3); }}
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
                  <p className="text-[12px] text-[#a83519]">
                    04 · Guest Details
                  </p>
                  <StepHeading ready={guide.ready} className="mt-2 font-medium tracking-[-0.035em] text-3xl text-ink sm:text-4xl">
                    Where should we send your plan preview?
                  </StepHeading>
                </div>
                <button
                  type="button"
                  onClick={handlePrefillSample}
                  className="inline-flex items-center gap-1.5 rounded-full border border-coral bg-peach px-4 py-2 text-xs font-semibold text-[#a83519] transition-colors hover:bg-peach hover:text-evergreen"
                >
                  <UserRound className="h-3.5 w-3.5" aria-hidden="true" />
                  Prefill sample guest
                </button>
              </div>

              <HoneypotField value={honeypot} onChange={setHoneypot} />

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="solene-fn"
                    className="text-[12px] text-muted-ink"
                  >
                    First Name
                  </label>
                  <input
                    id="solene-fn"
 aria-invalid={invalid.name}
 aria-describedby={invalid.name ? "solene-error" : undefined}
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="Elena"
                    className="mt-1.5 w-full rounded-2xl border border-muted-ink/60 bg-pure px-4 py-3 text-sm text-ink placeholder:text-muted-ink outline-none transition-colors focus:border-evergreen focus:ring-2 focus:ring-evergreen/25 aria-invalid:border-[#a83519]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="solene-ln"
                    className="text-[12px] text-muted-ink"
                  >
                    Last Name
                  </label>
                  <input
                    id="solene-ln"
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="Vance"
                    className="mt-1.5 w-full rounded-2xl border border-muted-ink/60 bg-pure px-4 py-3 text-sm text-ink placeholder:text-muted-ink outline-none transition-colors focus:border-evergreen focus:ring-2 focus:ring-evergreen/25 aria-invalid:border-[#a83519]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="solene-email"
                    className="text-[12px] text-muted-ink"
                  >
                    Email Address
                  </label>
                  <input
                    id="solene-email"
 aria-invalid={invalid.email}
 aria-describedby={invalid.email ? "solene-error" : undefined}
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="elena.vance@example.com"
                    className="mt-1.5 w-full rounded-2xl border border-muted-ink/60 bg-pure px-4 py-3 text-sm text-ink placeholder:text-muted-ink outline-none transition-colors focus:border-evergreen focus:ring-2 focus:ring-evergreen/25 aria-invalid:border-[#a83519]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="solene-phone"
                    className="text-[12px] text-muted-ink"
                  >
                    Mobile (SMS Preview)
                  </label>
                  <input
                    id="solene-phone"
 aria-invalid={invalid.phone}
 aria-describedby={invalid.phone ? "solene-error" : undefined}
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="(480) 555-0194"
                    className="mt-1.5 w-full rounded-2xl border border-muted-ink/60 bg-pure px-4 py-3 text-sm text-ink placeholder:text-muted-ink outline-none transition-colors focus:border-evergreen focus:ring-2 focus:ring-evergreen/25 aria-invalid:border-[#a83519]"
                  />
                </div>
              </div>

              {error && (
                <p id="solene-error" role="alert" className="mt-4 rounded-xl border border-coral/45 bg-peach px-3.5 py-2.5 text-xs text-[#a83519]">
                  {error}
                </p>
              )}

              <p className="mt-4 flex items-center gap-2 text-[12px] text-muted-ink">
                <ShieldCheck
                  className="h-3.5 w-3.5 shrink-0 text-[#a83519]"
                  aria-hidden="true"
                />
                This is a demo. Sending it adds a sample lead to the CRM tab in
                this browser.
              </p>

              <StepPrompt className="mt-5 text-[#a83519]">{guide.prompt}</StepPrompt>

              <div className="mt-7 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="rounded-full border border-line px-5 py-2.5 text-xs font-semibold text-muted-ink hover:border-line hover:text-ink"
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
        <div className="rounded-3xl border border-coral bg-peach p-6 text-evergreen shadow-xl shadow-black/15">
          <p className="text-[12px] font-semibold text-evergreen/70">
            Your plan so far
          </p>

          <div className="mt-4 space-y-2.5 border-t border-evergreen/12 pt-4 text-xs">
            <div className="flex items-center justify-between gap-2">
              <span className="text-evergreen/70">Selected Focus</span>
              <span className="font-semibold text-evergreen">
                {guide.picked("goal") ? scoreResult.goalLabel : "Not chosen yet"}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-evergreen/70">Plan Structure</span>
              <span className="font-semibold text-evergreen">
                {guide.picked("plan") ? scoreResult.planLabel : "Not chosen yet"}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-evergreen/70">Est. Annual Cost</span>
              <span className="font-semibold text-evergreen tabular-nums">
                {guide.picked("goal")
                  ? formatMoney(scoreResult.estimatedLtvUsd)
                  : "Not yet"}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-evergreen/70">VIP Annual Savings</span>
              <span className="font-semibold text-[#a83519] tabular-nums">
                {guide.picked("goal", "plan")
                  ? formatMoney(scoreResult.estimatedVipSavings)
                  : "Not yet"}
              </span>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-line bg-pure p-5">
          <div className="flex items-center gap-2 text-[#a83519]">
            <Clock3 className="h-4 w-4 text-[#a83519]" aria-hidden="true" />
            <span className="text-[12px] font-semibold ">
              What Happens Next
            </span>
          </div>
          <ol className="mt-3 space-y-2.5 text-xs leading-relaxed text-muted-ink">
            <li>
              <strong className="text-ink">1. Your card appears:</strong> It
              shows up in the CRM pipeline.
            </li>
            <li>
              <strong className="text-ink">2. A text goes out:</strong> It has
              prep notes and a time to confirm.
            </li>
            <li>
              <strong className="text-ink">3. VISIA 3D consult:</strong>{" "}
              Unhurried 1:1 roadmap with transparent pricing.
            </li>
          </ol>
        </div>
      </aside>
    </div>
  );
}
