"use client";

import { usePathname } from "next/navigation";
import { ReactNode, ViewTransition } from "react";

/**
 * Page change: a whip pan, the fast camera swipe between two shots.
 * Menu links to an earlier page are tagged "nav-back" and pan the other way.
 */
const WHIP = { "nav-back": "whip-back", default: "whip-forward" };

export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <ViewTransition key={pathname} enter={WHIP} exit={WHIP} default="none">
      <main
        id="main-content"
        className="flex-1 relative z-10 pb-20 md:pb-0"
      >
        {children}
      </main>
    </ViewTransition>
  );
}
