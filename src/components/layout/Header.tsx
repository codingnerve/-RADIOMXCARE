"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { Phone } from "lucide-react";
import { NAV_LINKS, SITE } from "@/data/site";
import { Logo } from "@/components/ui/Logo";
import { MobileNavigation } from "./MobileNavigation";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  // The menu is "open" only for the path it was opened on, so navigating closes it without an effect.
  const [openAt, setOpenAt] = useState<string | null>(null);
  const open = openAt === pathname;
  const [scrolled, setScrolled] = useState(false);
  const close = useCallback(() => setOpenAt(null), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
    <header
      className={cn(
        "sticky top-0 z-30 border-b bg-white/95 backdrop-blur-md transition-shadow duration-300",
        scrolled ? "border-line shadow-[0_8px_24px_-18px_rgba(7,14,34,0.45)]" : "border-transparent",
      )}
    >
      <div className="shell flex h-[4.25rem] items-center justify-between gap-6 lg:h-20">
        <Link href="/" aria-label="RadioMXCare home" className="shrink-0 rounded-sm">
          <Logo priority />
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1 xl:gap-2">
            {NAV_LINKS.map((link) => {
              const active =
                link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "group relative inline-flex min-h-11 items-center px-3 font-display text-[0.9375rem] font-semibold tracking-[-0.005em] transition-colors xl:px-4",
                      active ? "text-navy-950" : "text-body hover:text-navy-950",
                    )}
                  >
                    {link.label}
                    <span
                      aria-hidden
                      className={cn(
                        "absolute inset-x-3 bottom-1.5 h-0.5 origin-left bg-signal-500 transition-transform duration-300 ease-out xl:inset-x-4",
                        active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                      )}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={SITE.phone.href}
            className="group hidden min-h-11 items-center gap-2.5 rounded-sm bg-navy-950 px-5 py-2.5 font-display text-[0.9375rem] font-bold text-white transition-colors hover:bg-signal-600 sm:inline-flex"
            aria-label={`Call support ${SITE.phone.display}`}
          >
            <Phone
              aria-hidden
              className="h-4 w-4 text-cyan-400 transition-transform duration-300 group-hover:-rotate-12 group-hover:text-white"
              strokeWidth={2.4}
            />
            <span className="tnum">Call {SITE.phone.display}</span>
          </a>
          <a
            href={SITE.phone.href}
            className="grid h-11 w-11 place-items-center rounded-sm bg-navy-950 text-white sm:hidden"
            aria-label={`Call support ${SITE.phone.display}`}
          >
            <Phone aria-hidden className="h-[1.15rem] w-[1.15rem] text-cyan-400" strokeWidth={2.4} />
          </a>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-sm text-navy-950 hover:bg-mist lg:hidden"
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpenAt(pathname)}
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
              <path d="M4 7h16M4 12h10M4 17h16" />
            </svg>
          </button>
        </div>
      </div>
    </header>
    {/* Sibling, not child: backdrop-blur on the header would trap fixed positioning. */}
    <MobileNavigation open={open} pathname={pathname} onClose={close} />
    </>
  );
}
