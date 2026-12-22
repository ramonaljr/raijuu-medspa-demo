"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { ScrollcraftMagnet } from "@/components/premium/scrollcraft-primitives";
import { useSafeReducedMotion } from "@/components/premium/premium-shell";

/* Delicate thin botanical spirograph petal ring matching Elunora's closing canvas */
const PETAL_ANGLES = [0, 30, 60, 90, 120, 150];

function SpirographBotanical({
  side,
  progress,
  reducedMotion,
}: {
  side: "left" | "right";
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
  reducedMotion: boolean;
}) {
  const pathLength = useTransform(progress, [0, 0.85], [0.42, 1]);
  const rotate = useTransform(
    progress,
    [0, 1],
    side === "left" ? [-8, 12] : [8, -12]
  );

  return (
    <motion.svg
      viewBox="0 0 260 260"
      fill="none"
      aria-hidden="true"
      style={reducedMotion ? undefined : { rotate }}
      className={`pointer-events-none absolute top-1/2 h-[290px] w-[290px] -translate-y-1/2 text-white/24 sm:h-[360px] sm:w-[360px] ${
        side === "left"
          ? "-left-36 sm:-left-28"
          : "-right-36 sm:-right-28"
      }`}
    >
      <g transform="translate(130 130)">
        {PETAL_ANGLES.map((angle) => (
          <motion.ellipse
            key={angle}
            cx="0"
            cy="0"
            rx="108"
            ry="38"
            stroke="currentColor"
            strokeWidth="1"
            transform={`rotate(${angle})`}
            style={
              reducedMotion
                ? { pathLength: 1 }
                : { pathLength }
            }
          />
        ))}
        <motion.circle
          cx="0"
          cy="0"
          r="98"
          stroke="currentColor"
          strokeWidth="0.75"
          style={
            reducedMotion
              ? { pathLength: 1 }
              : { pathLength }
          }
        />
      </g>
    </motion.svg>
  );
}

export function ClosingSpirograph() {
  const reducedMotion = useSafeReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 92%", "end 55%"],
  });

  return (
    <section
      id="begin"
      ref={sectionRef}
      aria-labelledby="begin-heading"
      className="relative overflow-hidden bg-evergreen px-5 py-24 text-center text-pure sm:px-8 sm:py-32 lg:px-10"
    >
      {/* Bespoke Scrollcraft Signature: Scroll-drawn Botanical Spirograph Line Art */}
      <SpirographBotanical
        side="left"
        progress={scrollYProgress}
        reducedMotion={reducedMotion}
      />
      <SpirographBotanical
        side="right"
        progress={scrollYProgress}
        reducedMotion={reducedMotion}
      />

      <div className="relative z-10 mx-auto max-w-2xl">
        <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.16em] text-coral-light sm:text-[12px]">
          Begin With A Conversation
        </p>

        <h2
          id="begin-heading"
          className="mt-4 text-[2.1rem] font-normal leading-[1.12] tracking-[-0.03em] text-pure sm:text-[2.95rem]"
        >
          Your next chapter in skin confidence starts with a conversation.
        </h2>

        <p className="mx-auto mt-4 max-w-lg text-[14px] leading-[1.6] text-muted-inverse">
          Book a consultation and let&apos;s talk through what you&apos;re
          looking for, at your pace, with no pressure.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
          <ScrollcraftMagnet strength={0.18} maxOffset={8}>
            <Link
              href="/funnel"
              className="inline-flex items-center justify-center rounded-full bg-coral px-7 py-3 text-[13px] font-semibold text-pure shadow-[0_14px_30px_-12px_rgba(242,88,59,0.75)] transition-colors hover:bg-coral-hover"
            >
              Book Your Consultation
            </Link>
          </ScrollcraftMagnet>
        </div>
      </div>
    </section>
  );
}
