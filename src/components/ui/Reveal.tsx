"use client";

import { m } from "framer-motion";
import type { ElementType } from "react";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  x?: number;
  as?: "div" | "li" | "section" | "article" | "p" | "span";
};

/** Subtle scroll reveal. Fades and lifts once, never loops. */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 22,
  x = 0,
  as = "div",
}: RevealProps) {
  const Component = (m as unknown as Record<string, ElementType>)[as];
  return (
    <Component
      className={className}
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Component>
  );
}
