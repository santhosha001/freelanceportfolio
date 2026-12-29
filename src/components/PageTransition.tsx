"use client";

import { motion, useReducedMotion } from "framer-motion";
import { usePathname } from "next/navigation";
import { ReactNode, useState } from "react";

const EASE = [0.76, 0, 0.24, 1] as const;

export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const shouldReduceMotion = useReducedMotion();
  const [previousPath, setPreviousPath] = useState(pathname);
  const [cuts, setCuts] = useState(0);

  // Count page changes, so the cut plays between pages but never on first load.
  if (previousPath !== pathname) {
    setPreviousPath(pathname);
    setCuts(cuts + 1);
  }

  return (
    <>
      <main
        key={pathname}
        id="main-content"
        className="flex-1 relative z-10 pb-20 md:pb-0"
      >
        {children}
      </main>

      {cuts > 0 && !shouldReduceMotion && (
        <div
          key={cuts}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[60]"
        >
          <motion.div
            className="absolute inset-x-0 top-0 h-1/2 origin-top bg-[#111111]"
            initial={{ scaleY: 1 }}
            animate={{ scaleY: 0 }}
            transition={{ duration: 0.45, delay: 0.12, ease: EASE }}
          />
          <motion.div
            className="absolute inset-x-0 bottom-0 h-1/2 origin-bottom bg-[#111111]"
            initial={{ scaleY: 1 }}
            animate={{ scaleY: 0 }}
            transition={{ duration: 0.45, delay: 0.12, ease: EASE }}
          />
          <motion.div
            className="absolute inset-x-0 top-1/2 h-0.5 bg-signal"
            initial={{ scaleX: 0, opacity: 1 }}
            animate={{ scaleX: 1, opacity: 0 }}
            transition={{
              scaleX: { duration: 0.2, ease: "easeOut" },
              opacity: { duration: 0.15, delay: 0.25 },
            }}
          />
        </div>
      )}
    </>
  );
}
