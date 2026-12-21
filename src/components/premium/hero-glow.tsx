"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import {
  ArrowRight,
  CalendarHeart,
  Check,
  MessageCircleHeart,
  Sparkles,
} from "lucide-react";
import { BRAND, MARQUEE_ITEMS, MEDIA } from "@/lib/solene-data";
import { ScrollcraftMagnet } from "@/components/premium/scrollcraft-primitives";
import {
  BlossomMark,
  useSafeReducedMotion,
} from "@/components/premium/premium-shell";

export function HeroGlow() {
  const reducedMotion = useSafeReducedMotion();
  const heroRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  // Opposing multi-plane parallax choreography
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 42]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 1.05]);
  const topCardY = useTransform(scrollYProgress, [0, 1], [0, -34]);
  const bottomCardY = useTransform(scrollYProgress, [0, 1], [0, 28]);
  const glowOrbY = useTransform(scrollYProgress, [0, 1], [0, 64]);

  const repeatedMarquee = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <section
      id="top"
      ref={heroRef}
      aria-label="Solene Aesthetics Hero"
      className="solene-hero-gradient relative overflow-hidden"
    >
      {/* Subtle luminous radial glow depth plane */}
      <motion.div
        aria-hidden="true"
        style={reducedMotion ? undefined : { y: glowOrbY }}
        className="pointer-events-none absolute -right-24 -top-20 h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(255,244,238,0.52)_0%,rgba(251,214,200,0.08)_62%,transparent_75%)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 bottom-10 h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle,rgba(238,95,62,0.35)_0%,transparent_70%)] blur-3xl"
      />

      {/* Main Hero Canvas */}
      <div className="relative z-10 mx-auto flex max-w-7xl flex-col justify-between px-5 pt-28 pb-12 sm:px-8 sm:pt-32 sm:pb-16 lg:min-h-[calc(100svh-56px)] lg:px-10 lg:pt-36 lg:pb-16">
        <div className="my-auto grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6 xl:col-span-6">
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/18 px-3.5 py-1.5 backdrop-blur-sm"
            >
              <BlossomMark
                className="h-3.5 w-3.5 shrink-0"
                petalColor="#FFFFFF"
                coreColor="#0A241E"
              />
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-pure sm:text-[11px]">
                Personalised Aesthetics · Thoughtful Skincare
              </span>
            </motion.div>

            <motion.h1
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.65,
                delay: 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-6 text-[2.85rem] font-semibold leading-[1.03] tracking-[-0.035em] text-pure sm:text-6xl xl:text-[4.25rem]"
            >
              Feel like yourself.{" "}
              <em className="block font-serif text-[1.08em] font-normal italic leading-[1.02] tracking-[-0.015em] text-peach">
                At your most refreshed.
              </em>
            </motion.h1>

            <motion.p
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.14,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-5 max-w-xl text-base leading-relaxed text-pure/92 sm:text-lg"
            >
              MD-led medical aesthetics, regenerative skin health, and serene
              clinical rituals in Scottsdale &amp; Austin — natural balance,
              transparent plans, and zero rushed visits.
            </motion.p>

            {/* Primary CTA Pair */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.22,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <ScrollcraftMagnet strength={0.2} maxOffset={9}>
                <Link
                  href="/funnel"
                  className="inline-flex items-center gap-2 rounded-full bg-evergreen px-6 py-3.5 text-sm font-semibold tracking-[-0.01em] text-pure shadow-[0_18px_36px_-14px_rgba(10,36,30,0.58)] transition-colors hover:bg-evergreen-elevated sm:px-7"
                >
                  Book a Consultation
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </ScrollcraftMagnet>

              <a
                href="#treatments"
                className="inline-flex items-center gap-2 rounded-full border border-white/80 bg-pure px-6 py-3.5 text-sm font-semibold tracking-[-0.01em] text-evergreen shadow-[0_12px_28px_-14px_rgba(10,36,30,0.28)] transition-colors hover:bg-peach"
              >
                Explore Treatments
              </a>
            </motion.div>

            {/* 3 Crisp Highlights */}
            <motion.ul
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.55,
                delay: 0.3,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-8 flex flex-wrap gap-x-6 gap-y-2.5 text-xs font-medium text-pure sm:text-[13px]"
            >
              {BRAND.highlights.map((item) => (
                <li key={item} className="inline-flex items-center gap-2">
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-evergreen/20 text-pure">
                    <Check className="h-3 w-3 stroke-[2.5]" aria-hidden="true" />
                  </span>
                  {item}
                </li>
              ))}
            </motion.ul>
          </div>

          {/* Right Column: Rounded Portrait Frame + Opposing Parallax Frosted Cards */}
          <div className="relative lg:col-span-6 xl:col-span-6">
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                duration: 0.75,
                delay: 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative mx-auto max-w-[540px] lg:ml-auto lg:mr-0"
            >
              {/* Soft outer halo frame */}
              <div className="relative overflow-hidden rounded-[34px] border border-white/45 bg-peach/30 p-2 shadow-[0_32px_80px_-28px_rgba(10,36,30,0.42)] backdrop-blur-sm sm:p-2.5">
                <div className="relative aspect-[4/4.35] overflow-hidden rounded-[26px] bg-evergreen/10 sm:aspect-[4/4.2]">
                  <motion.img
                    src={MEDIA.heroGlow}
                    alt="Radiant sunlit skincare portrait reflecting Solene Aesthetics natural refreshed care"
                    style={
                      reducedMotion
                        ? undefined
                        : { y: portraitY, scale: portraitScale }
                    }
                    className="h-full w-full object-cover object-center will-change-transform"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-evergreen/28 via-transparent to-transparent"
                  />

                  {/* Subtle top-right rating chip inside image */}
                  <div className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/60 bg-pure/90 px-3 py-1.5 text-[11px] font-semibold text-evergreen shadow-sm backdrop-blur-md">
                    <Sparkles
                      className="h-3.5 w-3.5 text-coral"
                      aria-hidden="true"
                    />
                    {BRAND.rating} · {BRAND.reviewCount}+ Reviews
                  </div>
                </div>
              </div>

              {/* Floating Frosted Card — Top Left */}
              <motion.div
                style={reducedMotion ? undefined : { y: topCardY }}
                className="relative z-20 -mt-6 ml-2 max-w-[260px] rounded-[20px] border border-white/70 bg-pure/92 p-3.5 shadow-[0_20px_44px_-18px_rgba(10,36,30,0.3)] backdrop-blur-md sm:absolute sm:-left-8 sm:top-10 sm:mt-0 sm:ml-0 sm:max-w-[250px] sm:p-4"
              >
                <div className="flex items-start gap-3">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-peach text-coral">
                    <MessageCircleHeart
                      className="h-4.5 w-4.5"
                      aria-hidden="true"
                    />
                  </span>
                  <div>
                    <p className="text-xs font-semibold leading-snug text-evergreen sm:text-[13px]">
                      Every visit begins with a conversation
                    </p>
                    <p className="mt-1 text-[11px] leading-relaxed text-muted-ink">
                      Honest pacing, VISIA 3D baseline &amp; zero pushy upsells.
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Floating Frosted Card — Bottom Right */}
              <motion.div
                style={reducedMotion ? undefined : { y: bottomCardY }}
                className="relative z-20 mt-3 ml-auto mr-2 max-w-[270px] rounded-[20px] border border-white/75 bg-pure/94 p-3.5 shadow-[0_24px_48px_-18px_rgba(10,36,30,0.34)] backdrop-blur-md sm:absolute sm:-bottom-5 sm:-right-4 sm:mt-0 sm:mr-0 sm:max-w-[264px] sm:p-4"
              >
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-evergreen text-peach">
                    <CalendarHeart className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-coral">
                      Your first visit
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-evergreen">
                      1:1 Consultation · 35 min
                    </p>
                    <p className="text-[11px] text-muted-ink">
                      {BRAND.availability} · {BRAND.city}
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom Edge: Smooth White Treatment Category Marquee Strip */}
      <div
        className="relative z-10 overflow-hidden border-y border-line bg-pure py-3.5 sm:py-4"
        aria-label="Treatment specialties"
      >
        <div className="solene-marquee-track items-center gap-8 pr-8 sm:gap-12 sm:pr-12">
          {repeatedMarquee.map((label, idx) => (
            <span
              key={`${label}-${idx}`}
              className="inline-flex shrink-0 items-center gap-8 whitespace-nowrap text-xs font-semibold uppercase tracking-[0.16em] text-evergreen sm:gap-12 sm:text-[13px]"
            >
              <span>{label}</span>
              <span
                className="text-sm text-coral"
                aria-hidden="true"
              >
                ✦
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
