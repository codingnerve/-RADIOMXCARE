import type { ServiceSlug } from "@/types";
import { cn } from "@/lib/utils";

/* Decorative artwork, one motif per service. All aria-hidden. */

export function RingsArt({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 400 400" className={className} fill="none" stroke="currentColor" strokeWidth="1.5">
      {[60, 110, 160, 210, 260, 310].map((r, i) => (
        <circle key={r} cx="400" cy="400" r={r} opacity={0.5 - i * 0.06} />
      ))}
    </svg>
  );
}

export function ChannelsArt({ className }: { className?: string }) {
  const rows = [
    { w: 70, gone: false },
    { w: 52, gone: false },
    { w: 0, gone: true },
    { w: 64, gone: false },
    { w: 40, gone: false },
  ];
  return (
    <div aria-hidden className={cn("space-y-3", className)}>
      {rows.map((r, i) => (
        <div key={i} className="flex items-center gap-3">
          <span className="tnum w-6 font-display text-xs font-bold text-navy-600/70">
            {String(100 + i * 3 + 1)}
          </span>
          {r.gone ? (
            <span className="h-2.5 flex-1 border-y border-dashed border-navy-600/40" />
          ) : (
            <span className="h-2.5 bg-navy-950/85" style={{ width: `${r.w}%` }} />
          )}
        </div>
      ))}
    </div>
  );
}

export function DialArt({ className }: { className?: string }) {
  const ticks = Array.from({ length: 41 }, (_, i) => i);
  return (
    <svg aria-hidden viewBox="0 0 220 120" className={className} fill="none" stroke="currentColor">
      {ticks.map((i) => {
        const a = Math.PI + (i / 40) * Math.PI;
        const major = i % 5 === 0;
        const r1 = 98;
        const r2 = major ? 80 : 88;
        return (
          <line
            key={i}
            x1={110 + Math.cos(a) * r1}
            y1={110 + Math.sin(a) * r1}
            x2={110 + Math.cos(a) * r2}
            y2={110 + Math.sin(a) * r2}
            strokeWidth={major ? 2 : 1}
            opacity={major ? 0.9 : 0.5}
          />
        );
      })}
      <line x1="110" y1="110" x2="150" y2="46" stroke="#1e63ff" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="110" cy="110" r="5" fill="#1e63ff" stroke="none" />
    </svg>
  );
}

/** Large power-ring motif for activation. */
export function PowerArt({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 240 240" className={className} fill="none" stroke="currentColor" strokeLinecap="round">
      <path d="M72 62a84 84 0 1 0 96 0" strokeWidth="2" opacity=".7" />
      <path d="M120 18v92" strokeWidth="3" />
      <circle cx="120" cy="120" r="108" strokeWidth="1" opacity=".25" strokeDasharray="2 7" />
      <circle cx="120" cy="120" r="64" strokeWidth="1" opacity=".3" />
    </svg>
  );
}

/** Renewing-loop motif for subscriptions. */
export function LoopArt({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 240 240" className={className} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
      <path d="M44 120a76 76 0 0 1 130-54" strokeWidth="2.5" />
      <path d="M176 36v32h-32" strokeWidth="2.5" />
      <path d="M196 120a76 76 0 0 1-130 54" strokeWidth="2.5" opacity=".6" />
      <path d="M64 204v-32h32" strokeWidth="2.5" opacity=".6" />
      <circle cx="120" cy="120" r="30" strokeWidth="1" opacity=".35" />
      <circle cx="120" cy="120" r="3" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function ServiceArt({ slug, className }: { slug: ServiceSlug; className?: string }) {
  switch (slug) {
    case "signal-reception":
      return <RingsArt className={className} />;
    case "missing-channels":
      return <ChannelsArt className={className} />;
    case "radio-troubleshooting":
      return <DialArt className={className} />;
    case "subscription-support":
      return <LoopArt className={className} />;
    default:
      return <PowerArt className={className} />;
  }
}
