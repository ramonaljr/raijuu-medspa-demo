"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Check, X } from "lucide-react";
import {
  MEDSPA_TREATMENTS,
  MEDIA,
  type MedspaTreatment,
} from "@/lib/solene-data";
import { useSafeReducedMotion } from "@/components/premium/premium-shell";

/* Harmonised Elunora card imagery using staged Asian skincare + clinical suite assets */
const CARD_MEDIA: Record<string, string> = {
  neuromodulators: MEDIA.treatLaser,
  "skin-collagen": MEDIA.case03,
  "laser-light": MEDIA.case01,
  "clinical-facials": MEDIA.treatFacial,
  "cellular-wellness": MEDIA.treatWellness,
};

const CARD_CTA_LABEL: Record<string, string> = {
  neuromodulators: "Explore Injectables",
  "skin-collagen": "Explore Skin Treatments",
  "laser-light": "Explore Laser & Light",
  "clinical-facials": "Explore Facials",
  "cellular-wellness": "Explore Wellness",
};

const CARD_SHORT_TITLES: Record<string, string> = {
  neuromodulators: "Injectables",
  "skin-collagen": "Skin & Collagen",
  "laser-light": "Laser & Light",
  "clinical-facials": "Facials",
  "cellular-wellness": "Wellness",
};

const CARD_SHORT_DESC: Record<string, string> = {
  neuromodulators:
    "Subtle, personalised treatments designed to soften, restore and refine facial features.",
  "skin-collagen":
    "Skin-focused treatments that support texture, hydration and a healthy-looking glow.",
  "laser-light":
    "Technology-led options for tone, texture, visible redness and sun damage.",
  "clinical-facials":
    "Restorative facial rituals tailored to your skin's needs and your moment of calm.",
  "cellular-wellness":
    "A considered collection of body and wellbeing services to complement your self-care.",
};

function ElunoraTreatmentCard({
  treatment,
  onSelect,
  wide = false,
}: {
  treatment: MedspaTreatment;
  onSelect: (t: MedspaTreatment) => void;
  wide?: boolean;
}) {
  const imageSrc = CARD_MEDIA[treatment.id] ?? treatment.image;
  const title = CARD_SHORT_TITLES[treatment.id] ?? treatment.category;
  const desc = CARD_SHORT_DESC[treatment.id] ?? treatment.subtitle;
  const cta = CARD_CTA_LABEL[treatment.id] ?? `Explore ${treatment.category}`;

  return (
    <button
      type="button"
      onClick={() => onSelect(treatment)}
      className="group flex h-full w-full flex-col overflow-hidden rounded-[22px] border border-white/40 bg-[#FCEAE2] p-2.5 text-left shadow-[0_18px_44px_-26px_rgba(6,35,31,0.3)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#FDF0EA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pure sm:p-3"
    >
      <div
        className={`relative w-full overflow-hidden rounded-[16px] bg-stone/70 ${
          wide ? "aspect-[16/9.6]" : "aspect-[4/3.1]"
        }`}
      >
        <img
          src={imageSrc}
          alt={title}
          loading="lazy"
          className="h-full w-full object-cover object-[50%_26%] transition-transform duration-700 group-hover:scale-[1.04]"
        />
        <span className="absolute left-3 top-3 inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-pure/92 px-2 font-mono text-[12px] font-semibold text-ink shadow-sm backdrop-blur-sm">
          {treatment.number}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between px-2.5 pt-4 pb-2.5">
        <div>
          <h3 className="text-[1.15rem] font-semibold tracking-[-0.02em] text-ink sm:text-[1.22rem]">
            {title}
          </h3>
          <p className="mt-1.5 text-[12.5px] leading-[1.55] text-ink/70 sm:text-[13px]">
            {desc}
          </p>
        </div>

        <p className="mt-3.5 text-[12px] font-medium text-coral-ink transition-colors group-hover:text-coral-hover">
          {cta}
        </p>
      </div>
    </button>
  );
}

