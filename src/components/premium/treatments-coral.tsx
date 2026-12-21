"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock,
  Sparkles,
  X,
} from "lucide-react";
import {
  MEDSPA_TREATMENTS,
  type MedspaTreatment,
} from "@/lib/solene-data";
import { useSafeReducedMotion } from "@/components/premium/premium-shell";

function TreatmentPeachCard({
  treatment,
  index,
  scrollYProgress,
  reducedMotion,
  onSelect,
  className = "",
}: {
  treatment: MedspaTreatment;
  index: number;
  scrollYProgress: ReturnType<typeof useScroll>["scrollYProgress"];
  reducedMotion: boolean;
  onSelect: (t: MedspaTreatment) => void;
  className?: string;
}) {
  // Staggered continuous scroll-linked clipPath reveal (gentle, never cuts text mid-viewport)
  const start = Math.min(0.05 + index * 0.08, 0.38);
  const end = Math.min(start + 0.34, 0.78);

  const clipPath = useTransform(
    scrollYProgress,
    [start, end],
    ["inset(7% 0% 0% 0% round 28px)", "inset(0% 0% 0% 0% round 28px)"]
  );
  const liftY = useTransform(scrollYProgress, [start, end], [24, 0]);

  return (
    <motion.div
      style={
        reducedMotion
          ? undefined
          : {
              clipPath,
              y: liftY,
            }
      }
      className={`will-change-transform ${className}`}
    >
      <button
        type="button"
        onClick={() => onSelect(treatment)}
        className="group flex h-full w-full flex-col justify-between rounded-[28px] border border-white/60 bg-peach p-6 text-left shadow-[0_20px_50px_-28px_rgba(10,36,30,0.28)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#FDECE4] hover:shadow-[0_28px_60px_-24px_rgba(10,36,30,0.34)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-evergreen sm:p-7"
      >
        <div>
          <div className="flex items-start justify-between gap-4">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-coral">
              <span>{treatment.number}</span>
              <span className="text-evergreen/30">/</span>
              <span className="text-evergreen/75">{treatment.category}</span>
            </span>

            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-pure text-evergreen shadow-sm transition-all duration-300 group-hover:bg-evergreen group-hover:text-pure">
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>

          <h3 className="mt-5 text-2xl font-semibold leading-tight tracking-[-0.025em] text-evergreen sm:text-[1.65rem]">
            {treatment.title}
          </h3>

          <p className="mt-2.5 text-sm leading-relaxed text-ink/75">
            {treatment.subtitle}
          </p>

          {/* Compact image preview */}
          <div className="mt-5 overflow-hidden rounded-[20px] bg-stone/60">
            <img
              src={treatment.image}
              alt={treatment.title}
              loading="lazy"
              className="aspect-[16/9] w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
            />
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-evergreen/10 pt-4">
          <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-evergreen/80">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-coral" aria-hidden="true" />
              {treatment.duration}
            </span>
            <span className="h-1 w-1 rounded-full bg-evergreen/25" aria-hidden="true" />
            <span className="font-mono text-[11px] font-semibold text-evergreen">
              {treatment.startingPriceLabel}
            </span>
          </div>

          <span className="inline-flex items-center gap-1 text-xs font-semibold text-coral transition-transform duration-300 group-hover:translate-x-0.5">
            View guide
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </div>
      </button>
    </motion.div>
  );
}

