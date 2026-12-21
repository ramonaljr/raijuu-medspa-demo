"use client";

import { useEffect, useState, type ReactNode } from "react";
import { MotionConfig, useReducedMotion } from "motion/react";

/**
 * Hydration-safe reduced motion hook.
 * Always returns `false` during SSR and the initial client render pass,
 * then mirrors `prefers-reduced-motion` after mount to prevent React #418 mismatches.
 */
export function useSafeReducedMotion(): boolean {
  const [mounted, setMounted] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    setMounted(true);
  }, []);

  return mounted && Boolean(prefersReduced);
}

/**
 * Reusable 5-petal Solene blossom mark inspired by Elunora's organic brand emblem.
 */
export function BlossomMark({
  className = "h-5 w-5",
  petalColor = "#EE5F3E",
  coreColor = "#FCE7DD",
}: {
  className?: string;
  petalColor?: string;
  coreColor?: string;
}) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <g transform="translate(20 20)">
        {[0, 72, 144, 216, 288].map((deg) => (
          <ellipse
            key={deg}
            cx="0"
            cy="-8.4"
            rx="4.4"
            ry="7.4"
            fill={petalColor}
            transform={`rotate(${deg})`}
          />
        ))}
        <circle cx="0" cy="0" r="3.4" fill={coreColor} />
      </g>
    </svg>
  );
}

export function PremiumShell({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
