"use client";

import { m } from "framer-motion";

type EnterProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  x?: number;
  scale?: number;
  duration?: number;
};

/** Mount-time entrance (for above-the-fold content). Plays once. */
export function Enter({
  children,
  className,
  delay = 0,
  y = 18,
  x = 0,
  scale = 1,
  duration = 0.8,
}: EnterProps) {
  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y, x, scale }}
      animate={{ opacity: 1, y: 0, x: 0, scale: 1 }}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </m.div>
  );
}
