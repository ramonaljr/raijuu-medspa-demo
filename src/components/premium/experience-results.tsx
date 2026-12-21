"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from "motion/react";
import {
  ArrowRight,
  CalendarClock,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Heart,
  Home,
  MessageSquare,
  Sparkles,
  X,
} from "lucide-react";
import { MEDIA, SKIN_CASES, type SkinJourneyCase } from "@/lib/solene-data";
import { useSafeReducedMotion } from "@/components/premium/premium-shell";

const EXPERIENCE_ROWS = [
  {
    icon: Home,
    title: "Private, comfortable treatment rooms.",
    description:
      "Calm, unhurried spaces designed so you can relax and ask anything.",
  },
  {
    icon: MessageSquare,
    title: "Clear explanations before every procedure.",
    description:
      "We walk through what to expect, possible side effects and recovery first.",
  },
  {
    icon: ClipboardCheck,
    title: "Personalised recommendations, not pressure.",
    description:
      "Options that suit your goals and budget, with time to decide.",
  },
  {
    icon: Heart,
    title: "Practical aftercare guidance and follow-up.",
    description:
      "Written aftercare notes and a team that checks in after your visit.",
  },
] as const;

export function ExperienceResults() {
  const reducedMotion = useSafeReducedMotion();
  const suiteRef = useRef<HTMLDivElement | null>(null);
  const [selectedCaseId, setSelectedCaseId] = useState<string | null>(null);

  const selectedCase: SkinJourneyCase | null =
    SKIN_CASES.find((c) => c.id === selectedCaseId) ?? null;

  const { scrollYProgress } = useScroll({
    target: suiteRef,
    offset: ["start end", "end start"],
  });

  const cardFloatY = useTransform(scrollYProgress, [0, 1], [18, -22]);
  const photoScale = useTransform(scrollYProgress, [0, 1], [1, 1.04]);

  return (
    <div className="relative bg-evergreen">
      {/* Subtle coral backdrop behind the top rounded shoulders of the white sheet */}
      <div className="relative bg-coral pb-6 sm:pb-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-evergreen"
        />

        {/* FIRST GIANT ROUNDED WHITE SHEET resting on Deep Evergreen #06231F */}
        <section
          id="experience"
          aria-labelledby="experience-heading"
          className="relative z-10 mx-auto max-w-[1320px] scroll-mt-20 px-3 sm:px-5 lg:px-6"
        >
          <div className="rounded-[28px] bg-pure px-6 py-14 shadow-[0_32px_90px_-36px_rgba(0,0,0,0.45)] sm:rounded-[36px] sm:px-10 sm:py-20 lg:px-16 lg:py-24">
            <div className="mx-auto grid max-w-[1060px] items-center gap-12 lg:grid-cols-12 lg:gap-14">
              {/* Left: 4 Gentle Ritual Rows */}
              <div className="lg:col-span-6">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-coral sm:text-[11px]">
                  The Solene Experience
                </p>
                <h2
                  id="experience-heading"
                  className="mt-3 text-[2.2rem] font-medium leading-[1.08] tracking-[-0.03em] text-ink sm:text-[2.85rem]"
                >
                  A calmer kind
                  <br />
                  of appointment.
                </h2>
                <p className="mt-4 max-w-[440px] text-[14.5px] leading-[1.65] text-muted-ink">
                  From the first hello to your aftercare notes, every detail is
                  considered. Our studio is designed to feel welcoming and
                  unhurried, with private treatment spaces, thoughtful guidance
                  and time for your questions.
                </p>

                <ul className="mt-8 divide-y divide-line">
                  {EXPERIENCE_ROWS.map((row) => {
                    const Icon = row.icon;
                    return (
                      <li
                        key={row.title}
                        className="flex items-start gap-4 py-4 first:pt-2 last:pb-0"
                      >
                        <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[11px] bg-peach text-coral">
                          <Icon className="h-4 w-4 stroke-[1.9]" aria-hidden="true" />
                        </span>
                        <div>
                          <h3 className="text-[14px] font-semibold tracking-[-0.015em] text-ink sm:text-[14.5px]">
                            {row.title}
                          </h3>
                          <p className="mt-0.5 text-[12.5px] leading-[1.5] text-muted-ink sm:text-[13px]">
                            {row.description}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Right: Warm Spa Suite Portrait + Floating Frosted Card */}
              <div ref={suiteRef} className="relative lg:col-span-6">
                <div className="relative mx-auto max-w-[460px] lg:ml-auto lg:mr-0">
                  <div className="relative aspect-[4/4.4] overflow-hidden rounded-[24px] bg-surface shadow-[0_24px_60px_-28px_rgba(6,35,31,0.28)]">
                    <motion.img
                      src={MEDIA.studioSuite}
                      alt="Warm minimalist Solene Aesthetics private treatment suite"
                      loading="lazy"
                      style={reducedMotion ? undefined : { scale: photoScale }}
                      className="h-full w-full object-cover will-change-transform"
                    />
                  </div>

                  {/* Floating Frosted Glass Card */}
                  <motion.div
                    style={reducedMotion ? undefined : { y: cardFloatY }}
                    className="relative z-10 -mt-12 mx-4 rounded-[18px] border border-white/80 bg-pure/92 p-4 shadow-[0_20px_48px_-18px_rgba(6,35,31,0.28)] backdrop-blur-md sm:absolute sm:bottom-5 sm:left-5 sm:right-auto sm:mx-0 sm:mt-0 sm:w-[270px] sm:p-5"
                  >
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-coral">
                      Every visit includes
                    </p>
                    <ul className="mt-3 space-y-2">
                      {[
                        "Time for your questions",
                        "A clear, written treatment plan",
                        "Aftercare notes to take home",
                      ].map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2 text-[12.5px] font-medium text-ink/85"
                        >
                          <CheckCircle2
                            className="h-3.5 w-3.5 shrink-0 text-coral"
                            aria-hidden="true"
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* DEEP EVERGREEN #06231F SANCTUARY BAND — Section 4: 4 Clean Asian Portrait Case Cards */}
      <section
        id="results"
        aria-labelledby="results-heading"
        className="relative scroll-mt-20 bg-evergreen px-5 pt-16 pb-20 text-pure sm:px-8 sm:pt-20 sm:pb-24 lg:px-10"
      >
        <div className="mx-auto max-w-[1160px]">
          {/* Top Split Header */}
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-coral sm:text-[11px]">
                Real People. Personal Journeys.
              </p>
              <h2
                id="results-heading"
                className="mt-3 text-[2.2rem] font-medium leading-[1.08] tracking-[-0.03em] text-pure sm:text-[2.85rem]"
              >
                Your results should
                <br />
                still feel like you.
              </h2>
              <p className="mt-3.5 max-w-[460px] text-[14px] leading-[1.6] text-muted-inverse">
                Explore selected client journeys and see how a personalised
                treatment plan can support individual skin and aesthetic goals.
                Every person is different, and outcomes vary.
              </p>
            </div>

            <div className="shrink-0">
              <button
                type="button"
                onClick={() =>
                  setSelectedCaseId((prev) => prev ?? SKIN_CASES[0].id)
                }
                className="inline-flex items-center justify-center rounded-full bg-coral px-6 py-2.5 text-[13px] font-semibold text-pure shadow-[0_10px_24px_-10px_rgba(242,88,59,0.75)] transition-colors hover:bg-coral-hover"
              >
                View Results
              </button>
            </div>
          </div>

          {/* 4 Clean Vertical Portrait Case Cards (ZERO CSS filters / sliders) */}
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SKIN_CASES.map((item) => {
              const isSelected = selectedCaseId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() =>
                    setSelectedCaseId((prev) =>
                      prev === item.id ? null : item.id
                    )
                  }
                  aria-expanded={isSelected}
                  className="group flex flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-coral"
                >
                  <div
                    className={`relative aspect-[3/4] w-full overflow-hidden rounded-[20px] bg-evergreen-elevated transition-all duration-300 ${
                      isSelected
                        ? "ring-2 ring-coral ring-offset-2 ring-offset-evergreen"
                        : "ring-1 ring-white/10 group-hover:ring-white/30"
                    }`}
                  >
                    <img
                      src={item.image}
                      alt={`${item.badge} — ${item.title} editorial skincare portrait`}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                    <span className="absolute left-3 top-3 inline-flex items-center rounded-full bg-pure/92 px-2.5 py-1 text-[10px] font-semibold text-ink shadow-sm backdrop-blur-sm">
                      {item.badge}
                    </span>
                  </div>

                  <div className="mt-3.5 px-0.5">
                    <h3 className="text-[15.5px] font-semibold tracking-[-0.015em] text-pure transition-colors group-hover:text-peach">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-[12px] leading-[1.45] text-muted-inverse">
                      {item.summary}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Expandable Evergreen Protocol Breakdown Panel */}
          <AnimatePresence initial={false}>
            {selectedCase && (
              <motion.div
                key={selectedCase.id}
                initial={
                  reducedMotion
                    ? { opacity: 1 }
                    : { opacity: 0, height: 0, y: 8 }
                }
                animate={{ opacity: 1, height: "auto", y: 0 }}
                exit={
                  reducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, height: 0, y: 4 }
                }
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <div className="mt-8 rounded-[24px] border border-white/12 bg-evergreen-elevated p-6 sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-5">
                    <div>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-coral/20 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-peach">
                        <Sparkles className="h-3 w-3 text-coral" aria-hidden="true" />
                        {selectedCase.badge} · Clinical Protocol Breakdown
                      </span>
                      <h3 className="mt-2.5 text-2xl font-medium tracking-[-0.025em] text-pure sm:text-[1.75rem]">
                        {selectedCase.title}
                      </h3>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedCaseId(null)}
                      aria-label="Close protocol breakdown"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-pure/80 transition-colors hover:border-coral hover:bg-coral hover:text-pure"
                    >
                      <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>

                  <div className="mt-6 grid gap-6 lg:grid-cols-12">
                    <div className="lg:col-span-5">
                      <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-coral">
                        Clinical Goal
                      </p>
                      <p className="mt-2 text-[14px] leading-[1.65] text-pure/88">
                        {selectedCase.clinicalGoal}
                      </p>

                      <div className="mt-5 grid grid-cols-2 gap-3">
                        <div className="rounded-[14px] border border-white/10 bg-evergreen-card p-3.5">
                          <p className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-inverse">
                            <CalendarClock className="h-3 w-3 text-coral" aria-hidden="true" />
                            Sessions
                          </p>
                          <p className="mt-1 text-[13px] font-medium text-pure">
                            {selectedCase.sessions}
                          </p>
                        </div>
                        <div className="rounded-[14px] border border-white/10 bg-evergreen-card p-3.5">
                          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-inverse">
                            Gentle Timeline
                          </p>
                          <p className="mt-1 text-[13px] font-medium text-pure">
                            {selectedCase.timeline}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col justify-between lg:col-span-7 lg:pl-4">
                      <div>
                        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-coral">
                          Step-by-Step Care Plan
                        </p>
                        <ul className="mt-3 space-y-2.5">
                          {selectedCase.protocolSteps.map((step) => (
                            <li
                              key={step}
                              className="flex items-start gap-2.5 rounded-[14px] border border-white/8 bg-evergreen-card/80 px-4 py-3 text-[13.5px] text-pure/90"
                            >
                              <span className="mt-0.5 inline-flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-coral/25 text-coral">
                                <Check className="h-3 w-3 stroke-[2.5]" aria-hidden="true" />
                              </span>
                              <span>{step}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                        <p className="text-[12px] text-muted-inverse">
                          Expected recovery:{" "}
                          <span className="text-pure/88">{selectedCase.downtime}</span>
                        </p>
                        <Link
                          href={`/funnel?goal=${selectedCase.funnelGoalValue}`}
                          className="inline-flex items-center gap-2 rounded-full bg-coral px-5 py-2.5 text-[13px] font-semibold text-pure transition-colors hover:bg-coral-hover"
                        >
                          Personalise This Plan
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <p className="mt-10 text-center text-[11px] text-muted-inverse/80">
            Images and journeys are illustrative concept showcases. Results vary
            by individual, treatment, health history and aftercare.
          </p>
        </div>
      </section>
    </div>
  );
}
