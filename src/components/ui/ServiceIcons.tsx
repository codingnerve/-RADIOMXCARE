import type { ServiceSlug } from "@/types";

type IconProps = { className?: string };

const common = {
  viewBox: "0 0 32 32",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  focusable: false as const,
};

/** Power ring with a signal arc: switching a radio on. */
export function ActivationIcon({ className }: IconProps) {
  return (
    <svg {...common} className={className}>
      <path d="M10.2 9.4a9.5 9.5 0 1 0 11.6 0" />
      <path d="M16 4v10" />
      <path d="M12.5 17.2a5 5 0 0 1 7 0" opacity=".6" />
    </svg>
  );
}

/** Signal bars rising to a satellite arc. */
export function SignalIcon({ className }: IconProps) {
  return (
    <svg {...common} className={className}>
      <path d="M5 26v-4M11 26v-8M17 26v-12" />
      <path d="M23 26V16" opacity=".35" strokeDasharray="1 3.2" />
      <path d="M21 6.5a8 8 0 0 1 5.5 5.5" />
      <path d="M21 10.8a3.8 3.8 0 0 1 1.9 1.9" />
      <circle cx="19.4" cy="14.3" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** A channel list with one slot missing. */
export function ChannelsIcon({ className }: IconProps) {
  return (
    <svg {...common} className={className}>
      <path d="M5 8h4M13 8h14" />
      <path d="M5 16h4M13 16h5" />
      <path d="M22 16h5" opacity=".35" strokeDasharray="1 3" />
      <path d="M5 24h4M13 24h14" />
      <circle cx="21.5" cy="16" r="0" />
    </svg>
  );
}

/** A plan card with a renewing loop. */
export function SubscriptionIcon({ className }: IconProps) {
  return (
    <svg {...common} className={className}>
      <path d="M4.5 9.5A2.5 2.5 0 0 1 7 7h18a2.5 2.5 0 0 1 2.5 2.5v13A2.5 2.5 0 0 1 25 25H7a2.5 2.5 0 0 1-2.5-2.5Z" />
      <path d="M4.5 13h23" />
      <path d="M10 19.5h5" />
      <path d="M21.5 17.2a2.8 2.8 0 1 0 .8 2.4" />
      <path d="M22.4 16.2v1.7h-1.7" />
    </svg>
  );
}

/** A tuning knob with a pointer. */
export function TroubleshootingIcon({ className }: IconProps) {
  return (
    <svg {...common} className={className}>
      <circle cx="16" cy="16" r="9" />
      <circle cx="16" cy="16" r="3.2" />
      <path d="M16 7v4" />
      <path d="M5.2 6.2l1.6 1.6M26.8 6.2l-1.6 1.6M4 16H2.6M29.4 16H28" opacity=".6" />
    </svg>
  );
}

/** A handset with a speech arc: help on the line. */
export function SupportIcon({ className }: IconProps) {
  return (
    <svg {...common} className={className}>
      <path d="M9.6 5.5l3 4.2-1.9 2.6a13.5 13.5 0 0 0 5 5l2.6-1.9 4.2 3-1.1 3.6a2.4 2.4 0 0 1-2.3 1.6A17.6 17.6 0 0 1 6.5 9.2 2.4 2.4 0 0 1 8.1 6.9Z" />
      <path d="M19.6 5.6a8 8 0 0 1 6.8 6.8" />
      <path d="M19.2 9.6a4 4 0 0 1 3.2 3.2" opacity=".6" />
    </svg>
  );
}

export const SERVICE_ICONS: Record<ServiceSlug | "general", (p: IconProps) => React.JSX.Element> = {
  "radio-activation": ActivationIcon,
  "signal-reception": SignalIcon,
  "missing-channels": ChannelsIcon,
  "subscription-support": SubscriptionIcon,
  "radio-troubleshooting": TroubleshootingIcon,
  general: SupportIcon,
};
