"use client";

import { motion } from "framer-motion";

interface MonoContextStripProps {
  index: string;
  section: string;
  tag: string;
}

export function MonoContextStrip({
  index,
  section,
  tag,
}: MonoContextStripProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="flex items-center justify-between gap-3 font-mono-code text-[10px] sm:text-[11px] uppercase tracking-[0.22em] sm:tracking-[0.275em] text-ink/45 whitespace-nowrap overflow-hidden"
    >
      <div className="flex items-center gap-2.5 shrink-0">
        <span>{index}</span>
        <motion.span
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
          style={{ transformOrigin: "left center" }}
          className="inline-block h-px w-6 sm:w-10 bg-ink/30"
        />
      </div>

      <span className="truncate text-center">{`// ${section}`}</span>

      <span className="shrink-0 text-right">{tag}</span>
    </motion.div>
  );
}
