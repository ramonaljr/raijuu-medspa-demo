import Link from "next/link";
import { ArrowRight, Clock, MapPin, Phone, Star } from "lucide-react";
import { SoleneLogo } from "@/components/solene-logo";
import { SiteFooter } from "@/components/site-footer";
import { BasicContactForm } from "@/components/basic/basic-contact-form";
import {
  BRAND,
  GUEST_REVIEWS,
  MEDIA,
  MEDSPA_TREATMENTS,
  RITUAL_STEPS,
} from "@/lib/solene-data";

export default function BasicMedspaPage() {
  const coreTreatments = MEDSPA_TREATMENTS.slice(0, 3);
  const topReviews = GUEST_REVIEWS.slice(0, 3);

  return (
    <div className="min-h-screen bg-pure text-ink">
      {/* Simple Static Header */}
      <header className="sticky top-0 z-40 border-b border-line bg-pure/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <Link href="/basic" className="shrink-0">
            <SoleneLogo tone="dark" />
          </Link>

          <nav
            aria-label="Basic navigation"
            className="hidden items-center gap-7 text-sm font-medium text-muted-ink md:flex"
          >
            <a href="#treatments" className="transition-colors hover:text-coral-ink">
              Treatments
            </a>
            <a href="#ritual" className="transition-colors hover:text-coral-ink">
              Your Visit
            </a>
            <a href="#reviews" className="transition-colors hover:text-coral-ink">
              Reviews
            </a>
            <a href="#consult" className="transition-colors hover:text-coral-ink">
              Book Consult
            </a>
          </nav>

          <a
            href="#consult"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-evergreen px-4 py-2 text-xs font-semibold text-pure transition-colors hover:bg-evergreen-elevated sm:px-5 sm:py-2.5 sm:text-sm"
          >
            Book a Consult
            <ArrowRight className="h-3.5 w-3.5 text-coral-light" aria-hidden="true" />
          </a>
        </div>
      </header>

      <main>
        {/* Restrained Static Hero */}
        <section className="mx-auto max-w-7xl px-5 pb-16 pt-10 sm:px-8 sm:pt-14">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-peach/55 px-3.5 py-1.5 font-mono text-[12px] uppercase tracking-[0.14em] text-evergreen">
                <span
                  className="h-2 w-2 rounded-full bg-coral"
                  aria-hidden="true"
                />
                {BRAND.availability} · Basic Brochure Tier
              </span>

              <h1 className="mt-6 text-4xl font-semibold leading-[1.06] tracking-[-0.03em] text-evergreen sm:text-5xl lg:text-[3.6rem]">
                Natural Aesthetics,{" "}
                <span className="font-serif text-[1.12em] font-normal italic text-coral-ink">
                  Effortlessly Refined.
                </span>
              </h1>

              <p className="mt-5 max-w-lg text-base leading-relaxed text-muted-ink sm:text-lg">
                {BRAND.description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#consult"
                  className="inline-flex items-center gap-2 rounded-full bg-evergreen px-6 py-3.5 text-sm font-semibold text-pure transition-colors hover:bg-evergreen-elevated"
                >
                  Book a Consultation
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-coral text-pure">
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </a>
                <a
                  href={BRAND.phoneHref}
                  className="inline-flex items-center gap-2 rounded-full border border-line bg-pure px-5 py-3.5 text-sm font-medium text-evergreen transition-colors hover:bg-stone"
                >
                  <Phone className="h-4 w-4 text-coral-ink" aria-hidden="true" />
                  {BRAND.phone}
                </a>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line pt-6 text-xs text-muted-ink">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-coral-ink" aria-hidden="true" />
                  {BRAND.city}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-coral-ink" aria-hidden="true" />
                  {BRAND.hours}
                </span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-[28px] border border-line bg-peach/40">
                <img
                  src={MEDIA.heroGlow}
                  alt="Radiant luminous skin portrait representing Solene Aesthetics"
                  className="aspect-[14/10] w-full object-cover object-top"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 3 Core Treatment Cards */}
        <section
          id="treatments"
          className="border-t border-line bg-stone py-16 sm:py-20"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="max-w-xl">
              <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-coral-ink">
                Signature Treatments
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-[-0.025em] text-evergreen sm:text-4xl">
                Measured care tailored to lasting skin health.
              </h2>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {coreTreatments.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col overflow-hidden rounded-[24px] border border-line bg-pure"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-peach/30">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover object-top"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-pure/95 px-3 py-1 font-mono text-[12px] font-medium uppercase tracking-[0.14em] text-evergreen">
                      {item.number} · {item.category}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="text-lg font-semibold tracking-tight text-evergreen">
                        {item.title}
                      </h3>
                      <span className="shrink-0 font-mono text-xs text-muted-ink">
                        {item.duration}
                      </span>
                    </div>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-ink">
                      {item.description}
                    </p>
                    <p className="mt-5 border-t border-line pt-4 font-mono text-xs font-medium text-evergreen">
                      {item.startingPriceLabel}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4 Studio Steps */}
        <section id="ritual" className="py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="max-w-xl">
              <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-coral-ink">
                The Solene Ritual
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-[-0.025em] text-evergreen sm:text-4xl">
                Four calm steps from skin mapping to radiant results.
              </h2>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {RITUAL_STEPS.map((step) => (
                <div
                  key={step.id}
                  className="rounded-[24px] border border-line bg-peach/35 p-6"
                >
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-evergreen font-mono text-xs font-semibold text-peach">
                    {step.number}
                  </span>
                  <h3 className="mt-5 text-lg font-semibold tracking-tight text-evergreen">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-ink">
                    {step.description}
                  </p>
                  <p className="mt-4 font-mono text-[12px] text-evergreen/75">
                    {step.duration} · {step.comfortHighlight}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3 Reviews */}
        <section
          id="reviews"
          className="border-t border-line bg-stone py-16 sm:py-20"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-coral-ink">
                  Guest Reviews
                </p>
                <h2 className="mt-2 text-3xl font-semibold tracking-[-0.025em] text-evergreen sm:text-4xl">
                  Rated {BRAND.rating} by {BRAND.reviewCount}+ guests.
                </h2>
              </div>
              <Link
                href="/"
                className="text-sm font-semibold text-evergreen underline underline-offset-4 transition-colors hover:text-coral-ink"
              >
                Explore interactive Premium demo →
              </Link>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {topReviews.map((review) => (
                <article
                  key={review.id}
                  className="flex flex-col rounded-[24px] border border-line bg-pure p-6"
                >
                  <div className="flex items-center gap-1">
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-4 w-4 fill-coral text-coral"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-ink/90">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                  <div className="mt-6 flex items-center gap-3 border-t border-line pt-4">
                    {review.avatar ? (
                      <img
                        src={review.avatar}
                        alt={review.name}
                        className="h-10 w-10 rounded-full object-cover"
                      />
                    ) : (
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-evergreen text-xs font-semibold text-peach">
                        {review.initials}
                      </span>
                    )}
                    <div>
                      <p className="text-sm font-semibold text-evergreen">
                        {review.name}
                      </p>
                      <p className="font-mono text-[12px] text-muted-ink">
                        {review.treatment}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Static Consultation Request Section */}
        <section id="consult" className="py-16 sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-coral-ink">
                Book a Consultation
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-[-0.025em] text-evergreen sm:text-4xl">
                Ready for an unhurried 1:1 skin consult?
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-ink sm:text-base">
                Share your goals below and our concierge will follow up with the
                earliest Scottsdale or Austin consultation block and transparent
                plan pricing.
              </p>
              <div className="mt-6 space-y-2 text-sm text-evergreen">
                <p className="font-mono">{BRAND.phone}</p>
                <p className="text-muted-ink">{BRAND.address}</p>
                <p className="text-muted-ink">{BRAND.hours}</p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <BasicContactForm />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter tone="dark" />
    </div>
  );
}
