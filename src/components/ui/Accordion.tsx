"use client";

import { useId, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { Plus } from "lucide-react";
import type { FaqItem } from "@/types";
import { cn } from "@/lib/utils";

type AccordionProps = {
  items: FaqItem[];
  tone?: "light" | "dark";
  /** Index open on first render; -1 for none. */
  defaultOpen?: number;
  idPrefix?: string;
};

export function Accordion({ items, tone = "light", defaultOpen = -1, idPrefix }: AccordionProps) {
  const [open, setOpen] = useState<number>(defaultOpen);
  const uid = useId();
  const prefix = idPrefix ?? uid;
  const dark = tone === "dark";

  return (
    <div className={cn("divide-y border-y", dark ? "divide-white/15 border-white/15" : "divide-line border-line")}>
      {items.map((item, i) => {
        const isOpen = open === i;
        const buttonId = `${prefix}-btn-${i}`;
        const panelId = `${prefix}-panel-${i}`;
        return (
          <div key={item.q}>
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="group flex w-full items-start gap-5 py-5 text-left sm:py-6"
              >
                <span
                  className={cn(
                    "tnum mt-1 hidden w-8 shrink-0 font-display text-sm font-bold sm:block",
                    isOpen ? "text-signal-500" : dark ? "text-muted-on-dark" : "text-navy-600/60",
                  )}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className={cn(
                    "flex-1 font-display text-[1.0625rem] font-bold leading-snug tracking-[-0.01em] transition-colors sm:text-xl",
                    dark ? "text-white" : "text-navy-950",
                    !isOpen && "group-hover:text-signal-500",
                  )}
                >
                  {item.q}
                </span>
                <span
                  aria-hidden
                  className={cn(
                    "mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full border transition-colors duration-300",
                    isOpen
                      ? "border-signal-500 bg-signal-500 text-white"
                      : dark
                        ? "border-white/30 text-white group-hover:border-white"
                        : "border-navy-950/20 text-navy-950 group-hover:border-navy-950",
                  )}
                >
                  <Plus
                    className={cn("h-4 w-4 transition-transform duration-300", isOpen && "rotate-45")}
                    strokeWidth={2.4}
                  />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <m.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  key="panel"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p
                    className={cn(
                      "max-w-3xl pb-7 pr-12 leading-relaxed sm:pl-[3.25rem]",
                      dark ? "text-muted-on-dark" : "text-body",
                    )}
                  >
                    {item.a}
                  </p>
                </m.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
