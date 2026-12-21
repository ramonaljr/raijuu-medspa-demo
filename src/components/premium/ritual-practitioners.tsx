"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight, Check, Clock, Sparkles } from "lucide-react";
import {
  BRAND,
  PRACTITIONERS,
  RITUAL_STEPS,
  STUDIO_STATS,
} from "@/lib/solene-data";
import {
  ScrollcraftMagnet,
  ScrollcraftSpotlightCard,
} from "@/components/premium/scrollcraft-primitives";
import {
  BlossomMark,
  useSafeReducedMotion,
} from "@/components/premium/premium-shell";

const SHORT_ROLE_LABELS: Record<string, string> = {
  "dr-claire-bennett": "Medical Director",
  "maya-laurent-np": "Lead Aesthetic NP",
  "elena-chen-le": "Laser Specialist",
};

function RitualCard({
  number,
  title,
  shortLabel,
  duration,
  comfortHighlight,
  description,
  details,
  image,
  fixedWidth = false,
}: (typeof RITUAL_STEPS)[number] & { fixedWidth?: boolean }) {
  return (
    <article
      className={`group flex h-full flex-col justify-between overflow-hidden rounded-[28px] border border-line bg-pure p-5 shadow-[0_18px_46px_-26px_rgba(10,36,30,0.18)] sm:p-6 ${
        fixedWidth ? "w-[360px] shrink-0 xl:w-[400px]" : "w-full"
      }`}
    >
      <div>
        <div className="flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2 rounded-full bg-peach px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-coral">
            Step {number} · {shortLabel}
          </span>
          <span className="inline-flex items-center gap-1 font-mono text-[11px] text-muted-ink">
            <Clock className="h-3.5 w-3.5 text-coral" aria-hidden="true" />
            {duration}
          </span>
        </div>

        <div className="mt-4 overflow-hidden rounded-[20px] bg-stone">
          <img
            src={image}
            alt={title}
            loading="lazy"
            className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
        </div>

        <h3 className="mt-5 text-xl font-semibold tracking-[-0.025em] text-evergreen sm:text-2xl">
          {title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-ink">
          {description}
        </p>
      </div>

      <div className="mt-5 border-t border-line pt-4">
        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-coral">
          {comfortHighlight}
        </p>
        <ul className="mt-2.5 space-y-1.5">
          {details.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2 text-xs text-ink/80"
            >
              <Check
                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-evergreen"
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

function ConsultClosingCard({ fixedWidth = false }: { fixedWidth?: boolean }) {
  return (
    <div
      className={`solene-grid-dark flex h-full flex-col justify-between rounded-[28px] border border-white/10 bg-evergreen p-6 text-pure shadow-[0_24px_60px_-24px_rgba(10,36,30,0.45)] sm:p-7 ${
        fixedWidth ? "w-[360px] shrink-0 xl:w-[400px]" : "w-full"
      }`}
    >
      <div>
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/12 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-peach">
            Step 05 · Begin
          </span>
          <BlossomMark className="h-7 w-7" />
        </div>

        <h3 className="mt-8 text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-pure">
          Complimentary{" "}
          <em className="block font-serif text-[1.12em] font-normal italic text-peach">
            1:1 Consult
          </em>
        </h3>

        <p className="mt-4 text-sm leading-relaxed text-muted-inverse">
          Ready to map your skin baseline without pressure? Take the 60-second
          qualifier to preview your personalised plan and reserve your preferred
          Scottsdale or Austin studio slot.
        </p>

        <div className="mt-6 space-y-2.5 rounded-2xl border border-white/10 bg-evergreen-elevated/80 p-4 text-xs text-pure/85">
          {STUDIO_STATS.slice(0, 3).map((stat) => (
            <div
              key={stat.label}
              className="flex items-center justify-between gap-2"
            >
              <span className="text-muted-inverse">{stat.label}</span>
              <span className="font-mono font-semibold text-peach">
                {stat.value}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-7">
        <ScrollcraftMagnet strength={0.18} maxOffset={8} className="w-full">
          <Link
            href="/funnel"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-coral px-6 py-3.5 text-sm font-semibold text-pure transition-colors hover:bg-coral-hover"
          >
            Start 1:1 Skin Consult
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </ScrollcraftMagnet>
      </div>
    </div>
  );
}

export function RitualPractitioners() {
  const reducedMotion = useSafeReducedMotion();
  const railStageRef = useRef<HTMLDivElement | null>(null);
  const railViewportRef = useRef<HTMLDivElement | null>(null);
  const railTrackRef = useRef<HTMLDivElement | null>(null);
  const [maxPanX, setMaxPanX] = useState(0);

  useEffect(() => {
    const track = railTrackRef.current;
    const viewport = railViewportRef.current;
    if (!track || !viewport) return;

    const measure = () => {
      const overflow = Math.max(0, track.scrollWidth - viewport.clientWidth);
      setMaxPanX(overflow);
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    observer.observe(viewport);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [reducedMotion]);

  const { scrollYProgress } = useScroll({
    target: railStageRef,
    offset: ["start start", "end end"],
  });

  const panX = useTransform(scrollYProgress, [0, 1], [0, -maxPanX]);
  const progressScale = useTransform(scrollYProgress, [0, 1], [0.18, 1]);

  const [claire, maya, elena] = PRACTITIONERS;

  return (
    <>
      {/* ACT 4: Scrollcraft Horizontal pan Appointment Rail */}
      <section
        id="ritual"
        aria-labelledby="ritual-heading"
        className="solene-dots-light relative scroll-mt-20 bg-stone py-20 lg:py-0"
      >
        {reducedMotion ? (
          <div className="mx-auto max-w-7xl px-5 py-4 sm:px-8 lg:px-10 lg:py-24">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-pure px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-coral">
                <Sparkles className="h-3 w-3" aria-hidden="true" />
                The Solene Ritual
              </span>
              <h2
                id="ritual-heading"
                className="mt-4 text-3xl font-semibold leading-[1.06] tracking-[-0.03em] text-evergreen sm:text-5xl"
              >
                A calmer kind of{" "}
                <em className="font-serif text-[1.1em] font-normal italic text-coral">
                  appointment.
                </em>
              </h2>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {RITUAL_STEPS.map((step) => (
                <RitualCard key={step.id} {...step} />
              ))}
              <ConsultClosingCard />
            </div>
          </div>
        ) : (
          <div ref={railStageRef} className="relative lg:h-[230svh]">
            {/* Desktop Sticky Horizontal Pan Rail */}
            <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:justify-center lg:px-10">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                <div className="max-w-2xl">
                  <span className="inline-flex items-center gap-2 rounded-full border border-line bg-pure px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-coral">
                    <Sparkles className="h-3 w-3" aria-hidden="true" />
                    The Solene Ritual
                  </span>
                  <h2
                    id="ritual-heading"
                    className="mt-4 text-3xl font-semibold leading-[1.06] tracking-[-0.03em] text-evergreen sm:text-5xl"
                  >
                    A calmer kind of{" "}
                    <em className="font-serif text-[1.1em] font-normal italic text-coral">
                      appointment.
                    </em>
                  </h2>
                </div>

                <div className="hidden items-center gap-3 lg:flex">
                  <span className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-muted-ink">
                    Scroll to explore steps
                  </span>
                  <div className="h-1.5 w-28 overflow-hidden rounded-full bg-stone-deep">
                    <motion.div
                      className="h-full origin-left rounded-full bg-coral"
                      style={{ scaleX: progressScale }}
                    />
                  </div>
                </div>
              </div>

              {/* Desktop Horizontal Pan Viewport */}
              <div
                ref={railViewportRef}
                className="mt-9 hidden overflow-hidden lg:block"
              >
                <motion.div
                  ref={railTrackRef}
                  data-pan-rail="true"
                  style={{ x: panX }}
                  className="flex items-stretch gap-6 pb-2 will-change-transform"
                >
                  {RITUAL_STEPS.map((step) => (
                    <RitualCard key={step.id} {...step} fixedWidth />
                  ))}
                  <ConsultClosingCard fixedWidth />
                </motion.div>
              </div>

              {/* Mobile / Tablet Clean Vertical Grid */}
              <div className="mt-10 grid gap-5 md:grid-cols-2 lg:hidden">
                {RITUAL_STEPS.map((step) => (
                  <RitualCard key={step.id} {...step} />
                ))}
                <ConsultClosingCard />
              </div>
            </div>
          </div>
        )}
      </section>

      {/* ACT 5: Elunora Mosaic Practitioner Grid */}
      <section
        id="team"
        aria-labelledby="team-heading"
        className="scroll-mt-20 bg-pure py-20 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-stone px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-evergreen">
                <BlossomMark className="h-3.5 w-3.5" />
                Clinical Team
              </span>
              <h2
                id="team-heading"
                className="mt-4 text-3xl font-semibold leading-[1.06] tracking-[-0.03em] text-evergreen sm:text-5xl"
              >
                Experienced hands.{" "}
                <em className="font-serif text-[1.1em] font-normal italic text-coral">
                  A thoughtful approach.
                </em>
              </h2>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-muted-ink sm:text-[15px]">
              Every injectable plan, laser setting, and clinical facial is
              guided by board-certified medical direction — prioritizing
              longevity over trends.
            </p>
          </div>

          {/* Iconic Elunora Mosaic Tile Grid */}
          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {/* Tile 1: Architectural Stone Stat Spacer */}
            <div className="hidden flex-col justify-between rounded-[28px] border border-line bg-[#F5F3EE] p-6 lg:flex">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-ink">
                01 · Clinical Standard
              </span>
              <div>
                <p className="font-serif text-5xl italic text-evergreen">
                  100%
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted-ink">
                  MD-supervised natural dosing plans with complimentary 14-day
                  refinement checks.
                </p>
              </div>
            </div>

            {/* Tile 2: Dr. Claire Bennett */}
            {claire && (
              <ScrollcraftSpotlightCard
                tilt
                maxTilt={3}
                className="group flex flex-col rounded-[28px] border border-line bg-[#F5F3EE]"
              >
                <div className="relative aspect-square overflow-hidden">
                  <img
                    src={claire.image}
                    alt={`${claire.name}, ${claire.role}`}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <span className="absolute bottom-3.5 left-3.5 rounded-full bg-evergreen/95 px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-pure shadow-md backdrop-blur-sm">
                    {SHORT_ROLE_LABELS[claire.id] ?? claire.role}
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h3 className="text-lg font-semibold tracking-[-0.02em] text-evergreen">
                      {claire.name}
                    </h3>
                    <p className="font-mono text-[11px] text-coral">
                      {claire.credentials} · {claire.location}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-muted-ink">
                      {claire.bio}
                    </p>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {claire.specialties.slice(0, 2).map((spec) => (
                      <span
                        key={spec}
                        className="rounded-full bg-pure px-2.5 py-1 text-[10px] font-medium text-evergreen"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>
              </ScrollcraftSpotlightCard>
            )}

            {/* Tile 3: Soft Peach Quote Spacer */}
            <div className="hidden flex-col justify-between rounded-[28px] border border-coral/15 bg-peach p-6 lg:flex">
              <BlossomMark className="h-8 w-8" />
              <div>
                <p className="font-serif text-2xl italic leading-snug text-evergreen">
                  &ldquo;Great aesthetic work should leave people wondering what
                  retreat you just returned from.&rdquo;
                </p>
                <p className="mt-3 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-coral">
                  {BRAND.name} Philosophy
                </p>
              </div>
            </div>

            {/* Tile 4: Maya Laurent */}
            {maya && (
              <ScrollcraftSpotlightCard
                tilt
                maxTilt={3}
                className="group flex flex-col rounded-[28px] border border-line bg-[#F5F3EE]"
              >
                <div className="relative aspect-square overflow-hidden">
                  <img
                    src={maya.image}
                    alt={`${maya.name}, ${maya.role}`}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <span className="absolute bottom-3.5 left-3.5 rounded-full bg-evergreen/95 px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-pure shadow-md backdrop-blur-sm">
                    {SHORT_ROLE_LABELS[maya.id] ?? maya.role}
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h3 className="text-lg font-semibold tracking-[-0.02em] text-evergreen">
                      {maya.name}
                    </h3>
                    <p className="font-mono text-[11px] text-coral">
                      {maya.credentials} · {maya.location}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-muted-ink">
                      {maya.bio}
                    </p>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {maya.specialties.slice(0, 2).map((spec) => (
                      <span
                        key={spec}
                        className="rounded-full bg-pure px-2.5 py-1 text-[10px] font-medium text-evergreen"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>
              </ScrollcraftSpotlightCard>
            )}

            {/* Tile 5: Elena Chen */}
            {elena && (
              <ScrollcraftSpotlightCard
                tilt
                maxTilt={3}
                className="group flex flex-col rounded-[28px] border border-line bg-[#F5F3EE]"
              >
                <div className="relative aspect-square overflow-hidden">
                  <img
                    src={elena.image}
                    alt={`${elena.name}, ${elena.role}`}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <span className="absolute bottom-3.5 left-3.5 rounded-full bg-evergreen/95 px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-pure shadow-md backdrop-blur-sm">
                    {SHORT_ROLE_LABELS[elena.id] ?? elena.role}
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h3 className="text-lg font-semibold tracking-[-0.02em] text-evergreen">
                      {elena.name}
                    </h3>
                    <p className="font-mono text-[11px] text-coral">
                      {elena.credentials} · {elena.location}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-muted-ink">
                      {elena.bio}
                    </p>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {elena.specialties.slice(0, 2).map((spec) => (
                      <span
                        key={spec}
                        className="rounded-full bg-pure px-2.5 py-1 text-[10px] font-medium text-evergreen"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>
              </ScrollcraftSpotlightCard>
            )}

            {/* Tile 6: Centered Deep Evergreen Brand Blossom Tile */}
            <div className="solene-grid-dark flex min-h-[260px] flex-col items-center justify-center rounded-[28px] bg-evergreen p-8 text-center text-pure">
              <div className="flex h-20 w-20 items-center justify-center rounded-full border border-white/15 bg-evergreen-elevated shadow-[0_14px_34px_-12px_rgba(238,95,62,0.5)]">
                <BlossomMark className="h-11 w-11" />
              </div>
              <p className="mt-5 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-peach">
                {BRAND.shortName}
              </p>
              <p className="mt-1.5 text-xs text-muted-inverse">
                Scottsdale · Austin
              </p>
            </div>

            {/* Tile 7-8: Wide Architectural Studio Credentials Panel */}
            <div className="flex flex-col justify-between rounded-[28px] border border-line bg-[#F5F3EE] p-6 sm:p-8 sm:col-span-2">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-coral">
                  Calm Clinical Precision
                </span>
                <span className="rounded-full bg-pure px-3 py-1 font-mono text-[10px] font-semibold text-evergreen">
                  {BRAND.hours}
                </span>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-5 sm:grid-cols-4">
                {STUDIO_STATS.map((stat) => (
                  <div key={stat.label}>
                    <p className="font-mono text-2xl font-semibold text-evergreen sm:text-[1.7rem]">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-xs leading-snug text-muted-ink">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
                <p className="max-w-sm text-xs leading-relaxed text-muted-ink">
                  Every new guest begins with an unhurried VISIA 3D skin study
                  paired with a transparent written roadmap.
                </p>
                <Link
                  href="/funnel"
                  className="inline-flex items-center gap-1.5 rounded-full bg-evergreen px-5 py-2.5 text-xs font-semibold text-pure transition-colors hover:bg-coral"
                >
                  Request a provider match
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
