"use client";

import Link from "next/link";
import { Mail, Phone, ArrowUpRight } from "lucide-react";
import { SITE_CONFIG, getWhatsAppUrl, getMailtoUrl } from "@/config/site";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { InstagramIcon } from "@/components/InstagramIcon";
import { BrandLogo } from "@/components/BrandLogo";

const FOOTER_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Me" },
  { href: "/skills", label: "Skills & Expertise" },
  { href: "/works", label: "Portfolio Works" },
  { href: "/contact", label: "Contact & Booking" },
];

export function Footer() {
  return (
    <footer className="on-dark relative z-10 border-t border-ink/20 bg-[#111111] text-ink overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-28 md:pb-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-ink/15">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <BrandLogo size="sm" />
              <span className="font-display text-lg font-medium tracking-[-0.03em] text-ink">
                {SITE_CONFIG.brandName}
              </span>
            </Link>
            <p className="text-sm text-ink/80 leading-relaxed max-w-sm">
              Freelance Video Editor &amp; Poster Designer with 2+ years of
              experience turning raw footage into high-retention visual stories
              that connect and convert.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-signal/35 bg-signal/20 px-3 py-1 text-xs text-ink">
              <span className="h-2 w-2 rounded-full bg-signal" />
              <span>Available for Projects &amp; Strategy Calls (8–10 PM IST)</span>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3 space-y-3">
            <h2 className="text-sm font-semibold text-ink">
              Navigation
            </h2>
            <ul className="space-y-2.5">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-ink/75 hover:text-ink transition-colors inline-flex items-center gap-1 group"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-signal" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact Column */}
          <div className="md:col-span-4 space-y-3">
            <h2 className="text-sm font-semibold text-ink">
              Direct Connect
            </h2>
            <div className="space-y-2.5">
              <a
                href={getMailtoUrl()}
                className="flex items-center gap-3 rounded-xl glass-amber-card px-4 py-3 text-sm text-ink/95 transition-all"
              >
                <Mail className="h-4 w-4 text-signal shrink-0" />
                <span className="truncate">{SITE_CONFIG.email}</span>
              </a>
              <a
                href={SITE_CONFIG.phoneHref}
                className="flex items-center gap-3 rounded-xl glass-amber-card px-4 py-3 text-sm text-ink/95 transition-all"
              >
                <Phone className="h-4 w-4 text-signal shrink-0" />
                <span>Call: {SITE_CONFIG.phoneDisplay}</span>
              </a>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-xl border border-[#25D366]/45 bg-[#25D366]/15 px-4 py-3 text-sm text-ink hover:bg-[#25D366]/25 transition-all"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#25D366] shrink-0" />
                <span>WhatsApp: {SITE_CONFIG.whatsappDisplay}</span>
              </a>
              <a
                href={SITE_CONFIG.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-xl glass-amber-card px-4 py-3 text-sm text-ink/95 transition-all"
              >
                <InstagramIcon className="h-4 w-4 text-signal shrink-0" />
                <span>Instagram: @sandy_editorfrnd</span>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ink/80">
          <p>
            © 2026 {SITE_CONFIG.brandName}. Crafted for visual storytelling.
          </p>
          <p>
            Strategy Calls: 8:00 PM – 10:00 PM IST
          </p>
        </div>
      </div>
    </footer>
  );
}
