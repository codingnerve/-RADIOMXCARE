"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { AnimatePresence, m } from "framer-motion";
import { Mail, Phone } from "lucide-react";
import { NAV_LINKS, SITE } from "@/data/site";
import { Logo } from "@/components/ui/Logo";
import { cn } from "@/lib/utils";

type Props = {
  open: boolean;
  pathname: string;
  onClose: () => void;
};

export function MobileNavigation({ open, pathname, onClose }: Props) {
  const panelRef = useRef<HTMLDivElement>(null);

  // Lock page scroll and close on Escape while open.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && panelRef.current) {
        const focusables = panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled])',
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    panelRef.current?.querySelector<HTMLElement>("a")?.focus();
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <m.button
            type="button"
            aria-label="Close menu"
            tabIndex={-1}
            onClick={onClose}
            className="fixed inset-0 top-0 z-40 cursor-default bg-ink/60 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          />
          <m.div
            ref={panelRef}
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="on-dark fixed inset-x-0 top-0 z-50 flex h-dvh flex-col overflow-y-auto bg-navy-950 text-white lg:hidden"
            initial={{ y: "-6%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "-4%", opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="shell flex items-center justify-between pb-2 pt-4">
              <Link href="/" onClick={onClose} aria-label="RadioMXCare home" className="rounded-sm">
                <Logo tone="white" className="h-8 sm:h-8 xl:h-8" />
              </Link>
              <button
                type="button"
                onClick={onClose}
                className="-mr-2 grid h-11 w-11 place-items-center rounded-sm text-white hover:bg-white/10"
                aria-label="Close menu"
              >
                <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
                  <path d="M5 5l14 14M19 5L5 19" />
                </svg>
              </button>
            </div>

            <nav aria-label="Mobile" className="shell mt-2">
              <ul className="divide-y divide-white/10 border-y border-white/10">
                {NAV_LINKS.map((link, i) => {
                  const active =
                    link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
                  return (
                    <m.li
                      key={link.href}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.06 + i * 0.04, duration: 0.3 }}
                    >
                      <Link
                        href={link.href}
                        onClick={onClose}
                        aria-current={active ? "page" : undefined}
                        className="group flex min-h-14 items-center gap-4 py-3.5"
                      >
                        <span className="tnum w-7 font-display text-xs font-bold text-signal-300">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span
                          className={cn(
                            "font-display text-2xl font-extrabold tracking-[-0.025em]",
                            active ? "text-cyan-400" : "text-white",
                          )}
                        >
                          {link.label}
                        </span>
                      </Link>
                    </m.li>
                  );
                })}
              </ul>
            </nav>

            <div className="shell mt-8 pb-8">
              <a
                href={SITE.phone.href}
                className="flex min-h-14 items-center justify-center gap-3 rounded-sm bg-amber px-6 py-3.5 font-display text-lg font-bold text-navy-950 shadow-call"
              >
                <Phone aria-hidden className="h-5 w-5" strokeWidth={2.4} />
                <span className="tnum">Call {SITE.phone.display}</span>
              </a>
              <a
                href={SITE.email.href}
                className="mt-4 flex min-h-11 items-center justify-center gap-2 text-sm font-semibold text-muted-on-dark hover:text-white"
              >
                <Mail aria-hidden className="h-4 w-4" />
                {SITE.email.address}
              </a>
            </div>
          </m.div>
        </>
      )}
    </AnimatePresence>
  );
}
