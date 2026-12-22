"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { SoleneLogo } from "@/components/solene-logo";
import { BRAND } from "@/lib/solene-data";
import { useHostBrand } from "@/lib/use-host-brand";

interface SiteFooterProps {
  tone?: "dark" | "light";
}

export function SiteFooter({ tone = "dark" }: SiteFooterProps) {
  const hostBrand = useHostBrand();
  const isLight = tone === "light";
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  function handleSubscribe(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email.trim().includes("@")) return;
    setSubscribed(true);
    setEmail("");
  }

  return (
    <footer
      className={`pb-28 pt-16 sm:pt-20 ${
        isLight
          ? "border-t border-line bg-stone text-ink"
          : "border-t border-white/10 bg-evergreen text-pure"
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-12 pb-14 lg:grid-cols-12 lg:gap-10">
          {/* Left: Brand + Skin Notes Newsletter */}
          <div className="lg:col-span-5">
            <SoleneLogo tone={isLight ? "dark" : "light"} showSubtitle />
            <p
              className={`mt-5 max-w-sm text-sm leading-relaxed ${
                isLight ? "text-muted-ink" : "text-muted-inverse"
              }`}
            >
              Quiet skin notes, seasonal laser openings, and VIP Glow Membership
              invitations from our Scottsdale &amp; Austin medical directors.
            </p>

            {subscribed ? (
              <div
                className={`mt-5 flex max-w-sm items-center gap-2.5 rounded-full border px-4 py-3 text-xs font-medium ${
                  isLight
                    ? "border-evergreen/20 bg-pure text-evergreen"
                    : "border-coral/40 bg-evergreen-elevated text-peach"
                }`}
              >
                <CheckCircle2
                  className="h-4 w-4 shrink-0 text-coral-light"
                  aria-hidden="true"
                />
                Subscribed in demo mode — no real emails sent.
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="mt-5 flex max-w-sm flex-col gap-2.5 sm:flex-row"
              >
                <label htmlFor="solene-newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="solene-newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className={`min-w-0 flex-1 rounded-full border px-4 py-3 text-sm outline-none transition-colors ${
                    isLight
                      ? "border-line bg-pure text-ink placeholder:text-muted-ink/60 focus:border-evergreen"
                      : "border-white/15 bg-evergreen-elevated text-pure placeholder:text-muted-inverse/60 focus:border-coral"
                  }`}
                />
                <button
                  type="submit"
                  className={`inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full px-5 py-3 text-sm font-semibold transition-colors ${
                    isLight
                      ? "bg-evergreen text-pure hover:bg-evergreen-elevated"
                      : "bg-coral text-pure hover:bg-coral-hover"
                  }`}
                >
                  Join list
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </form>
            )}

            <p
              className={`mt-3 font-mono text-[12px] tracking-[0.06em] ${
                isLight ? "text-muted-ink/80" : "text-white/50"
              }`}
            >
              {BRAND.address}
            </p>
          </div>

          {/* Right: 3 Clean Link Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7 lg:pl-10">
            <div>
              <h3
                className={`font-mono text-[12px] font-medium uppercase tracking-[0.16em] ${
                  isLight ? "text-muted-ink" : "text-peach/90"
                }`}
              >
                Studio
              </h3>
              <ul className="mt-4 space-y-3 text-sm">
                {[
                  { href: "/#treatments", label: "Treatments" },
                  { href: "/#results", label: "Results" },
                  { href: "/#about", label: "About" },
                  { href: "/#team", label: "Our Team" },
                  { href: "/#pricing", label: "Pricing" },
                  { href: "/#faq", label: "FAQs" },
                ].map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`transition-colors ${
                        isLight
                          ? "text-ink/80 hover:text-coral-ink"
                          : "text-white/75 hover:text-coral-light"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3
                className={`font-mono text-[12px] font-medium uppercase tracking-[0.16em] ${
                  isLight ? "text-muted-ink" : "text-peach/90"
                }`}
              >
                Demo Tiers
              </h3>
              <ul className="mt-4 space-y-3 text-sm">
                <li>
                  <Link
                    href="/basic"
                    className={`transition-colors ${
                      isLight
                        ? "text-ink/80 hover:text-coral-ink"
                        : "text-white/75 hover:text-coral-light"
                    }`}
                  >
                    Basic Brochure Site
                  </Link>
                </li>
                <li>
                  <Link
                    href="/"
                    className={`transition-colors ${
                      isLight
                        ? "text-ink/80 hover:text-coral-ink"
                        : "text-white/75 hover:text-coral-light"
                    }`}
                  >
                    Premium Showcase
                  </Link>
                </li>
                <li>
                  <Link
                    href="/funnel"
                    className={`transition-colors ${
                      isLight
                        ? "text-ink/80 hover:text-coral-ink"
                        : "text-white/75 hover:text-coral-light"
                    }`}
                  >
                    Consult Funnel + CRM
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3
                className={`font-mono text-[12px] font-medium uppercase tracking-[0.16em] ${
                  isLight ? "text-muted-ink" : "text-peach/90"
                }`}
              >
                Concierge (Demo)
              </h3>
              <ul
                className={`mt-4 space-y-3 text-sm ${
                  isLight ? "text-ink/80" : "text-white/75"
                }`}
              >
                <li className="font-mono text-[13px] tabular-nums">
                  {BRAND.phone}
                </li>
                <li className="text-[12.5px] [overflow-wrap:anywhere]">{BRAND.email}</li>
                <li className={isLight ? "text-muted-ink" : "text-white/60"}>
                  {BRAND.hours}
                </li>
                <li>
                  <a
                    href={hostBrand.bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`font-semibold underline underline-offset-4 transition-colors ${
                      isLight
                        ? "text-evergreen hover:text-coral-ink"
                        : "text-peach hover:text-coral-light"
                    }`}
                  >
                    Book this build →
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div
          className={`flex flex-col gap-3 border-t pt-6 text-xs sm:flex-row sm:items-center sm:justify-between ${
            isLight
              ? "border-line text-muted-ink"
              : "border-white/10 text-white/55"
          }`}
        >
          <p>
            Fictional aesthetics studio &amp; illustrative plan pricing ·{" "}
            {BRAND.license}
          </p>
          <p>
            Concept Demo by{" "}
            <a
              href={hostBrand.homeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`underline underline-offset-4 transition-colors ${
                isLight
                  ? "text-evergreen hover:text-coral-ink"
                  : "text-white/85 hover:text-coral-light"
              }`}
            >
              {hostBrand.label}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
