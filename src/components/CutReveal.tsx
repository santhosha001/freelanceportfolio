"use client";

import { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

const EASE = [0.76, 0, 0.24, 1] as const;

/** Heading reveal: a red playhead scrubs across and uncovers the text. */
export function CutReveal({ children }: { children: ReactNode }) {
  const duration = useReducedMotion() ? 0 : 0.85;

  return (
    <motion.span
      className="relative block"
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: "-40px" }}
    >
      <motion.span
        className="block"
        variants={{
          hidden: { clipPath: "inset(-15% 100% -15% -2%)" },
          shown: { clipPath: "inset(-15% -2% -15% -2%)" },
        }}
        transition={{ duration, ease: EASE }}
      >
        {children}
      </motion.span>
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 w-[3px] bg-signal"
        variants={{
          hidden: { left: "0%", opacity: 0 },
          shown: { left: "100%", opacity: [0, 1, 1, 0] },
        }}
        transition={{ duration, ease: EASE }}
      />
    </motion.span>
  );
}
