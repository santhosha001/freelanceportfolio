"use client";

import { useRef } from "react";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "framer-motion";

const FPS = 30;
const TOTAL_FRAMES = 60 * FPS;

const pad = (n: number) => String(n).padStart(2, "0");

function toTimecode(progress: number) {
  const frame = Math.round(Math.min(1, Math.max(0, progress)) * TOTAL_FRAMES);
  const seconds = Math.floor(frame / FPS);
  return `00:${pad(Math.floor(seconds / 60))}:${pad(seconds % 60)}:${pad(frame % FPS)}`;
}

/** The page is the timeline: scrolling moves the playhead and timecode. */
export function TimelineScrubber() {
  const timecode = useRef<HTMLSpanElement | null>(null);
  const { scrollYProgress } = useScroll();
  const x = useTransform(scrollYProgress, (v) => `${v * 100}%`);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (timecode.current) timecode.current.textContent = toTimecode(v);
  });

  return (
    <div
      aria-hidden="true"
      className="on-dark pointer-events-none fixed inset-x-0 bottom-[calc(3.55rem+max(0.45rem,env(safe-area-inset-bottom)))] z-[45] flex h-[3px] items-stretch bg-[#111111] md:bottom-0 md:h-8 md:border-t md:border-ink/20"
    >
      <span className="hidden w-32 shrink-0 items-center justify-center border-r border-ink/20 font-mono-code text-xs tabular-nums text-ink md:flex">
        <span ref={timecode}>00:00:00:00</span>
      </span>
      <div className="relative flex-1 overflow-hidden">
        <div className="timeline-ticks absolute inset-x-0 bottom-0 hidden h-3 md:block" />
        <motion.div
          style={{ scaleX: scrollYProgress }}
          className="absolute inset-0 origin-left bg-signal/80 md:bg-signal/30"
        />
        <motion.div style={{ x }} className="absolute inset-0">
          <span className="absolute inset-y-0 left-0 w-0.5 bg-signal" />
        </motion.div>
      </div>
    </div>
  );
}
