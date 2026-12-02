import Link from "next/link";
import { ArrowRight, Mail, Phone } from "lucide-react";
import { SITE } from "@/data/site";
import { cn } from "@/lib/utils";

type Variant =
  | "call" // electric blue, for light surfaces
  | "call-dark" // warm amber, for dark surfaces (dominant CTA)
  | "navy"
  | "outline"
  | "outline-light"
  | "text";

type Size = "md" | "lg" | "xl";

const base =
  "group relative inline-flex items-center justify-center gap-2.5 whitespace-nowrap font-display font-bold tracking-[-0.01em] transition-[background-color,color,border-color,box-shadow,transform] duration-200 ease-out active:translate-y-px select-none";

const variants: Record<Variant, string> = {
  call: "bg-signal-500 text-white hover:bg-signal-600 shadow-[0_10px_24px_-12px_rgba(30,99,255,0.8)]",
  "call-dark":
    "bg-amber text-navy-950 hover:bg-[#ffc46b] shadow-call hover:shadow-[0_14px_36px_-10px_rgba(255,181,71,0.7)]",
  navy: "bg-navy-950 text-white hover:bg-navy-800",
  outline:
    "border border-navy-950/25 text-navy-950 hover:border-navy-950 hover:bg-navy-950 hover:text-white",
  "outline-light":
    "border border-white/30 text-white hover:border-white hover:bg-white hover:text-navy-950",
  text: "text-signal-600 hover:text-navy-950 px-0",
};

const sizes: Record<Size, string> = {
  md: "min-h-11 px-5 py-2.5 text-[0.9375rem] rounded-sm",
  lg: "min-h-12 px-6 py-3 text-base rounded-sm",
  xl: "min-h-14 px-7 py-3.5 text-lg rounded-sm",
};

type BaseProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: React.ReactNode;
};

/** Internal-navigation button. */
export function ButtonLink({
  href,
  variant = "navy",
  size = "md",
  className,
  children,
  arrow = false,
}: BaseProps & { href: string; arrow?: boolean }) {
  return (
    <Link
      href={href}
      className={cn(base, variants[variant], variant !== "text" && sizes[size], className)}
    >
      {children}
      {arrow && (
        <ArrowRight
          aria-hidden
          className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-1"
        />
      )}
    </Link>
  );
}

/** Call button. Always uses the verified support number. */
export function CallButton({
  variant = "call",
  size = "lg",
  className,
  label,
  showNumber = true,
}: Omit<BaseProps, "children"> & { label?: string; showNumber?: boolean }) {
  return (
    <a
      href={SITE.phone.href}
      className={cn(base, variants[variant], sizes[size], className)}
      aria-label={`${label ?? "Call"} ${SITE.phone.display}`}
    >
      <Phone
        aria-hidden
        className="h-[1.1em] w-[1.1em] shrink-0 transition-transform duration-300 group-hover:-rotate-12"
        strokeWidth={2.4}
      />
      <span className="tnum">
        {label ? `${label} ` : ""}
        {showNumber ? SITE.phone.display : ""}
      </span>
    </a>
  );
}

export function EmailLink({
  className,
  tone = "light",
  withIcon = true,
}: {
  className?: string;
  tone?: "light" | "dark";
  withIcon?: boolean;
}) {
  return (
    <a
      href={SITE.email.href}
      className={cn(
        "group inline-flex items-center gap-2 font-semibold underline decoration-1 underline-offset-[5px] transition-colors",
        tone === "dark"
          ? "text-white decoration-white/40 hover:decoration-white"
          : "text-navy-950 decoration-navy-950/30 hover:text-signal-600 hover:decoration-signal-600",
        className,
      )}
    >
      {withIcon && <Mail aria-hidden className="h-4 w-4 shrink-0" />}
      {SITE.email.address}
    </a>
  );
}

/** Inline phone text link. */
export function PhoneText({
  className,
  tone = "light",
}: {
  className?: string;
  tone?: "light" | "dark";
}) {
  return (
    <a
      href={SITE.phone.href}
      className={cn(
        "tnum font-semibold underline decoration-1 underline-offset-[5px] transition-colors",
        tone === "dark"
          ? "text-white decoration-white/40 hover:decoration-white"
          : "text-navy-950 decoration-navy-950/30 hover:text-signal-600 hover:decoration-signal-600",
        className,
      )}
    >
      {SITE.phone.display}
    </a>
  );
}
