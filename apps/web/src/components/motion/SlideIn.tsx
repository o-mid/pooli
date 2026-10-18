"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

type Direction = "top" | "bottom" | "left" | "right";

/**
 * Marketing entrance only. Ease-out, no bounce.
 * Reduced motion renders the final state with no transform.
 */
export function SlideIn({
  children,
  direction = "top",
  delay = 0,
  duration = 0.45,
  trigger = "view",
  className = "",
}: {
  children: ReactNode;
  direction?: Direction;
  delay?: number;
  duration?: number;
  /** Hero copy animates on load; lower sections wait until they enter view. */
  trigger?: "load" | "view";
  className?: string;
}) {
  const reduce = useReducedMotion();
  const y = direction === "top" ? 18 : direction === "bottom" ? -18 : 0;
  const x = direction === "left" ? 18 : direction === "right" ? -18 : 0;

  if (reduce) {
    return <div className={className}>{children}</div>;
  }

  const transition = { duration, delay, ease: [0.16, 1, 0.3, 1] as const };

  if (trigger === "load") {
    return (
      <motion.div
        className={className}
        initial={{ opacity: 0, y, x }}
        animate={{ opacity: 1, y: 0, x: 0 }}
        transition={transition}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={transition}
    >
      {children}
    </motion.div>
  );
}
