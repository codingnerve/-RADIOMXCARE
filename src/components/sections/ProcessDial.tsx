"use client";

import { useRef } from "react";
import { m, useInView } from "framer-motion";
import { STEPS } from "@/data/steps";
import { cn } from "@/lib/utils";

/**
 * Three steps laid out along a tuner scale. On desktop a "needle" sweeps from
 * step 1 to step 3 once, as the section scrolls into view. On mobile the same
 * scale runs vertically down the left edge.
 */
export function ProcessDial({ detailed = false }: { detailed?: boolean }) {
  const ref = useRef<HTMLOListElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -20% 0px" });

  return (
    <div className="relative">
      {/* Desktop scale */}
      <div aria-hidden className="relative mb-10 hidden text-navy-950 md:block">
        <div className="ruler-lg" />
        <div
          className="absolute -top-3 bottom-0 ml-[5px] w-px bg-signal-500"
          style={{
            left: inView ? "calc(66.667% + 1.333rem)" : "0%",
            transition: "left 2.2s cubic-bezier(0.65, 0, 0.35, 1) 0.2s",
          }}
        >
          <span className="absolute -left-[5px] -top-1 block h-[11px] w-[11px] rounded-full bg-signal-500 ring-4 ring-signal-500/20" />
        </div>
      </div>

      <ol ref={ref} className="relative grid gap-0 md:grid-cols-3 md:gap-8">
        {/* Mobile vertical scale */}
        <span aria-hidden className="absolute bottom-3 left-[1.15rem] top-3 w-px bg-line md:hidden" />
        {STEPS.map((s, i) => (
          <m.li
            key={s.n}
            className="relative pb-12 pl-14 last:pb-0 md:pb-0 md:pl-0"
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            transition={{ duration: 0.65, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            <span
              aria-hidden
              className="absolute left-0 top-1 grid h-9 w-9 place-items-center rounded-full border border-signal-500 bg-white font-display text-xs font-bold text-signal-600 md:hidden"
            >
              {s.n}
            </span>
            <span
              aria-hidden
              className="tnum hidden font-display text-[5.5rem] font-extrabold leading-none tracking-[-0.06em] text-transparent md:block lg:text-[7rem]"
              style={{ WebkitTextStroke: "1.5px #1e63ff" }}
            >
              {s.n}
            </span>
            <h3 className="font-display text-2xl font-extrabold tracking-[-0.025em] text-navy-950 md:mt-4 lg:text-[1.75rem]">
              <span className="sr-only">Step {i + 1}: </span>
              {s.title}
            </h3>
            <p className={cn("mt-3 font-semibold text-navy-950/90")}>{s.short}</p>
            {detailed && <p className="mt-3 leading-relaxed">{s.long}</p>}
          </m.li>
        ))}
      </ol>
    </div>
  );
}
