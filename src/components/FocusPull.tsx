"use client";

import { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

/** Heading reveal: the text comes into focus, like a lens pulling focus. */
export function FocusPull({ children }: { children: ReactNode }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.span
      className="block"
      initial={{ opacity: 0, y: 16, filter: "blur(12px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: reduceMotion ? 0 : 0.7, ease: [0.23, 1, 0.32, 1] }}
    >
      {children}
    </motion.span>
  );
}
