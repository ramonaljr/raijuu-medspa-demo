import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Phone, Sparkles } from "lucide-react";
import { SoleneLogo } from "@/components/solene-logo";
import { SiteFooter } from "@/components/site-footer";
import { FunnelWorkspace } from "@/components/funnel/funnel-workspace";
import { BRAND } from "@/lib/solene-data";

export const metadata: Metadata = {
  title: "1:1 Skin Consult Funnel & MedSpa CRM | Solene Aesthetics",
  description:
    "Interactive 4-step skin consultation qualifier funnel live-synced with a MedSpa CRM, AI SMS follow-up, and 5-node automation trace.",
  robots: { index: false, follow: false },
};

function FunnelWorkspaceFallback() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10">
      <div className="h-14 w-80 animate-pulse rounded-full bg-evergreen-elevated" />
      <div className="mt-8 h-[520px] animate-pulse rounded-3xl border border-white/10 bg-evergreen-card" />
    </div>
  );
}

export default function FunnelPage() {
  return (
    <div className="flex min-h-screen flex-col bg-evergreen text-pure">
      {/* Cohesive Elunora Evergreen + Coral Top Bar */}
      <header
        data-funnel-chrome
        className="sticky top-0 z-40 border-b border-white/10 bg-evergreen/90 backdrop-blur-xl"
      >
        <div className="mx-auto flex h-[74px] max-w-7xl items-center justify-between gap-4 px-5 max-[379px]:gap-2 max-[359px]:px-4 sm:px-8 lg:px-10">
          <div className="flex items-center gap-4 max-[379px]:gap-2">
            <Link
              href="/"
              className="group inline-flex items-center gap-2 max-[339px]:hidden rounded-full border border-white/12 bg-white/5 px-3 py-1.5 text-xs font-medium text-white/80 transition-colors hover:border-coral/50 hover:text-pure"
              aria-label="Back to Solene Aesthetics Showcase"
            >
              <ArrowLeft
                className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5"
                aria-hidden="true"
              />
              <span className="hidden sm:inline">Showcase</span>
            </Link>
            <Link href="/" className="shrink-0">
              <SoleneLogo tone="light" />
            </Link>
          </div>

          <div className="hidden items-center gap-2 rounded-full border border-coral/35 bg-coral/15 px-3.5 py-1.5 md:inline-flex">
            <Sparkles className="h-3.5 w-3.5 text-peach" aria-hidden="true" />
            <span className="font-mono text-[12px] font-medium uppercase tracking-[0.14em] text-peach">
              Funnel + MedSpa CRM Demo
            </span>
          </div>

          <a
            href={BRAND.phoneHref}
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/15 bg-evergreen-elevated px-4 py-2 max-[379px]:px-3 text-xs font-semibold text-pure transition-colors hover:border-coral hover:bg-coral"
          >
            <Phone className="h-3.5 w-3.5 text-peach max-[359px]:hidden" aria-hidden="true" />
            <span className="font-mono tabular-nums">{BRAND.phone}</span>
          </a>
        </div>
      </header>

      <main className="solene-grid-dark relative flex-1 overflow-x-clip">
        {/* Soft coral ambient radial bloom */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[780px] -translate-x-1/2 rounded-full bg-coral/12 blur-[120px]"
        />

        <section
          data-funnel-embed-shell
          className="relative mx-auto max-w-7xl px-5 pb-16 pt-10 sm:px-8 sm:pt-12 lg:px-10"
        >
          <Suspense fallback={<FunnelWorkspaceFallback />}>
            <FunnelWorkspace />
          </Suspense>
        </section>
      </main>

      <div data-funnel-chrome>
        <SiteFooter tone="dark" />
      </div>
    </div>
  );
}
