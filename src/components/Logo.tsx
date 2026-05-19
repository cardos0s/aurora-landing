type Size = "sm" | "md" | "lg" | "xl" | "2xl";
type Orientation = "horizontal" | "vertical";

const sizeMap: Record<
  Size,
  {
    markH: number;
    markV: number;
    text: string;
    gap: string;
    gapVertical: string;
  }
> = {
  sm: { markH: 22, markV: 28, text: "text-base", gap: "gap-2", gapVertical: "gap-2" },
  md: { markH: 26, markV: 34, text: "text-lg", gap: "gap-2.5", gapVertical: "gap-3" },
  lg: { markH: 36, markV: 56, text: "text-2xl", gap: "gap-3", gapVertical: "gap-4" },
  xl: {
    markH: 64,
    markV: 120,
    text: "text-5xl md:text-7xl",
    gap: "gap-5",
    gapVertical: "gap-5",
  },
  "2xl": {
    markH: 88,
    markV: 160,
    text: "text-6xl md:text-8xl",
    gap: "gap-6",
    gapVertical: "gap-6",
  },
};

export function Logo({
  size = "md",
  withWordmark = true,
  orientation = "horizontal",
  className = "",
  blink = true,
}: {
  size?: Size;
  withWordmark?: boolean;
  orientation?: Orientation;
  className?: string;
  blink?: boolean;
}) {
  const s = sizeMap[size];
  const vertical = orientation === "vertical";
  const mark = vertical ? s.markV : s.markH;
  const gap = vertical ? s.gapVertical : s.gap;

  return (
    <span
      className={`inline-flex ${vertical ? "flex-col items-center" : "items-center"} ${gap} ${className}`}
      aria-label="Aurora"
    >
      <svg
        width={mark}
        height={mark}
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
        className={blink ? "aurora-eye" : undefined}
      >
        <defs>
          <linearGradient id="aurora-iris" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#93c5fd" />
            <stop offset="45%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#22d3ee" />
          </linearGradient>
          <radialGradient id="aurora-iris-glow" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0%" stopColor="#cfe0ff" stopOpacity="0.9" />
            <stop offset="60%" stopColor="#3b82f6" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#1d4ed8" stopOpacity="1" />
          </radialGradient>
        </defs>

        <g className="aurora-eye-lid">
          <path
            d="M2 16 Q16 2 30 16 Q16 30 2 16 Z"
            stroke="url(#aurora-iris)"
            strokeWidth="1.6"
            strokeLinejoin="round"
            fill="none"
          />
          <circle cx="16" cy="16" r="5.6" fill="url(#aurora-iris-glow)" />
          <circle cx="16" cy="16" r="2.3" fill="#020616" />
          <circle cx="13.8" cy="13.8" r="0.95" fill="#eaf2ff" />
          <circle cx="25" cy="9.5" r="0.7" fill="#cfe0ff" opacity="0.85" />
        </g>

        <path
          className="aurora-eye-line"
          d="M2 16 Q16 17.5 30 16"
          stroke="url(#aurora-iris)"
          strokeWidth="1.6"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
      {withWordmark && (
        <span className={`${s.text} font-semibold tracking-tight text-ink`}>
          Aurora
        </span>
      )}
    </span>
  );
}
