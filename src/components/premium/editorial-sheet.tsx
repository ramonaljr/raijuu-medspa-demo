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
  Clock,
  FileText,
  Heart,
  Home,
  Mail,
  MapPin,
  Minus,
  Phone,
  Plus,
  ShieldCheck,
  Tag,
} from "lucide-react";
import {
  BRAND,
  FAQS,
  GUEST_REVIEWS,
  MEDIA,
  POPULAR_PRICES,
  PRACTITIONERS,
} from "@/lib/solene-data";
import {
  BlossomMark,
  useSafeReducedMotion,
} from "@/components/premium/premium-shell";

const ASSURANCE_ITEMS = [
  { icon: ShieldCheck, label: "Qualified practitioners" },
  { icon: FileText, label: "Personalised plans" },
  { icon: Home, label: "Private treatment rooms" },
  { icon: Tag, label: "Clear starting prices" },
  { icon: Heart, label: "Aftercare follow-up" },
] as const;

const MOSAIC = {
  hidden: {},
  shown: { transition: { staggerChildren: 0.055 } },
};
const TILE = {
  hidden: { opacity: 0, scale: 0.86 },
  shown: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function EditorialSheet() {
  const reducedMotion = useSafeReducedMotion();
  const mosaicRef = useRef<HTMLDivElement | null>(null);
  const [isVipPricing, setIsVipPricing] = useState(false);
  const [showTeamBios, setShowTeamBios] = useState(false);
  const [openFaqId, setOpenFaqId] = useState<string>("");
  const [expandAllFaqs, setExpandAllFaqs] = useState(false);

  const { scrollYProgress } = useScroll({
    target: mosaicRef,
    offset: ["start end", "end start"],
  });

  // Gentle counter-parallax on the two dark evergreen role pills (anchored cleanly off-face)
  const topPillX = useTransform(scrollYProgress, [0, 1], [-5, 4]);
  const topPillY = useTransform(scrollYProgress, [0, 1], [6, -6]);
  const botPillX = useTransform(scrollYProgress, [0, 1], [5, -4]);
  const botPillY = useTransform(scrollYProgress, [0, 1], [-6, 6]);

  const [claire, maya, elena] = PRACTITIONERS;
  const visibleReviews = GUEST_REVIEWS.slice(0, 3);
  const visibleFaqs = expandAllFaqs ? FAQS : FAQS.slice(0, 4);

  return (
    <div className="bg-evergreen px-3 py-2 sm:px-5 lg:px-6">
      {/* SECOND GIANT ROUNDED WHITE EDITORIAL SHEET resting on Deep Evergreen #06231F */}
      <div className="mx-auto max-w-[1320px] rounded-[28px] bg-pure px-6 py-16 shadow-[0_32px_90px_-36px_rgba(0,0,0,0.45)] sm:rounded-[36px] sm:px-10 sm:py-24 lg:px-16">
        <div className="mx-auto max-w-[1060px] space-y-24 sm:space-y-28">
          {/* -------------------------------------------------------------- */}
          {/* Section 5 — Experienced hands. A thoughtful approach.          */}
          {/* -------------------------------------------------------------- */}
          <section
            id="team"
            aria-labelledby="team-heading"
            className="scroll-mt-24 text-center"
          >
            <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.16em] text-coral sm:text-[12px]">
              Meet Your Practitioners
            </p>
            <h2
              id="team-heading"
              className="mt-3 text-[2.15rem] font-medium leading-[1.1] tracking-[-0.03em] text-ink sm:text-[2.75rem]"
            >
              Experienced hands. A
              <br />
              thoughtful approach.
            </h2>
            <p className="mx-auto mt-3.5 max-w-[490px] text-[14px] leading-[1.6] text-muted-ink">
              Get to know the people behind your care. Our team combines
              professional training, a careful eye for detail and a genuine
              commitment to helping you make informed choices.
            </p>

            {/* Signature 5x3 Soft Blush Checkerboard Mosaic */}
            <div
              ref={mosaicRef}
              className="relative mx-auto mt-11 max-w-[680px]"
            >
              <motion.div
                variants={MOSAIC}
                initial="hidden"
                whileInView="shown"
                viewport={{ once: true, amount: 0.3 }}
                className="grid grid-cols-3 gap-2.5 sm:grid-cols-5 sm:gap-3">
                {/* ROW 1 */}
                <motion.div variants={TILE} className="hidden aspect-square rounded-[18px] bg-surface sm:block" aria-hidden="true" />
                <motion.div variants={TILE} className="aspect-square rounded-[18px] bg-surface" aria-hidden="true" />
                {/* Top Center: Dr. Claire Bennett */}
                <motion.div variants={TILE} className="relative aspect-square">
                  <button
                    type="button"
                    onClick={() => setShowTeamBios((prev) => !prev)}
                    aria-label={claire ? `${claire.name}, ${claire.role}` : "Medical Director"}
                    className="group relative h-full w-full overflow-hidden rounded-[18px] bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral"
                  >
                    <img
                      src={MEDIA.practitioner1}
                      alt={claire ? `${claire.name}, ${claire.role}` : "Medical Director"}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.05]"
                    />
                  </button>
                  {/* Floating dark evergreen pill tag — anchored left over blush tile */}
                  <motion.span
                    style={
                      reducedMotion
                        ? undefined
                        : { x: topPillX, y: topPillY }
                    }
                    className="pointer-events-none absolute right-[calc(100%-10px)] top-1/2 z-20 hidden -translate-y-1/2 whitespace-nowrap rounded-full bg-evergreen px-3.5 py-1.5 text-[12px] font-medium text-pure shadow-[0_12px_28px_-10px_rgba(6,35,31,0.5)] sm:inline-flex"
                  >
                    Medical Director
                  </motion.span>
                </motion.div>
                <motion.div variants={TILE} className="aspect-square rounded-[18px] bg-surface" aria-hidden="true" />
                <motion.div variants={TILE} className="hidden aspect-square rounded-[18px] bg-surface sm:block" aria-hidden="true" />

                {/* ROW 2 */}
                <motion.div variants={TILE} className="hidden aspect-square rounded-[18px] bg-surface sm:block" aria-hidden="true" />
                {/* Middle Left: Maya Laurent */}
                <button
                  type="button"
                  onClick={() => setShowTeamBios((prev) => !prev)}
                  aria-label={maya ? `${maya.name}, ${maya.role}` : "Lead Aesthetic NP"}
                  className="group relative aspect-square overflow-hidden rounded-[18px] bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral"
                >
                  <img
                    src={MEDIA.practitioner2}
                    alt={maya ? `${maya.name}, ${maya.role}` : "Lead Aesthetic Nurse Practitioner"}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.05]"
                  />
                </button>
                {/* Center: Deep Evergreen #06231F Coral Blossom Tile */}
                <motion.div variants={TILE} className="flex aspect-square items-center justify-center rounded-[18px] bg-evergreen shadow-[0_18px_40px_-18px_rgba(6,35,31,0.55)]">
                  <BlossomMark
                    className="h-11 w-11 sm:h-13 sm:w-13"
                    petalColor="#F2583B"
                    coreColor="#FCEAE2"
                  />
                </motion.div>
                {/* Middle Right: Clinical suite / aesthetic practitioner */}
                <button
                  type="button"
                  onClick={() => setShowTeamBios((prev) => !prev)}
                  aria-label="Solene treatment suite"
                  className="group relative aspect-square overflow-hidden rounded-[18px] bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral"
                >
                  <img
                    src={MEDIA.treatFacial}
                    alt="Calm Solene Aesthetics clinical facial care"
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                  />
                </button>
                <motion.div variants={TILE} className="hidden aspect-square rounded-[18px] bg-surface sm:block" aria-hidden="true" />

                {/* ROW 3 */}
                <motion.div variants={TILE} className="hidden aspect-square rounded-[18px] bg-surface sm:block" aria-hidden="true" />
                <motion.div variants={TILE} className="aspect-square rounded-[18px] bg-surface" aria-hidden="true" />
                {/* Bottom Center: Elena Chen */}
                <motion.div variants={TILE} className="relative aspect-square">
                  <button
                    type="button"
                    onClick={() => setShowTeamBios((prev) => !prev)}
                    aria-label={elena ? `${elena.name}, ${elena.role}` : "Lead Aesthetician"}
                    className="group relative h-full w-full overflow-hidden rounded-[18px] bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral"
                  >
                    <img
                      src={MEDIA.practitioner3}
                      alt={elena ? `${elena.name}, ${elena.role}` : "Lead Aesthetician"}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.05]"
                    />
                  </button>
                  {/* Floating dark evergreen pill tag — anchored right over blush tile */}
                  <motion.span
                    style={
                      reducedMotion
                        ? undefined
                        : { x: botPillX, y: botPillY }
                    }
                    className="pointer-events-none absolute left-[calc(100%-10px)] top-1/2 z-20 hidden -translate-y-1/2 whitespace-nowrap rounded-full bg-evergreen px-3.5 py-1.5 text-[12px] font-medium text-pure shadow-[0_12px_28px_-10px_rgba(6,35,31,0.5)] sm:inline-flex"
                  >
                    Lead Aesthetician
                  </motion.span>
                </motion.div>
                <motion.div variants={TILE} className="aspect-square rounded-[18px] bg-surface" aria-hidden="true" />
                <motion.div variants={TILE} className="hidden aspect-square rounded-[18px] bg-surface sm:block" aria-hidden="true" />
              </motion.div>

              {/* Mobile role chips */}
              <div className="mt-4 flex justify-center gap-2 sm:hidden">
                <span className="rounded-full bg-evergreen px-3 py-1 text-[12px] font-medium text-pure">
                  Medical Director
                </span>
                <span className="rounded-full bg-evergreen px-3 py-1 text-[12px] font-medium text-pure">
                  Lead Aesthetician
                </span>
              </div>
            </div>

            <div className="mt-8 flex justify-center">
              <button
                type="button"
                onClick={() => setShowTeamBios((prev) => !prev)}
                className="inline-flex items-center justify-center rounded-full bg-evergreen px-6 py-2.5 text-[12.5px] font-semibold text-pure transition-colors hover:bg-evergreen-elevated"
              >
                {showTeamBios ? "Hide Team Bios" : "Meet the Team"}
              </button>
            </div>

            {/* Expandable Practitioner Bio Drawer */}
            <AnimatePresence initial={false}>
              {showTeamBios && (
                <motion.div
                  initial={reducedMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={reducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="mt-8 grid gap-4 text-left md:grid-cols-3">
                    {PRACTITIONERS.map((p) => (
                      <article
                        key={p.id}
                        className="rounded-[20px] border border-line bg-surface p-5"
                      >
                        <div className="flex items-center gap-3">
                          <img
                            src={p.image}
                            alt={p.name}
                            className="h-12 w-12 rounded-full object-cover object-top"
                          />
                          <div>
                            <h3 className="text-[14.5px] font-semibold text-ink">
                              {p.name}
                            </h3>
                            <p className="text-[12px] font-medium text-coral">
                              {p.credentials} · {p.location}
                            </p>
                          </div>
                        </div>
                        <p className="mt-3 text-[12.5px] leading-[1.55] text-muted-ink">
                          {p.bio}
                        </p>
                        <p className="mt-2.5 font-mono text-[12px] text-ink/60">
                          {p.education}
                        </p>
                      </article>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </section>

          {/* -------------------------------------------------------------- */}
          {/* Section 6 — Know what to expect. (Pricing + Assurance Strip)   */}
          {/* -------------------------------------------------------------- */}
          <section
            id="pricing"
            aria-labelledby="pricing-heading"
            className="scroll-mt-24"
          >
            <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left Sticky Column */}
              <div className="lg:col-span-5 lg:sticky lg:top-28">
                <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.16em] text-coral sm:text-[12px]">
                  Clear From The Start
                </p>
                <h2
                  id="pricing-heading"
                  className="mt-3 text-[2.2rem] font-medium leading-[1.08] tracking-[-0.03em] text-ink sm:text-[2.75rem]"
                >
                  Know what
                  <br />
                  to expect.
                </h2>
                <p className="mt-4 max-w-[360px] text-[14px] leading-[1.65] text-muted-ink">
                  We believe good care includes clear information. Explore
                  starting prices and ask us about the options that may be
                  appropriate for you. A consultation is the best way to receive
                  a personalised recommendation.
                </p>

                <div className="mt-6">
                  <Link
                    href="/funnel"
                    className="inline-flex items-center justify-center rounded-full bg-coral px-6 py-2.5 text-[12.5px] font-semibold text-pure shadow-[0_10px_24px_-10px_rgba(242,88,59,0.65)] transition-colors hover:bg-coral-hover"
                  >
                    View Pricing
                  </Link>
                </div>
              </div>

              {/* Right: Blush Popular Starting Prices Ledger + Standard/VIP Toggle */}
              <div className="lg:col-span-7">
                <div className="rounded-[22px] border border-[#F0DDD4] bg-surface p-6 sm:p-8">
                  <div className="flex flex-col gap-3 border-b border-line pb-5 sm:flex-row sm:items-center sm:justify-between">
                    <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.14em] text-coral">
                      Popular Starting Prices
                    </p>

                    {/* Animated Standard vs VIP Glow Member (-15%) Toggle */}
                    <div
                      role="group"
                      aria-label="Pricing tier toggle"
                      className="inline-flex w-fit items-center rounded-full border border-line bg-pure p-1"
                    >
                      {[
                        { id: false, label: "Standard" },
                        { id: true, label: "VIP Glow (-15%)" },
                      ].map((opt) => {
                        const active = isVipPricing === opt.id;
                        return (
                          <button
                            key={String(opt.id)}
                            type="button"
                            onClick={() => setIsVipPricing(opt.id)}
                            aria-pressed={active}
                            className={`relative rounded-full px-3 py-1 text-[12px] font-semibold transition-colors ${
                              active ? "text-pure" : "text-muted-ink hover:text-ink"
                            }`}
                          >
                            {active && (
                              <motion.span
                                layoutId="solene-pricing-tier"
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
                  </div>

                  <ul className="divide-y divide-line">
                    {POPULAR_PRICES.map((item) => {
                      const amount = isVipPricing
                        ? item.vipPrice
                        : item.standardPrice;
                      return (
                        <li
                          key={item.id}
                          className="group relative isolate flex items-center justify-between gap-4 py-4"
                        >
                          <span
                            aria-hidden="true"
                            className="absolute -inset-x-3 inset-y-0 -z-10 origin-left scale-x-0 rounded-[12px] bg-coral transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100 motion-reduce:transition-none"
                          />
                          <div>
                            <p className="text-[13.5px] font-semibold text-ink sm:text-[14px]">
                              {item.name}
                            </p>
                            <p className="mt-0.5 text-[12px] text-muted-ink transition-colors group-hover:text-ink">
                              {item.category}
                            </p>
                          </div>

                          <div className="text-right">
                            <AnimatePresence mode="wait" initial={false}>
                              <motion.span
                                key={`${item.id}-${isVipPricing ? "vip" : "std"}`}
                                initial={
                                  reducedMotion
                                    ? false
                                    : { opacity: 0, y: 4 }
                                }
                                animate={{ opacity: 1, y: 0 }}
                                exit={
                                  reducedMotion
                                    ? undefined
                                    : { opacity: 0, y: -4 }
                                }
                                transition={{ duration: 0.16 }}
                                className={`inline-block text-[13.5px] font-semibold tabular-nums ${
                                  isVipPricing
                                    ? "text-coral group-hover:text-ink"
                                    : "text-ink"
                                }`}
                              >
                                From ${amount}
                                {item.unit ? ` ${item.unit}` : ""}
                              </motion.span>
                            </AnimatePresence>
                          </div>
                        </li>
                      );
                    })}
                  </ul>

                  <p className="mt-2 border-t border-line pt-4 text-[12px] text-muted-ink">
                    {isVipPricing
                      ? "VIP Glow Member rate reflects 15% preferred member savings. Final pricing is always confirmed after assessment."
                      : "Final pricing is always confirmed after assessment and before treatment."}
                  </p>
                </div>
              </div>
            </div>

            {/* 5-Item Calm Assurance Pill Strip */}
            <div className="mt-14 grid grid-cols-2 divide-y divide-line overflow-hidden rounded-[16px] border border-line bg-pure shadow-[0_10px_28px_-20px_rgba(6,35,31,0.16)] sm:grid-cols-3 lg:grid-cols-5 lg:divide-x lg:divide-y-0">
              {ASSURANCE_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex items-center justify-center gap-2.5 px-4 py-4 text-center sm:py-5"
                  >
                    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-peach text-coral">
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span className="text-[12px] font-medium text-ink/85">
                      {item.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </section>

          {/* -------------------------------------------------------------- */}
          {/* Section 7 — A good experience is personal. (3 Review Cards)    */}
          {/* -------------------------------------------------------------- */}
          <section
            id="reviews"
            aria-labelledby="reviews-heading"
            className="scroll-mt-24"
          >
            <div className="text-center">
              <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.16em] text-coral sm:text-[12px]">
                Kind Words
              </p>
              <h2
                id="reviews-heading"
                className="mt-3 text-[2.15rem] font-medium leading-[1.1] tracking-[-0.03em] text-ink sm:text-[2.7rem]"
              >
                A good experience is personal.
              </h2>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {visibleReviews.map((review) => (
                <article
                  key={review.id}
                  className="flex h-full flex-col justify-between rounded-[20px] border border-[#F0DDD4] bg-surface p-6 sm:p-7"
                >
                  <div>
                    <span
                      aria-hidden="true"
                      className="font-serif text-[2.75rem] leading-none text-coral/55"
                    >
                      &ldquo;
                    </span>
                    <p className="mt-1 text-[13.5px] leading-[1.68] text-ink/88 sm:text-[14px]">
                      {review.quote}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-line pt-4">
                    <p className="text-[12.5px] font-semibold text-ink">
                      {review.name}
                    </p>
                    <p className="mt-0.5 text-[12px] text-muted-ink">
                      {review.treatment}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* -------------------------------------------------------------- */}
          {/* Section 8 — A few things you may be wondering. (FAQ Accordion) */}
          {/* -------------------------------------------------------------- */}
          <section
            id="faq"
            aria-labelledby="faq-heading"
            className="scroll-mt-24"
          >
            <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-5">
                <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.16em] text-coral sm:text-[12px]">
                  Good To Know
                </p>
                <h2
                  id="faq-heading"
                  className="mt-3 text-[2.2rem] font-medium leading-[1.08] tracking-[-0.03em] text-ink sm:text-[2.7rem]"
                >
                  A few things
                  <br />
                  you may be
                  <br />
                  wondering.
                </h2>
                <p className="mt-4 max-w-[340px] text-[13.5px] leading-[1.65] text-muted-ink">
                  Not sure where to begin? We&apos;ve answered common questions
                  about consultations, treatment planning, preparation and
                  aftercare.
                </p>

                <button
                  type="button"
                  onClick={() => setExpandAllFaqs((prev) => !prev)}
                  className="mt-6 inline-flex items-center justify-center rounded-full border border-ink/25 px-5 py-2 text-[12px] font-semibold text-ink transition-colors hover:border-coral hover:text-coral"
                >
                  {expandAllFaqs ? "Show Fewer FAQs" : "Read All FAQs"}
                </button>
              </div>

              <div className="space-y-3 lg:col-span-7">
                {visibleFaqs.map((item) => {
                  const isOpen = openFaqId === item.id;
                  return (
                    <div
                      key={item.id}
                      className={`rounded-[16px] border transition-colors ${
                        isOpen
                          ? "border-coral/35 bg-peach/50"
                          : "border-[#F0DDD4] bg-surface hover:border-line-strong"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setOpenFaqId((prev) =>
                            prev === item.id ? "" : item.id
                          )
                        }
                        aria-expanded={isOpen}
                        aria-controls={`faq-panel-${item.id}`}
                        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6"
                      >
                        <span className="text-[13.5px] font-semibold text-ink sm:text-[14px]">
                          {item.question}
                        </span>
                        <span
                          className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-colors ${
                            isOpen
                              ? "bg-coral text-pure"
                              : "bg-pure text-ink/70"
                          }`}
                        >
                          {isOpen ? (
                            <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                          ) : (
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                        </span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            id={`faq-panel-${item.id}`}
                            initial={
                              reducedMotion
                                ? { opacity: 1 }
                                : { height: 0, opacity: 0 }
                            }
                            animate={{ height: "auto", opacity: 1 }}
                            exit={
                              reducedMotion
                                ? { opacity: 0 }
                                : { height: 0, opacity: 0 }
                            }
                            transition={{
                              duration: 0.22,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            className="overflow-hidden"
                          >
                            <p className="px-5 pb-4 text-[13px] leading-[1.65] text-ink/78 sm:px-6 sm:pb-5">
                              {item.answer}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* -------------------------------------------------------------- */}
          {/* Section 9 — Your time, thoughtfully spent. (Visit + 4 Cards)   */}
          {/* -------------------------------------------------------------- */}
          <section
            id="contact"
            aria-labelledby="contact-heading"
            className="scroll-mt-24"
          >
            <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-5">
                <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.16em] text-coral sm:text-[12px]">
                  Come By Solene
                </p>
                <h2
                  id="contact-heading"
                  className="mt-3 text-[2.2rem] font-medium leading-[1.08] tracking-[-0.03em] text-ink sm:text-[2.7rem]"
                >
                  Your time,
                  <br />
                  thoughtfully spent.
                </h2>
                <p className="mt-4 max-w-[360px] text-[13.5px] leading-[1.65] text-muted-ink">
                  Find our studio, check opening hours or get in touch with our
                  team. We look forward to welcoming you.
                </p>
                <Link
                  href="/funnel"
                  className="mt-6 inline-flex items-center justify-center rounded-full bg-coral px-6 py-2.5 text-[12.5px] font-semibold text-pure shadow-[0_10px_24px_-10px_rgba(242,88,59,0.65)] transition-colors hover:bg-coral-hover"
                >
                  Get in Touch
                </Link>
              </div>

              <div className="lg:col-span-7">
                <div className="overflow-hidden rounded-[22px] bg-surface shadow-[0_20px_50px_-28px_rgba(6,35,31,0.22)]">
                  <img
                    src={MEDIA.studioSuite}
                    alt="Solene Aesthetics sunlit calm studio sanctuary"
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* 4 Coral-Icon Info Cards */}
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  icon: MapPin,
                  label: "Visit the Studio",
                  value: "7140 E. Camelback Rd, Suite 180",
                  sub: "Scottsdale, AZ 85251",
                },
                {
                  icon: Phone,
                  label: "Call Us",
                  value: BRAND.phone,
                  sub: "Tuesday to Saturday",
                },
                {
                  icon: Mail,
                  label: "Email",
                  value: BRAND.email,
                  sub: "We reply within one business day",
                },
                {
                  icon: Clock,
                  label: "Opening Hours",
                  value: "Tue–Sat, 9 AM–6 PM",
                  sub: "Closed Sunday and Monday",
                },
              ].map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.label}
                    className="rounded-[18px] border border-[#F0DDD4] bg-surface p-5"
                  >
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-[9px] bg-coral text-pure shadow-sm">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <p className="mt-4 font-mono text-[12px] font-semibold uppercase tracking-[0.14em] text-coral">
                      {card.label}
                    </p>
                    <p className="mt-1 text-[12px] font-semibold leading-snug tracking-[-0.015em] text-ink">
                      {card.value}
                    </p>
                    <p className="mt-1 text-[12px] leading-snug text-muted-ink">
                      {card.sub}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
