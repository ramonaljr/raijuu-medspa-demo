"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { BRAND } from "@/lib/solene-data";
import { useHostBrand } from "@/lib/use-host-brand";

const DEMO_ROUTES = [
  { href: "/basic", label: "Basic" },
  { href: "/", label: "Premium" },
  { href: "/funnel", label: "Funnel + CRM" },
] as const;

export function DemoSwitcher() {
  const pathname = usePathname();
  const hostBrand = useHostBrand();

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-50 flex justify-center px-3">
      <nav
        aria-label="Demo variant switcher"
        className="pointer-events-auto flex max-w-full items-center gap-1.5 rounded-full border border-white/15 bg-evergreen/95 p-1.5 text-pure shadow-[0_22px_54px_-16px_rgba(10,36,30,0.68)] backdrop-blur-md"
      >
        <span className="hidden items-center gap-1.5 pl-2.5 pr-1 font-mono text-[12px] uppercase tracking-[0.16em] text-muted-inverse md:inline-flex">
          <span
            className="h-1.5 w-1.5 rounded-full bg-coral"
            aria-hidden="true"
          />
          {BRAND.disclosureShort}
        </span>

        <span
          className="hidden h-4 w-px bg-white/15 md:block"
          aria-hidden="true"
        />

        <div className="flex items-center gap-0.5 rounded-full bg-white/[0.06] p-0.5">
          {DEMO_ROUTES.map((route) => {
            const isActive =
              route.href === "/"
                ? pathname === "/" || pathname === ""
                : pathname.startsWith(route.href);

            return (
              <Link
                key={route.href}
                href={route.href}
                aria-current={isActive ? "page" : undefined}
                className={`rounded-full px-3 py-1.5 text-xs font-medium tracking-[-0.01em] whitespace-nowrap transition-colors sm:px-3.5 ${
                  isActive
                    ? "bg-coral font-semibold text-pure shadow-sm"
                    : "text-white/75 hover:bg-white/10 hover:text-pure"
                }`}
              >
                {route.label}
              </Link>
            );
          })}
        </div>

        <span className="h-4 w-px bg-white/15" aria-hidden="true" />

        <a
          href={hostBrand.bookingUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1.5 text-xs font-medium whitespace-nowrap text-pure transition-colors hover:bg-coral hover:text-pure sm:px-3.5"
        >
          <span className="hidden sm:inline">Book this build</span>
          <span className="sm:hidden">Book</span>
          <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        </a>
      </nav>
    </div>
  );
}
