"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useScroll,
  useTransform,
} from "motion/react";
import { Check, MessageCircle } from "lucide-react";
import { ABOUT_STATS, MEDIA } from "@/lib/solene-data";
import { ScrollcraftMagnet } from "@/components/premium/scrollcraft-primitives";
import { useSafeReducedMotion } from "@/components/premium/premium-shell";

const CORAL_MARQUEE = [
  "Skin & Collagen",
  "Laser & Light",
  "Facials",
  "Wellness",
  "Personalised plans",
] as const;

function CountUpStat({
  value,
  suffix,
  reducedMotion,
}: {
  value: number;
  suffix: string;
  reducedMotion: boolean;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const mv = useMotionValue(0);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (reducedMotion) {
      setDisplay(value);
      return;
    }
    if (!inView) return;
    const controls = animate(mv, value, {
      duration: 1.15,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, value, reducedMotion, mv]);

  return (
    <span ref={ref} className="tabular-nums">
      {reducedMotion ? value : display}
      {suffix}
    </span>
  );
}

export function HeroGlow() {
  const reducedMotion = useSafeReducedMotion();
  const heroRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  // Subtle opposing multi-plane floating parallax
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 28]);
  const topPillY = useTransform(scrollYProgress, [0, 1], [0, -26]);
  const bottomPillY = useTransform(scrollYProgress, [0, 1], [0, 22]);

  const repeatedMarquee = [...CORAL_MARQUEE, ...CORAL_MARQUEE, ...CORAL_MARQUEE];

  return (
    <div id="top" className="relative bg-coral">
      {/* Sun-washed Coral Hero */}
      <section
        ref={heroRef}
        aria-label="Solene Aesthetics Hero"
        className="solene-hero-gradient relative overflow-hidden pt-28 pb-14 sm:pt-32 sm:pb-16 lg:pt-36 lg:pb-20"
      >
        <div className="relative z-10 mx-auto max-w-[1160px] px-5 sm:px-8 lg:px-10">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Editorial Column */}
            <div className="lg:col-span-6">
              <motion.p
                initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-ink/70 sm:text-[11px]"
              >
                Personalised Aesthetics · Thoughtful Skincare
              </motion.p>

              <motion.h1
                initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="mt-4 text-[2.65rem] font-medium leading-[1.06] tracking-[-0.035em] text-ink sm:text-[3.5rem] lg:text-[3.75rem]"
              >
                Feel like yourself.
                <br />
                At your most refreshed.
              </motion.h1>

              <motion.p
                initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.55,
                  delay: 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="mt-5 max-w-[440px] text-[15px] leading-[1.6] text-ink/78 sm:text-base"
              >
                Modern aesthetic care, guided by experienced professionals and
                shaped around you. From skin-renewing facials to considered
                injectables, every visit begins with a conversation.
              </motion.p>

              {/* CTA Pair */}
              <motion.div
                initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.55,
                  delay: 0.18,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="mt-8 flex flex-wrap items-center gap-3"
              >
                <ScrollcraftMagnet strength={0.18} maxOffset={8}>
                  <Link
                    href="/funnel"
                    className="inline-flex items-center justify-center rounded-full bg-evergreen px-6 py-3 text-[13.5px] font-semibold tracking-[-0.01em] text-pure shadow-[0_14px_30px_-14px_rgba(6,35,31,0.55)] transition-colors hover:bg-evergreen-elevated"
                  >
                    Book a Consultation
                  </Link>
                </ScrollcraftMagnet>

                <a
                  href="#treatments"
                  className="inline-flex items-center justify-center rounded-full bg-pure px-6 py-3 text-[13.5px] font-semibold tracking-[-0.01em] text-ink shadow-[0_10px_24px_-12px_rgba(6,35,31,0.2)] transition-colors hover:bg-peach"
                >
                  Explore Treatments
                </a>
              </motion.div>

              {/* 3 Calm Check Notes */}
              <motion.ul
                initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: 0.25,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-[12px] font-medium text-ink/78"
              >
                {[
                  "Personalised plans",
                  "Qualified practitioners",
                  "A calm, private studio",
                ].map((note) => (
                  <li key={note} className="inline-flex items-center gap-1.5">
                    <span className="inline-flex h-4 w-4 items-center justify-center rounded-full border border-ink/30 text-ink">
                      <Check className="h-2.5 w-2.5 stroke-[2.6]" aria-hidden="true" />
                    </span>
                    {note}
                  </li>
                ))}
              </motion.ul>
            </div>

            {/* Right Portrait Column */}
            <div className="relative lg:col-span-6">
              <motion.div
                initial={reducedMotion ? false : { opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  duration: 0.7,
                  delay: 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative mx-auto max-w-[460px] lg:ml-auto lg:mr-0"
              >
                {/* Soft outer frame */}
                <div className="relative overflow-hidden rounded-[26px] border border-white/50 bg-white/15 p-1.5 shadow-[0_30px_70px_-28px_rgba(6,35,31,0.34)] backdrop-blur-[2px]">
                  <div className="relative aspect-[3/4] max-h-[540px] w-full overflow-hidden rounded-[21px] bg-peach/40">
                    <motion.img
                      src={MEDIA.heroGlow}
                      alt="Radiant East Asian skincare model representing calm natural medical aesthetics at Solene"
                      style={reducedMotion ? undefined : { y: portraitY }}
                      className="h-[106%] w-full object-cover object-top will-change-transform"
                    />
                  </div>
                </div>

                {/* Top-left floating frosted callout pill */}
                <motion.div
                  style={reducedMotion ? undefined : { y: topPillY }}
                  className="absolute -left-2 top-5 z-20 inline-flex max-w-[290px] items-center gap-2.5 rounded-full border border-white/80 bg-pure/90 px-3 py-2 shadow-[0_14px_34px_-14px_rgba(6,35,31,0.28)] backdrop-blur-md sm:-left-6 sm:top-6"
                >
                  <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-coral text-pure">
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span className="pr-1.5 text-[12px] font-medium text-ink">
                    Every visit begins with a conversation
                  </span>
                </motion.div>

                {/* Bottom-right floating frosted card */}
                <motion.div
                  style={reducedMotion ? undefined : { y: bottomPillY }}
                  className="absolute -bottom-3 right-2 z-20 max-w-[220px] rounded-[18px] border border-white/80 bg-pure/88 p-3.5 shadow-[0_18px_40px_-16px_rgba(6,35,31,0.3)] backdrop-blur-md sm:-right-3 sm:bottom-5 sm:p-4"
                >
                  <p className="text-[11px] font-medium text-coral">
                    Your first visit
                  </p>
                  <p className="mt-0.5 text-[14px] font-semibold tracking-[-0.015em] text-ink">
                    1:1 consultation
                  </p>
                  <p className="mt-1 text-[11px] leading-snug text-ink/68">
                    Complimentary, unhurried and with no obligation.
                  </p>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Coral Hairline Marquee Ribbon */}
      <div
        className="relative overflow-hidden border-y border-white/25 bg-coral py-4 sm:py-5"
        aria-label="Treatment specialties"
      >
        <div className="solene-marquee-track items-center gap-9 pr-9 sm:gap-12 sm:pr-12">
          {repeatedMarquee.map((label, idx) => (
            <span
              key={`${label}-${idx}`}
              className="inline-flex shrink-0 items-center gap-9 whitespace-nowrap text-[1.15rem] font-normal tracking-[-0.02em] text-pure/95 sm:gap-12 sm:text-[1.4rem]"
            >
              <span>{label}</span>
              <span className="text-[1rem] text-pure/70" aria-hidden="true">
                ✧
              </span>
            </span>
          ))}
        </div>
      </div>

      {/* Section 1 — About / Editorial Statement + 4 Hairline Stat Cells */}
      <section
        id="about"
        aria-labelledby="about-heading"
        className="relative scroll-mt-24 bg-coral pt-16 pb-12 sm:pt-24 sm:pb-16"
      >
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8 lg:px-10">
          <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-pure/80 sm:text-[11px]">
                Welcome to Solene
              </p>
              <h2
                id="about-heading"
                className="mt-3 text-[2.25rem] font-medium leading-[1.08] tracking-[-0.03em] text-pure sm:text-[2.9rem]"
              >
                A little more care.
                <br />
                A lot more you.
              </h2>
            </div>

            <div className="lg:col-span-5 lg:col-start-8 lg:pt-6">
              <p className="text-[14.5px] leading-[1.68] text-pure/90 sm:text-[15.5px]">
                At Solene, great aesthetic care starts with listening. We take
                time to understand your skin, your preferences and what feeling
                your best means to you. Then we create a thoughtful plan, never
                a one-size-fits-all routine.
              </p>
            </div>
          </div>

          {/* 4 Hairline-bordered Stat Cells */}
          <div className="mt-12 grid grid-cols-2 divide-x divide-y divide-white/25 overflow-hidden rounded-[6px] border border-white/25 sm:mt-14 lg:grid-cols-4 lg:divide-y-0">
            {ABOUT_STATS.map((stat) => (
              <div
                key={stat.label}
                className="px-5 py-7 sm:px-7 sm:py-9"
              >
                <p className="text-[2.5rem] font-normal leading-none tracking-[-0.035em] text-pure sm:text-[3.1rem]">
                  {"staticValue" in stat ? (
                    stat.staticValue
                  ) : (
                    <CountUpStat
                      value={stat.value}
                      suffix={stat.suffix}
                      reducedMotion={reducedMotion}
                    />
                  )}
                </p>
                <p className="mt-3.5 max-w-[190px] text-[12px] leading-[1.5] text-pure/82 sm:text-[12.5px]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
