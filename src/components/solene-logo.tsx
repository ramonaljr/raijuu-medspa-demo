import { BRAND } from "@/lib/solene-data";

interface SoleneLogoProps {
  tone?: "dark" | "light" | "coral";
  showSubtitle?: boolean;
  className?: string;
}

export function SoleneLogo({
  tone = "dark",
  showSubtitle = false,
  className = "",
}: SoleneLogoProps) {
  const textClass =
    tone === "light"
      ? "text-pure"
      : tone === "coral"
        ? "text-pure"
        : "text-evergreen";

  const subClass =
    tone === "light"
      ? "text-muted-inverse"
      : tone === "coral"
        ? "text-white/80"
        : "text-muted-ink";

  const emblemBg =
    tone === "light"
      ? "#0C312C"
      : tone === "coral"
        ? "rgba(255,255,255,0.22)"
        : "#F2583B";

  const petalColor = tone === "coral" ? "#FFFFFF" : tone === "light" ? "#F2583B" : "#FFFFFF";
  const coreColor = tone === "coral" ? "#FCEAE2" : tone === "light" ? "#FCEAE2" : "#06231F";

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg
        width="34"
        height="34"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
        aria-hidden="true"
      >
        <circle cx="20" cy="20" r="20" fill={emblemBg} />
        <g transform="translate(20 20)">
          <ellipse
            cx="0"
            cy="-7.5"
            rx="3.9"
            ry="6.5"
            fill={petalColor}
            transform="rotate(0)"
          />
          <ellipse
            cx="0"
            cy="-7.5"
            rx="3.9"
            ry="6.5"
            fill={petalColor}
            transform="rotate(72)"
          />
          <ellipse
            cx="0"
            cy="-7.5"
            rx="3.9"
            ry="6.5"
            fill={petalColor}
            transform="rotate(144)"
          />
          <ellipse
            cx="0"
            cy="-7.5"
            rx="3.9"
            ry="6.5"
            fill={petalColor}
            transform="rotate(216)"
          />
          <ellipse
            cx="0"
            cy="-7.5"
            rx="3.9"
            ry="6.5"
            fill={petalColor}
            transform="rotate(288)"
          />
          <circle cx="0" cy="0" r="2.9" fill={coreColor} />
        </g>
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={`text-[15px] font-semibold tracking-[0.22em] ${textClass}`}
        >
          {BRAND.shortName}
        </span>
        {showSubtitle && (
          <span
            className={`mt-1 font-mono text-[10px] uppercase tracking-[0.14em] ${subClass}`}
          >
            {BRAND.subtitle}
          </span>
        )}
      </span>
    </span>
  );
}
