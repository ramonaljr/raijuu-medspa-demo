"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { SKIN_CASES } from "@/lib/solene-data";
import { useSafeReducedMotion } from "@/components/premium/premium-shell";

/**
 * Four portraits side by side; the one you point at, focus or tap opens up.
 * Structure after "Hover Expand" on 21st.dev
 * (https://21st.dev/@educalvolpz/components/hover-expand), written here.
 */
export function CasePanels({
  onOpenPlan,
  openPlanId,
}: {
  onOpenPlan: (id: string) => void;
  openPlanId: string | null;
}) {
  const reduced = useSafeReducedMotion();
  const [activeId, setActiveId] = useState(SKIN_CASES[0].id);

  return (
    <div className="mt-10 flex h-[680px] flex-col gap-2.5 sm:h-[720px] lg:h-[560px] lg:flex-row lg:gap-3">
      {SKIN_CASES.map((item) => {
        const active = item.id === activeId;
        return (
          <motion.div
            key={item.id}
            initial={false}
            animate={{ flexGrow: active ? 5 : 1 }}
            transition={
              reduced
                ? { duration: 0 }
                : { type: "spring", stiffness: 210, damping: 30 }
            }
            // Move, not enter: panels resize under a resting mouse, and that
            // must not steal the choice from the keyboard.
            onPointerMove={(e) => {
              if (e.pointerType === "mouse") setActiveId(item.id);
            }}
            className="group relative min-h-0 min-w-0 basis-0 overflow-hidden rounded-[22px] bg-evergreen-elevated"
          >
            <img
              src={item.image}
              alt={`Portrait for ${item.title}`}
              loading="lazy"
              className={`absolute inset-0 h-full w-full object-cover object-[50%_22%] transition-[filter] duration-500 ${
                active ? "brightness-100" : "brightness-[0.62] group-hover:brightness-75"
              }`}
            />
            <div
              aria-hidden="true"
              className={`absolute inset-x-0 bottom-0 h-3/5 bg-linear-to-t from-evergreen via-evergreen/70 to-transparent transition-opacity duration-500 ${active ? "opacity-100" : "opacity-0"}`}
            />

            {/* Closed: the whole panel is one button */}
            <button
              type="button"
              tabIndex={active ? -1 : 0}
              aria-expanded={active}
              onClick={() => setActiveId(item.id)}
              onFocus={() => setActiveId(item.id)}
              className={`absolute inset-0 z-10 flex items-center justify-center p-3 text-pure transition-opacity duration-300 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-coral ${
                active ? "pointer-events-none opacity-0" : "opacity-100"
              }`}
            >
              <span className="text-[17px] font-semibold whitespace-nowrap lg:rotate-180 lg:[writing-mode:vertical-rl]">
                {item.title}
              </span>
            </button>

            {/* Open: details, at a fixed width so the text never re-wraps */}
            <div
              inert={!active}
              className={`absolute bottom-0 left-0 w-[min(100%,480px)] p-5 transition-opacity sm:p-7 lg:w-[480px] ${
                active ? "opacity-100 delay-200 duration-500" : "opacity-0 duration-150"
              }`}
            >
              <h3 className="text-[1.6rem] font-medium leading-tight tracking-[-0.025em] text-pure sm:text-[2rem]">
                {item.title}
              </h3>
              <p className="mt-2 line-clamp-4 text-[14px] leading-[1.55] text-pure/90">
                {item.clinicalGoal}
              </p>
              <button
                type="button"
                aria-expanded={openPlanId === item.id}
                onClick={() => onOpenPlan(item.id)}
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-pure px-5 py-2.5 text-[13px] font-semibold text-ink transition-colors hover:bg-peach focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pure"
              >
                See the plan
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
