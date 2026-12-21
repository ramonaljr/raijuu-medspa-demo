"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  animate,
  AnimatePresence,
  motion,
  useMotionValue,
  useTransform,
} from "motion/react";
import {
  ArrowRight,
  Check,
  MoveHorizontal,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  estimateMedspaPlan,
  PROTOCOL_GOALS,
  type ProtocolGoal,
} from "@/lib/solene-data";
import { ScrollcraftMagnet } from "@/components/premium/scrollcraft-primitives";
import { useSafeReducedMotion } from "@/components/premium/premium-shell";

function AnimatedCurrency({
  value,
  reducedMotion,
  className = "",
}: {
  value: number;
  reducedMotion: boolean;
  className?: string;
}) {
  const mv = useMotionValue(value);
  const rounded = useTransform(mv, (latest) =>
    Math.round(latest).toLocaleString("en-US")
  );
  const [display, setDisplay] = useState(() => value.toLocaleString("en-US"));

  useEffect(() => {
    if (reducedMotion) {
      mv.set(value);
      setDisplay(value.toLocaleString("en-US"));
      return;
    }

    const controls = animate(mv, value, {
      type: "spring",
      stiffness: 180,
      damping: 26,
      mass: 0.8,
    });

    const unsub = rounded.on("change", (v) => setDisplay(v));
    return () => {
      controls.stop();
      unsub();
    };
  }, [value, reducedMotion, mv, rounded]);

  return <span className={`tabular-nums ${className}`}>${display}</span>;
}