export function TreatmentsCoral() {
  const reducedMotion = useSafeReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeTreatment, setActiveTreatment] =
    useState<MedspaTreatment | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 92%", "center 48%"],
  });

  useEffect(() => {
    if (!activeTreatment) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveTreatment(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeTreatment]);

  const topRow = MEDSPA_TREATMENTS.slice(0, 3);
  const bottomRow = MEDSPA_TREATMENTS.slice(3, 5);

  return (
    <section
      id="treatments"
      ref={sectionRef}
      aria-labelledby="treatments-heading"
      className="relative scroll-mt-20 overflow-hidden bg-coral py-20 sm:py-28"
    >
      {/* Subtle tonal circles inside Elunora coral band */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-12 h-80 w-80 rounded-full bg-white/[0.08] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 right-0 h-96 w-96 rounded-full bg-evergreen/[0.12] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/14 px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-pure backdrop-blur-sm">
              <Sparkles className="h-3 w-3 text-peach" aria-hidden="true" />
              Curated Treatment Menu
            </span>
            <h2
              id="treatments-heading"
              className="mt-4 text-3xl font-semibold leading-[1.06] tracking-[-0.03em] text-pure sm:text-5xl"
            >
              Find the care that{" "}
              <em className="font-serif text-[1.1em] font-normal italic tracking-[-0.015em] text-peach">
                feels right.
              </em>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-pure/90 sm:text-[15px]">
            Five focused clinical categories designed around skin health,
            measured artistry, and effortless recovery. Select any card to read
            the full treatment guide and plan details.
          </p>
        </div>

        {/* Elunora 3-Top + 2-Bottom Peach Card Grid */}
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {topRow.map((treatment, idx) => (
            <TreatmentPeachCard
              key={treatment.id}
              treatment={treatment}
              index={idx}
              scrollYProgress={scrollYProgress}
              reducedMotion={reducedMotion}
              onSelect={setActiveTreatment}
            />
          ))}
        </div>

        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {bottomRow.map((treatment, idx) => (
            <TreatmentPeachCard
              key={treatment.id}
              treatment={treatment}
              index={idx + 3}
              scrollYProgress={scrollYProgress}
              reducedMotion={reducedMotion}
              onSelect={setActiveTreatment}
            />
          ))}
        </div>
      </div>

      {/* Accessible Treatment Guide Modal */}
      <AnimatePresence>
        {activeTreatment && (
          <motion.div
            key="treatment-modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="treatment-modal-title"
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setActiveTreatment(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-evergreen/75 p-4 backdrop-blur-sm sm:p-6"
          >
            <motion.div
              key={activeTreatment.id}
              initial={
                reducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, y: 20, scale: 0.97 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                reducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 16, scale: 0.98 }
              }
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-[30px] border border-line bg-pure shadow-[0_36px_90px_-24px_rgba(10,36,30,0.5)]"
            >
              {/* Modal Image Header */}
              <div className="relative aspect-[16/8.2] overflow-hidden bg-stone">
                <img
                  src={activeTreatment.image}
                  alt={activeTreatment.title}
                  className="h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-evergreen/75 via-evergreen/20 to-transparent"
                />

                <button
                  type="button"
                  onClick={() => setActiveTreatment(null)}
                  aria-label="Close treatment guide"
                  className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-pure/95 text-evergreen shadow-md transition-colors hover:bg-coral hover:text-pure"
                >
                  <X className="h-4.5 w-4.5" aria-hidden="true" />
                </button>

                <div className="absolute bottom-5 left-6 right-6 text-pure">
                  <span className="inline-flex items-center gap-2 rounded-full bg-coral px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-pure">
                    {activeTreatment.number} · {activeTreatment.category}
                  </span>
                  <h3
                    id="treatment-modal-title"
                    className="mt-2.5 text-2xl font-semibold tracking-[-0.025em] sm:text-3xl"
                  >
                    {activeTreatment.title}
                  </h3>
                </div>
              </div>

              {/* Modal Body */}
              <div className="p-6 sm:p-8">
                {/* Key Meta Strip */}
                <div className="grid grid-cols-3 gap-3 rounded-[20px] border border-line bg-stone p-4">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-ink">
                      Duration
                    </p>
                    <p className="mt-1 text-sm font-semibold text-evergreen">
                      {activeTreatment.duration}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-ink">
                      Investment
                    </p>
                    <p className="mt-1 text-sm font-semibold text-evergreen">
                      {activeTreatment.startingPriceLabel}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-ink">
                      Recovery
                    </p>
                    <p className="mt-1 text-sm font-semibold text-evergreen">
                      {activeTreatment.downtime}
                    </p>
                  </div>
                </div>

                {/* Highlights */}
                <div className="mt-6">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-coral">
                    Included Clinical Protocol
                  </p>
                  <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                    {activeTreatment.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 rounded-xl bg-peach/55 px-3 py-2.5 text-xs font-medium text-evergreen"
                      >
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-coral"
                          aria-hidden="true"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* 3-Paragraph Guide */}
                <div className="mt-6 space-y-3.5 text-sm leading-relaxed text-muted-ink">
                  {activeTreatment.guideParagraphs.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>

                {/* Actions */}
                <div className="mt-8 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="button"
                    onClick={() => setActiveTreatment(null)}
                    className="rounded-full border border-line px-5 py-3 text-sm font-medium text-evergreen transition-colors hover:bg-stone"
                  >
                    Back to menu
                  </button>

                  <Link
                    href={`/funnel?goal=${activeTreatment.funnelGoalValue}`}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-evergreen px-6 py-3 text-sm font-semibold text-pure transition-colors hover:bg-coral"
                  >
                    Plan {activeTreatment.shortTitle}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
