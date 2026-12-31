"use client";

import { getWhatsAppUrl } from "@/config/site";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

export function FloatingWhatsApp() {
  return (
    <aside aria-label="Quick contact" style={{ viewTransitionName: "site-whatsapp" }} className="fixed bottom-[calc(5.25rem+max(0.75rem,env(safe-area-inset-bottom)))] right-4 md:bottom-14 md:right-7 z-50 flex items-center gap-3 group">
      {/* Hover Tooltip (desktop) */}
      <span className="on-dark pointer-events-none hidden sm:inline-flex items-center rounded-full liquid-glass px-3.5 py-1.5 text-xs font-medium text-ink opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
        Chat on WhatsApp
      </span>

      <a
        href={getWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-[#ffffff] shadow-lg shadow-black/25 transition-transform duration-300 hover:scale-110 hover:bg-[#20bd5a] active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        <WhatsAppIcon className="relative h-7 w-7" />
      </a>
    </aside>
  );
}
