"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
} from "motion/react";
import { Menu, X } from "lucide-react";
import { SoleneLogo } from "@/components/solene-logo";
import { BRAND } from "@/lib/solene-data";
import { useSafeReducedMotion } from "@/components/premium/premium-shell";

const NAV_ITEMS = [
  { id: "treatments", label: "Treatments" },
  { id: "results", label: "Results" },
  { id: "about", label: "About" },
  { id: "team", label: "Our Team" },
  { id: "pricing", label: "Pricing" },
  { id: "faq", label: "FAQs" },
  { id: "contact", label: "Contact" },
] as const;

export function PremiumNav() {
  const reducedMotion = useSafeReducedMotion();
  const [activeId, setActiveId] = useState<string>("");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
      if (window.scrollY < 160) setActiveId("");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) =>
      document.getElementById(item.id)
    ).filter((el): el is HTMLElement => Boolean(el));

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-22% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <>
      {/* 2px coral scroll progress hairline */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-coral"
        style={{
          scaleX: reducedMotion ? scrollYProgress : smoothProgress,
        }}
      />

      <header className="pointer-events-none fixed inset-x-0 top-3.5 z-40 flex justify-center px-3.5 sm:top-5 sm:px-6">
        <div
          className={`pointer-events-auto flex w-full max-w-[1120px] items-center justify-between gap-4 rounded-full border bg-pure/95 px-3 py-2 backdrop-blur-md transition-all duration-300 sm:px-4 ${
            scrolled
              ? "border-line shadow-[0_16px_40px_-16px_rgba(6,35,31,0.22)]"
              : "border-white/80 shadow-[0_10px_30px_-12px_rgba(6,35,31,0.14)]"
          }`}
        >
          {/* Left: Blossom emblem + SOLENE */}
          <a
            href="#top"
            className="shrink-0 rounded-full py-0.5 pl-1 pr-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral"
            aria-label={`${BRAND.name} home`}
          >
            <SoleneLogo tone="dark" />
          </a>

          {/* Center: 7 calm links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setActiveId(item.id)}
                  className={`relative rounded-full px-3 py-1.5 text-[12.5px] font-medium tracking-[-0.01em] whitespace-nowrap transition-colors ${
                    isActive
                      ? "text-evergreen"
                      : "text-ink/72 hover:text-evergreen"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="solene-nav-pill"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 34,
                      }}
                      className="absolute inset-0 rounded-full bg-peach/80"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Right: Coral CTA Pill + Mobile Toggle */}
          <div className="flex items-center gap-2">
            <Link
              href="/funnel"
              className="hidden items-center justify-center rounded-full bg-coral px-5 py-2.5 text-[12.5px] font-semibold tracking-[-0.01em] whitespace-nowrap text-pure shadow-[0_8px_20px_-8px_rgba(242,88,59,0.7)] transition-colors hover:bg-coral-hover sm:inline-flex"
            >
              Book a Visit
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="solene-mobile-nav"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-surface text-evergreen transition-colors hover:bg-peach lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="solene-mobile-nav"
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-3.5 top-20 z-40 rounded-[26px] border border-line bg-pure/98 p-5 shadow-[0_28px_70px_-20px_rgba(6,35,31,0.3)] backdrop-blur-lg lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => {
                    setActiveId(item.id);
                    setMobileOpen(false);
                  }}
                  className={`flex items-center justify-between rounded-2xl px-4 py-2.5 text-sm font-medium transition-colors ${
                    activeId === item.id
                      ? "bg-peach text-evergreen"
                      : "text-ink hover:bg-surface"
                  }`}
                >
                  {item.label}
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      activeId === item.id ? "bg-coral" : "bg-line-strong"
                    }`}
                    aria-hidden="true"
                  />
                </a>
              ))}
            </nav>

            <div className="mt-4 flex flex-col gap-2.5 border-t border-line pt-4">
              <Link
                href="/funnel"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center rounded-full bg-coral px-5 py-3 text-sm font-semibold text-pure transition-colors hover:bg-coral-hover"
              >
                Book a Visit
              </Link>
              <a
                href={BRAND.phoneHref}
                className="text-center font-mono text-xs text-muted-ink hover:text-evergreen"
              >
                {BRAND.phone} · {BRAND.hours}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