export function ProtocolMatcher() {
  const reducedMotion = useSafeReducedMotion();
  const [selectedGoalId, setSelectedGoalId] =
    useState<ProtocolGoal["id"]>("radiance");
  const [isVipMember, setIsVipMember] = useState(true);
  const [sliderPos, setSliderPos] = useState(54);

  const activeGoal =
    PROTOCOL_GOALS.find((g) => g.id === selectedGoalId) ?? PROTOCOL_GOALS[0];
  const estimate = estimateMedspaPlan(activeGoal, isVipMember, 12);

  const monthlyDisplay = isVipMember
    ? estimate.vipMonthlyUsd
    : Math.round(estimate.annualPayPerVisit / 12);

  return (
    <section
      id="protocol-matcher"
      aria-labelledby="protocol-heading"
      className="solene-grid-dark relative scroll-mt-20 overflow-hidden bg-evergreen py-20 text-pure sm:py-28"
    >
      {/* Ambient coral warmth glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-10 h-96 w-96 rounded-full bg-coral/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-peach/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-evergreen-elevated px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-peach">
              <Sparkles className="h-3 w-3 text-coral" aria-hidden="true" />
              Interactive Skin Protocol Matcher
            </span>
            <h2
              id="protocol-heading"
              className="mt-4 text-3xl font-semibold leading-[1.06] tracking-[-0.03em] text-pure sm:text-5xl"
            >
              Your results should{" "}
              <em className="font-serif text-[1.1em] font-normal italic tracking-[-0.015em] text-peach">
                still feel like you.
              </em>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-muted-inverse sm:text-[15px]">
            Select your primary skin focus, drag the preview slider to compare
            toned clarity, and preview single-visit vs. VIP Glow Membership
            savings before booking.
          </p>
        </div>

        {/* Skin Goal Pills */}
        <div
          role="tablist"
          aria-label="Primary skin goals"
          className="mt-10 flex flex-wrap gap-2.5"
        >
          {PROTOCOL_GOALS.map((goal) => {
            const isSelected = goal.id === activeGoal.id;
            return (
              <button
                key={goal.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setSelectedGoalId(goal.id)}
                className={`relative rounded-full px-5 py-2.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral ${
                  isSelected
                    ? "text-pure"
                    : "border border-white/15 bg-evergreen-elevated/80 text-muted-inverse hover:border-white/30 hover:text-pure"
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="solene-goal-pill"
                    transition={{
                      type: "spring",
                      stiffness: 420,
                      damping: 34,
                    }}
                    className="absolute inset-0 rounded-full bg-coral shadow-[0_10px_24px_-10px_rgba(238,95,62,0.85)]"
                  />
                )}
                <span className="relative z-10">{goal.label}</span>
              </button>
            );
          })}
        </div>

        {/* Main Split: Left Before/After Slider + Right Protocol & VIP Calculator */}
        <div className="mt-8 grid items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left: Interactive Glow Before/After Comparison Slider */}
          <div className="flex flex-col rounded-[30px] border border-white/12 bg-evergreen-card p-4 sm:p-5 lg:col-span-7">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[22px] bg-evergreen-elevated select-none sm:aspect-[16/10.6]">
              {/* Base "After" image (Refreshed Glow) */}
              <img
                src={activeGoal.image}
                alt={`${activeGoal.title} — ${activeGoal.afterLabel}`}
                className="pointer-events-none absolute inset-0 h-full w-full object-cover"
                style={{ filter: activeGoal.afterFilter }}
              />

              {/* Clipped "Before" image */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 overflow-hidden"
                style={{
                  clipPath: `inset(0 ${100 - sliderPos}% 0 0)`,
                }}
              >
                <img
                  src={activeGoal.image}
                  alt=""
                  className="h-full w-full object-cover"
                  style={{ filter: activeGoal.beforeFilter }}
                />
              </div>

              {/* Subtle top vignette for crisp pill contrast */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-evergreen/60 to-transparent"
              />

              {/* Labels */}
              <div className="pointer-events-none absolute left-4 top-4 rounded-full bg-evergreen/85 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-pure backdrop-blur-md">
                Before · {activeGoal.shortLabel}
              </div>
              <div className="pointer-events-none absolute right-4 top-4 rounded-full bg-coral/95 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-pure shadow-sm backdrop-blur-md">
                After · {activeGoal.timeline}
              </div>

              {/* Vertical divider & handle */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 w-[2px] bg-pure/90 shadow-[0_0_16px_rgba(10,36,30,0.65)]"
                style={{ left: `${sliderPos}%` }}
              >
                <div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-coral bg-pure text-evergreen shadow-[0_12px_28px_-8px_rgba(10,36,30,0.6)]">
                  <MoveHorizontal className="h-4.5 w-4.5" aria-hidden="true" />
                </div>
              </div>

              {/* Accessible Invisible Full-Surface Range Input for drag/keyboard */}
              <label htmlFor="solene-glow-slider" className="sr-only">
                Compare before and after skin clarity for {activeGoal.label}
              </label>
              <input
                id="solene-glow-slider"
                type="range"
                min={8}
                max={92}
                value={sliderPos}
                onChange={(e) => setSliderPos(Number(e.target.value))}
                aria-valuetext={`${sliderPos}% before view`}
                className="absolute inset-0 z-20 h-full w-full cursor-ew-resize opacity-0"
              />
            </div>

            {/* Bottom Controls & Outcome Note */}
            <div className="mt-4 flex flex-col gap-3 px-1 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-1 items-center gap-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-inverse">
                  Drag Glow Split
                </span>
                <input
                  type="range"
                  min={8}
                  max={92}
                  value={sliderPos}
                  onChange={(e) => setSliderPos(Number(e.target.value))}
                  aria-label="Adjust before and after preview split"
                  className="solene-slider max-w-[180px] flex-1"
                />
                <span className="font-mono text-[11px] font-semibold tabular-nums text-peach">
                  {sliderPos}%
                </span>
              </div>

              <p className="text-[11px] text-muted-inverse">
                Illustrative clinical tone simulation · Results vary by skin
              </p>
            </div>

            <div className="mt-3 rounded-2xl border border-white/10 bg-evergreen-elevated/70 p-4">
              <div className="grid gap-2 text-xs text-pure/85 sm:grid-cols-2">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-inverse">
                    Baseline
                  </span>
                  <p className="mt-0.5 font-medium">{activeGoal.beforeLabel}</p>
                </div>
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-coral">
                    Target Result
                  </span>
                  <p className="mt-0.5 font-medium text-peach">
                    {activeGoal.afterLabel}
                  </p>
                </div>
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-muted-inverse">
                {activeGoal.outcomeNotes}
              </p>
            </div>
          </div>

          {/* Right: VIP Glow Membership & Protocol Estimator */}
          <div className="flex flex-col justify-between rounded-[30px] border border-white/12 bg-pure p-6 text-ink shadow-[0_28px_72px_-28px_rgba(0,0,0,0.45)] sm:p-7 lg:col-span-5">
            <div>
              {/* Toggle: VIP Glow Membership vs. Single Visit */}
              <div className="flex items-center justify-between gap-2 rounded-full border border-line bg-stone p-1">
                {[
                  { id: true, label: "VIP Glow Member" },
                  { id: false, label: "Single-Visit Pay" },
                ].map((opt) => {
                  const active = isVipMember === opt.id;
                  return (
                    <button
                      key={String(opt.id)}
                      type="button"
                      onClick={() => setIsVipMember(opt.id)}
                      aria-pressed={active}
                      className={`relative flex-1 rounded-full px-3 py-2 text-xs font-semibold transition-colors ${
                        active ? "text-pure" : "text-muted-ink hover:text-ink"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="solene-vip-toggle"
                          transition={{
                            type: "spring",
                            stiffness: 420,
                            damping: 34,
                          }}
                          className="absolute inset-0 rounded-full bg-evergreen"
                        />
                      )}
                      <span className="relative z-10">{opt.label}</span>
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeGoal.id}
                  initial={
                    reducedMotion ? false : { opacity: 0, y: 8 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                  className="mt-6"
                >
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-coral">
                    Recommended Protocol · {activeGoal.timeline}
                  </p>
                  <h3 className="mt-1.5 text-2xl font-semibold tracking-[-0.025em] text-evergreen">
                    {activeGoal.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-ink">
                    {activeGoal.subtitle}
                  </p>

                  {/* Price Card */}
                  <div className="mt-5 rounded-[22px] border border-line bg-stone p-5">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-muted-ink">
                          {isVipMember
                            ? "Estimated Monthly Credit"
                            : "Est. Monthly Equivalent"}
                        </p>
                        <div className="mt-1 flex items-baseline gap-1.5">
                          <AnimatedCurrency
                            value={monthlyDisplay}
                            reducedMotion={reducedMotion}
                            className="text-4xl font-semibold tracking-[-0.03em] text-evergreen"
                          />
                          <span className="text-sm font-medium text-muted-ink">
                            /mo
                          </span>
                        </div>
                      </div>

                      {isVipMember ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-peach px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-coral">
                          Save{" "}
                          <AnimatedCurrency
                            value={estimate.annualMemberSavings}
                            reducedMotion={reducedMotion}
                          />
                          /yr
                        </span>
                      ) : (
                        <span className="inline-flex items-center rounded-full bg-stone-deep px-3 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-muted-ink">
                          Standard rate
                        </span>
                      )}
                    </div>

                    <div className="mt-4 grid grid-cols-2 gap-3 border-t border-line pt-4 text-xs">
                      <div>
                        <p className="text-muted-ink">Single session</p>
                        <p className="mt-0.5 font-mono font-semibold tabular-nums text-evergreen">
                          ${estimate.singleSessionCost.toLocaleString("en-US")}
                        </p>
                      </div>
                      <div>
                        <p className="text-muted-ink">Annual cadence</p>
                        <p className="mt-0.5 font-semibold text-evergreen">
                          {activeGoal.sessionsPerYear} visits / yr
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* 3 Steps */}
                  <ul className="mt-5 space-y-2.5">
                    {activeGoal.protocolSteps.map((step) => (
                      <li
                        key={step}
                        className="flex items-start gap-2.5 text-sm text-ink/85"
                      >
                        <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-peach text-coral">
                          <Check className="h-3 w-3 stroke-[2.5]" aria-hidden="true" />
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Action Area */}
            <div className="mt-7 border-t border-line pt-5">
              <div className="flex items-center justify-between gap-2 text-[11px] text-muted-ink">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck
                    className="h-3.5 w-3.5 text-evergreen"
                    aria-hidden="true"
                  />
                  Zero-pressure written estimate
                </span>
                {isVipMember && (
                  <span className="font-mono font-semibold text-coral">
                    {estimate.savingsPct}% VIP discount
                  </span>
                )}
              </div>

              <div className="mt-4">
                <ScrollcraftMagnet className="w-full" strength={0.18} maxOffset={8}>
                  <Link
                    href={`/funnel?goal=${activeGoal.funnelGoalValue}&vip=${isVipMember ? "1" : "0"}`}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-coral px-6 py-3.5 text-sm font-semibold text-pure shadow-[0_14px_30px_-12px_rgba(238,95,62,0.8)] transition-colors hover:bg-coral-hover"
                  >
                    Personalise My Plan
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </ScrollcraftMagnet>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
