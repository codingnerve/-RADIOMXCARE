import { cn } from "@/lib/utils";

type MarkProps = {
  className?: string;
  tone?: "color" | "white";
  title?: string;
};

/**
 * RadioMXCare mark: signal arcs radiating from a tuning point,
 * set in a chamfered square (the cut corner is the brand's small signature).
 */
export function LogoMark({ className, tone = "color", title }: MarkProps) {
  const plate = tone === "color" ? "#1e63ff" : "#ffffff";
  const strokeColor = tone === "color" ? "#ffffff" : "#0b1631";
  const dot = tone === "color" ? "#2fd4f2" : "#1e63ff";
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      focusable="false"
    >
      <path
        d="M0 6a6 6 0 0 1 6-6h27l15 15v27a6 6 0 0 1-6 6H6a6 6 0 0 1-6-6Z"
        fill={plate}
      />
      <g fill="none" stroke={strokeColor} strokeWidth="3.2" strokeLinecap="round">
        <path d="M13 26.2a8.8 8.8 0 0 1 8.8 8.8" />
        <path d="M13 19.2a15.8 15.8 0 0 1 15.8 15.8" opacity=".78" />
        <path d="M13 12.2a22.8 22.8 0 0 1 22.8 22.8" opacity=".5" />
      </g>
      <circle cx="13" cy="35" r="3.6" fill={dot} />
    </svg>
  );
}

type LogoProps = {
  tone?: "color" | "white";
  className?: string;
  /** Hide the wordmark and show only the mark. */
  markOnly?: boolean;
};

export function Logo({ tone = "color", className, markOnly = false }: LogoProps) {
  const isWhite = tone === "white";
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark tone={tone} className="h-9 w-9 shrink-0 sm:h-10 sm:w-10" />
      {markOnly ? (
        <span className="sr-only">RadioMXCare</span>
      ) : (
        <span
          className={cn(
            "font-display text-[1.3rem] leading-none tracking-[-0.035em] sm:text-[1.45rem]",
            isWhite ? "text-white" : "text-navy-950",
          )}
          aria-label="RadioMXCare"
        >
          <span className="font-extrabold">Radio</span>
          <span className={cn("font-extrabold", isWhite ? "text-cyan-400" : "text-signal-500")}>
            MX
          </span>
          <span className="font-medium">Care</span>
        </span>
      )}
    </span>
  );
}
