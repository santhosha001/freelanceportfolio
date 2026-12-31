"use client";

import { useEffect, useRef, useState } from "react";
import type { SceneOptions } from "@/components/models/scene";

interface Model3DProps extends Omit<SceneOptions, "still"> {
  className?: string;
}

/**
 * Decorative 3D model. The 3D code downloads only when the model is close to
 * the screen, and the space closes up if the browser can't draw 3D.
 */
export function Model3D({ className = "", ...options }: Model3DProps) {
  const host = useRef<HTMLDivElement | null>(null);
  const latest = useRef(options);
  const [state, setState] = useState<"waiting" | "ready" | "failed">("waiting");

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let stop: (() => void) | undefined;
    let cancelled = false;

    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        near.disconnect();
        import("@/components/models/scene")
          .then(({ mountScene }) => {
            if (cancelled) return;
            stop = mountScene(el, {
              ...latest.current,
              still: matchMedia("(prefers-reduced-motion: reduce)").matches,
            });
            setState("ready");
          })
          .catch(() => {
            if (!cancelled) setState("failed");
          });
      },
      { rootMargin: "300px" }
    );
    near.observe(el);

    return () => {
      cancelled = true;
      near.disconnect();
      stop?.();
    };
  }, []);

  if (state === "failed") return null;

  return (
    <div aria-hidden="true" data-model={options.kind} className={`relative ${className}`}>
      <div
        ref={host}
        className={`absolute inset-0 transition-opacity duration-500 ${
          state === "ready" ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  );
}