export function TreatmentsCoral() {
  const reducedMotion = useSafeReducedMotion();
  const [activeTreatment, setActiveTreatment] =
    useState<MedspaTreatment | null>(null);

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
      aria-labelledby="treatments-heading"
      className="relative scroll-mt-20 bg-coral pt-14 pb-20 sm:pt-20 sm:pb-24"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8 lg:px-10">
        {/* Centered Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.16em] text-pure sm:text-[12px]">
            The Treatment Menu
          </p>
          <h2
            id="treatments-heading"
            className="mt-3 text-[2.25rem] font-medium leading-[1.08] tracking-[-0.03em] text-pure sm:text-[2.95rem]"
          >
            Find the care that feels right.
          </h2>
          <p className="mx-auto mt-3.5 max-w-xl text-[14.5px] leading-[1.6] text-pure sm:text-[15px]">
            Explore a considered collection of treatments for skin health,
            facial balance and everyday wellbeing. Your practitioner will help
            you understand the options and decide what suits your goals.
          </p>
        </div>

        {/* 3-Top + 2-Bottom Soft Blush Framed Cards */}
        <div className="mt-12 grid gap-4 md:grid-cols-3 sm:gap-5">
          {topRow.map((treatment) => (
            <ElunoraTreatmentCard
              key={treatment.id}
              treatment={treatment}
              onSelect={setActiveTreatment}
            />
          ))}
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-2 sm:mt-5 sm:gap-5">
          {bottomRow.map((treatment) => (
            <ElunoraTreatmentCard
              key={treatment.id}
              treatment={treatment}
              onSelect={setActiveTreatment}
              wide
            />
          ))}
        </div>

        {/* Centered Crisp White Pill CTA */}
        <div className="mt-10 flex justify-center sm:mt-12">
          <Link
            href="/funnel"
            className="inline-flex items-center justify-center rounded-full bg-pure px-6 py-3 text-[13px] font-semibold text-ink shadow-[0_12px_28px_-14px_rgba(6,35,31,0.3)] transition-colors hover:bg-peach"
          >
            View the Full Treatment Menu
          </Link>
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
                  : { opacity: 0, y: 18, scale: 0.97 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                reducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 14, scale: 0.98 }
              }
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-[28px] border border-line bg-pure shadow-[0_36px_90px_-24px_rgba(6,35,31,0.5)]"
            >
              <div className="relative aspect-[16/8.2] overflow-hidden bg-surface">
                <img
                  src={CARD_MEDIA[activeTreatment.id] ?? activeTreatment.image}
                  alt={activeTreatment.title}
                  className="h-full w-full object-cover object-top"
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
                  <span className="inline-flex items-center rounded-full bg-coral px-3 py-1 font-mono text-[12px] font-semibold uppercase tracking-[0.14em] text-pure">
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

              <div className="p-6 sm:p-8">
                <div className="grid grid-cols-3 gap-3 rounded-[18px] border border-line bg-surface p-4">
                  <div>
                    <p className="font-mono text-[12px] uppercase tracking-[0.12em] text-muted-ink">
                      Duration
                    </p>
                    <p className="mt-1 text-sm font-semibold text-evergreen">
                      {activeTreatment.duration}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[12px] uppercase tracking-[0.12em] text-muted-ink">
                      Investment
                    </p>
                    <p className="mt-1 text-sm font-semibold text-evergreen">
                      {activeTreatment.startingPriceLabel}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[12px] uppercase tracking-[0.12em] text-muted-ink">
                      Recovery
                    </p>
                    <p className="mt-1 text-sm font-semibold text-evergreen">
                      {activeTreatment.downtime}
                    </p>
                  </div>
                </div>

                <div className="mt-6">
                  <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.14em] text-coral-ink">
                    Included Clinical Protocol
                  </p>
                  <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                    {activeTreatment.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 rounded-xl bg-peach/65 px-3 py-2.5 text-xs font-medium text-evergreen"
                      >
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-coral-ink"
                          aria-hidden="true"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 space-y-3.5 text-sm leading-relaxed text-muted-ink">
                  {activeTreatment.guideParagraphs.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>

                <div className="mt-8 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="button"
                    onClick={() => setActiveTreatment(null)}
                    className="rounded-full border border-line px-5 py-3 text-sm font-medium text-evergreen transition-colors hover:bg-surface"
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
