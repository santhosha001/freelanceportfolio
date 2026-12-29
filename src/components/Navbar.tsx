"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  ArrowUpRight,
  Home,
  User,
  Scissors,
  Film,
  Mail,
} from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { BrandLogo } from "@/components/BrandLogo";

const NAV_LINKS = [
  { href: "/", label: "Home", shortLabel: "Home", icon: Home },
  { href: "/about", label: "About Me", shortLabel: "About", icon: User },
  { href: "/skills", label: "Skills", shortLabel: "Skills", icon: Scissors },
  { href: "/works", label: "Works", shortLabel: "Works", icon: Film },
  { href: "/contact", label: "Contact", shortLabel: "Contact", icon: Mail },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Glass bar once scrolled or while the phone menu is open.
  const glassBar = scrolled || mobileOpen;
  // Over the home video the text is beige too.
  const onDark = glassBar || pathname === "/";

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-150 ${onDark ? "on-dark" : ""} ${
          glassBar
            ? "liquid-glass liquid-glass-bar py-3"
            : "py-5 bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Official Brand Logo & Name */}
          <Link
            href="/"
            className="group flex items-center gap-3"
          >
            <span className="transition-transform duration-300 group-hover:scale-105">
              <BrandLogo size="md" />
            </span>
            <div className="flex flex-col">
              <span className="font-display text-base sm:text-lg font-bold tracking-[-0.03em] text-ink">
                {SITE_CONFIG.brandName}
              </span>
              <span className="text-xs text-ink/80 hidden sm:block">
                Video, motion and posters
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className={`hidden md:flex items-center gap-1 rounded-full px-2 py-1.5 ${
              glassBar
                ? ""
                : onDark
                  ? "liquid-glass"
                  : "liquid-glass liquid-glass-light"
            }`}
          >
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative px-4 py-1.5 text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? "text-ink font-semibold"
                      : "text-ink/75 hover:text-ink"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      transition={{
                        duration: 0.6,
                        ease: [0.65, 0, 0.35, 1],
                      }}
                      className={`absolute left-3 right-3 -bottom-0.5 h-[2px] rounded-full ${
                        onDark && !glassBar ? "bg-ink" : "bg-signal"
                      }`}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="hidden md:inline-flex items-center gap-1.5 rounded-full btn-amber px-4 py-2 text-sm font-semibold transition-all duration-200 hover:scale-[1.03] active:scale-95"
            >
              <span>Book a Call</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={
                mobileOpen ? "Close navigation menu" : "Open navigation menu"
              }
              aria-expanded={mobileOpen}
              className="md:hidden inline-flex items-center justify-center h-10 w-10 rounded-xl border border-ink/30 bg-ink/5 text-ink hover:bg-ink/10 transition-colors"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
              className="md:hidden overflow-hidden"
            >
              <nav
                aria-label="Mobile Navigation"
                className="px-4 pt-3 pb-6 flex flex-col gap-1.5"
              >
                {NAV_LINKS.map((link) => {
                  const isActive =
                    link.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(link.href);

                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      aria-current={isActive ? "page" : undefined}
                      className={`flex items-center justify-between px-4 py-3 rounded-xl text-base font-medium transition-all ${
                        isActive
                          ? "bg-ink/15 text-ink font-semibold"
                          : "text-ink/75 hover:bg-ink/[0.06] hover:text-ink"
                      }`}
                    >
                      <span>{link.label}</span>
                      {isActive && (
                        <span className="h-1.5 w-1.5 rounded-full bg-signal" />
                      )}
                    </Link>
                  );
                })}

                <Link
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="mt-3 flex items-center justify-center gap-2 rounded-xl btn-amber px-4 py-3 text-sm font-bold"
                >
                  <span>Let&apos;s Work Together</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Static Mobile Bottom Navigation (Outside <header> so it NEVER shifts on scroll) */}
      <nav
        aria-label="Mobile Bottom Navigation"
        className="on-dark md:hidden fixed bottom-0 inset-x-0 z-40 liquid-glass liquid-glass-bar px-2 pt-1.5 pb-[max(0.45rem,env(safe-area-inset-bottom))] "
      >
        <div className="grid grid-cols-5 items-center">
          {NAV_LINKS.map((link) => {
            const Icon = link.icon;
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);

            return (
              <Link
                key={`mobile-tab-${link.href}`}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={`relative flex flex-col items-center justify-center gap-1 py-1.5 text-[11px] font-medium transition-colors ${
                  isActive ? "text-ink" : "text-ink/80 hover:text-ink/85"
                }`}
              >
                {isActive && (
                  <span className="absolute top-0 h-[2px] w-7 rounded-full bg-signal" />
                )}
                <Icon
                  className={`h-[18px] w-[18px] transition-transform ${
                    isActive ? "text-signal scale-105" : ""
                  }`}
                />
                <span className={isActive ? "font-semibold" : ""}>
                  {link.shortLabel}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
