"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  Clock,
  MapPin,
  Minus,
  Phone,
  Plus,
  Sparkles,
  Star,
} from "lucide-react";
import {
  BRAND,
  FAQS,
  GUEST_REVIEWS,
  MEDIA,
} from "@/lib/solene-data";
import {
  ScrollcraftMagnet,
  ScrollcraftSpotlightCard,
} from "@/components/premium/scrollcraft-primitives";
import {
  BlossomMark,
  useSafeReducedMotion,
} from "@/components/premium/premium-shell";

export function ReviewsVisit() {
  const reducedMotion = useSafeReducedMotion();
  const [openFaqId, setOpenFaqId] = useState<string>(FAQS[0]?.id ?? "");

  return (
    <>
      {/* Guest Reviews */}
      <section
        id="reviews"
        aria-labelledby="reviews-heading"
        className="scroll-mt-20 border-t border-line bg-stone py-20 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-pure px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-coral">
                <Star className="h-3 w-3 fill-coral text-coral" aria-hidden="true" />
                Verified Guest Stories
              </span>
              <h2
                id="reviews-heading"
                className="mt-4 text-3xl font-semibold leading-[1.06] tracking-[-0.03em] text-evergreen sm:text-5xl"
              >
                Loved by guests who prefer{" "}
                <em className="font-serif text-[1.1em] font-normal italic text-coral">
                  subtle care.
                </em>
              </h2>
            </div>

            <div className="inline-flex w-fit items-center gap-3 rounded-full border border-line bg-pure px-4 py-2.5 shadow-sm">
              <div className="flex items-center gap-0.5 text-coral">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star
                    key={i}
                    className="h-3.5 w-3.5 fill-coral"
                    aria-hidden="true"
                  />
                ))}
              </div>
              <span className="font-mono text-xs font-semibold text-evergreen">
                {BRAND.rating} / 5.0
              </span>
              <span className="text-xs text-muted-ink">
                ({BRAND.reviewCount}+ reviews)
              </span>
            </div>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {GUEST_REVIEWS.map((review) => {
              const badgeTone =
                review.accentTone === "peach"
                  ? "bg-peach text-coral"
                  : review.accentTone === "evergreen"
                    ? "bg-evergreen text-peach"
                    : "bg-stone-deep text-evergreen";

              return (
                <article
                  key={review.id}
                  className="flex h-full flex-col justify-between rounded-[28px] border border-line bg-pure p-6 shadow-[0_14px_38px_-24px_rgba(10,36,30,0.14)] sm:p-7"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-0.5 text-coral">
                        {Array.from({ length: review.rating }).map((_, idx) => (
                          <Star
                            key={idx}
                            className="h-3.5 w-3.5 fill-coral"
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                      <span
                        className={`rounded-full px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] ${badgeTone}`}
                      >
                        {review.treatment}
                      </span>
                    </div>

                    <p className="mt-5 text-[15px] leading-relaxed text-ink/88 sm:text-base">
                      &ldquo;{review.quote}&rdquo;
                    </p>
                  </div>

                  <div className="mt-6 flex items-center gap-3.5 border-t border-line pt-4">
                    {review.avatar ? (
                      <img
                        src={review.avatar}
                        alt={review.name}
                        loading="lazy"
                        className="h-10 w-10 rounded-full object-cover object-top"
                      />
                    ) : (
                      <span
                        className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-mono text-xs font-semibold ${badgeTone}`}
                      >
                        {review.initials}
                      </span>
                    )}
                    <div>
                      <p className="text-sm font-semibold text-evergreen">
                        {review.name}
                      </p>
                      <p className="text-xs text-muted-ink">{review.date}</p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Balanced 12-Col Sticky FAQ */}
      <section
        id="faq"
        aria-labelledby="faq-heading"
        className="scroll-mt-20 bg-pure py-20 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Sticky Left Column */}
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                <span className="inline-flex items-center gap-2 rounded-full border border-line bg-stone px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-evergreen">
                  <Sparkles className="h-3 w-3 text-coral" aria-hidden="true" />
                  Common Questions
                </span>
                <h2
                  id="faq-heading"
                  className="mt-4 text-3xl font-semibold leading-[1.06] tracking-[-0.03em] text-evergreen sm:text-5xl"
                >
                  A few things you may be{" "}
                  <em className="font-serif text-[1.1em] font-normal italic text-coral">
                    wondering.
                  </em>
                </h2>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-ink sm:text-[15px]">
                  Clear answers on dosing philosophy, laser downtime, pre-care
                  prep, and how our VIP Glow Membership works.
                </p>

                <div className="mt-7 rounded-[24px] border border-line bg-stone p-5">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-coral">
                    Prefer a human reply?
                  </p>
                  <p className="mt-1.5 text-sm font-semibold text-evergreen">
                    Our studio concierge texts back in under a minute.
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <Link
                      href="/funnel"
                      className="inline-flex items-center gap-1.5 rounded-full bg-evergreen px-4 py-2 text-xs font-semibold text-pure transition-colors hover:bg-coral"
                    >
                      Ask during consult
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                    <a
                      href={BRAND.phoneHref}
                      className="inline-flex items-center gap-1.5 font-mono text-xs text-evergreen hover:text-coral"
                    >
                      <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                      {BRAND.phone}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Right 7 Columns: Rounded #F6F4EF Accordion Cards */}
            <div className="space-y-3.5 lg:col-span-7">
              {FAQS.map((item) => {
                const isOpen = openFaqId === item.id;
                return (
                  <div
                    key={item.id}
                    className={`rounded-[24px] border transition-colors ${
                      isOpen
                        ? "border-coral/35 bg-peach/35"
                        : "border-line bg-stone hover:border-line-strong"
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
                      className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-6"
                    >
                      <span className="text-base font-semibold tracking-[-0.015em] text-evergreen sm:text-[1.05rem]">
                        {item.question}
                      </span>
                      <span
                        className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors ${
                          isOpen
                            ? "bg-coral text-pure"
                            : "bg-pure text-evergreen"
                        }`}
                      >
                        {isOpen ? (
                          <Minus className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <Plus className="h-4 w-4" aria-hidden="true" />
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
                            duration: 0.24,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="overflow-hidden"
                        >
                          <p className="px-5 pb-5 text-sm leading-relaxed text-ink/80 sm:px-6 sm:pb-6">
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
        </div>
      </section>

      {/* Studio Visit Showcase & Closing Evergreen CTA */}
      <section
        id="visit"
        aria-labelledby="visit-heading"
        className="border-t border-line bg-stone py-20 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          {/* Split "Your time, thoughtfully spent." */}
          <div className="grid items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
            <div className="flex flex-col justify-between rounded-[30px] border border-line bg-pure p-7 sm:p-10 lg:col-span-5">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-peach px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-coral">
                  <BlossomMark className="h-3.5 w-3.5" />
                  Visit Our Sanctuaries
                </span>
                <h2
                  id="visit-heading"
                  className="mt-5 text-3xl font-semibold leading-[1.06] tracking-[-0.03em] text-evergreen sm:text-[2.65rem]"
                >
                  Your time,{" "}
                  <em className="font-serif text-[1.1em] font-normal italic text-coral">
                    thoughtfully spent.
                  </em>
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-muted-ink sm:text-[15px]">
                  Quiet sunlit suites designed with warm stone, soft linen,
                  herbal tea service, and unhurried scheduling — so your
                  treatment feels restorative from arrival to follow-up text.
                </p>
              </div>

              <div className="mt-8 space-y-4 border-t border-line pt-6 text-sm">
                <div className="flex items-start gap-3">
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-stone text-coral">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-semibold text-evergreen">
                      Scottsdale Flagship
                    </p>
                    <p className="text-xs text-muted-ink">{BRAND.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-stone text-coral">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-semibold text-evergreen">
                      Austin Sanctuary
                    </p>
                    <p className="text-xs text-muted-ink">
                      {BRAND.secondaryAddress}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-stone text-coral">
                    <Clock className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-semibold text-evergreen">{BRAND.hours}</p>
                    <p className="text-xs text-muted-ink">
                      By appointment · Same-week consult slots held
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative min-h-[340px] overflow-hidden rounded-[30px] border border-line bg-evergreen lg:col-span-7">
              <img
                src={MEDIA.studioSuite}
                alt="Serene minimalist white aesthetic treatment room at Solene Aesthetics"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-evergreen/65 via-evergreen/10 to-transparent"
              />
              <div className="relative z-10 flex h-full flex-col justify-end p-6 sm:p-8">
                <div className="max-w-md rounded-[22px] border border-white/60 bg-pure/92 p-5 shadow-lg backdrop-blur-md">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-coral">
                    Quiet Arrival Promise
                  </p>
                  <p className="mt-1.5 text-sm font-medium leading-relaxed text-evergreen">
                    Private entrance option, warm botanical tea on check-in, and
                    acoustic-quiet treatment rooms built for zero hurry.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Closing Deep Evergreen CTA Card */}
          <ScrollcraftSpotlightCard
            tilt={false}
            spotlightColor="rgba(238, 95, 62, 0.2)"
            className="solene-grid-dark mt-8 rounded-[34px] border border-white/10 bg-evergreen px-6 py-14 text-center text-pure shadow-[0_32px_80px_-28px_rgba(10,36,30,0.48)] sm:px-12 sm:py-20"
          >
            <div className="relative z-10 mx-auto max-w-2xl">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-evergreen-elevated">
                <BlossomMark className="h-6 w-6" />
              </div>

              <h3 className="mt-6 text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-pure sm:text-5xl">
                Your next chapter in skin confidence starts with{" "}
                <em className="font-serif text-[1.1em] font-normal italic text-peach">
                  a conversation.
                </em>
              </h3>

              <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-muted-inverse sm:text-base">
                Preview your custom skin protocol, estimate VIP Glow Membership
                savings, and explore the automated MedSpa GHL CRM workflow live
                inside the interactive funnel demo.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
                <ScrollcraftMagnet strength={0.2} maxOffset={9}>
                  <Link
                    href="/funnel"
                    className="inline-flex items-center gap-2 rounded-full bg-coral px-7 py-3.5 text-sm font-semibold text-pure shadow-[0_16px_36px_-12px_rgba(238,95,62,0.85)] transition-colors hover:bg-coral-hover"
                  >
                    Book a Consultation
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </ScrollcraftMagnet>

                <Link
                  href="/funnel?view=crm"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-evergreen-elevated px-6 py-3.5 text-sm font-semibold text-pure transition-colors hover:border-peach hover:text-peach"
                >
                  Inspect MedSpa GHL CRM
                </Link>
              </div>
            </div>
          </ScrollcraftSpotlightCard>
        </div>
      </section>
    </>
  );
}
