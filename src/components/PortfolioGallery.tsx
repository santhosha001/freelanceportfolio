"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Play,
  X,
  Film,
  Clock,
  TrendingUp,
  Image as ImageIcon,
  Maximize2,
} from "lucide-react";
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_PROJECTS,
  POSTER_SLOTS,
  PortfolioProject,
  PosterSlot,
  ProjectCategory,
} from "@/data/portfolio";
import { FocusPull } from "@/components/FocusPull";
import { Tilt3DCard } from "@/components/Tilt3DCard";

// Only finished work is shown. A place appears by itself once its
// videoUrl or imageUrl is filled in inside src/data/portfolio.ts.
const VISIBLE_PROJECTS = PORTFOLIO_PROJECTS.filter((p) => p.videoUrl);
const VISIBLE_POSTERS = POSTER_SLOTS.filter((p) => p.imageUrl);
const VISIBLE_CATEGORIES = PORTFOLIO_CATEGORIES.filter(
  (c) => c === "All" || VISIBLE_PROJECTS.some((p) => p.category === c)
);

export function PortfolioGallery() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | ProjectCategory
  >("All");
  const [activeProject, setActiveProject] = useState<PortfolioProject | null>(
    null
  );
  const [activePoster, setActivePoster] = useState<PosterSlot | null>(null);
  // Popups render in <body> so the navbar and footer can't cover them.
  const [portalRoot, setPortalRoot] = useState<HTMLElement | null>(null);
  const modalOpen = activeProject !== null || activePoster !== null;
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const filteredProjects =
    selectedCategory === "All"
      ? VISIBLE_PROJECTS
      : VISIBLE_PROJECTS.filter((p) => p.category === selectedCategory);

  const openProject = (project: PortfolioProject) => {
    setPortalRoot(document.body);
    setActiveProject(project);
  };

  const openPoster = (poster: PosterSlot) => {
    setPortalRoot(document.body);
    setActivePoster(poster);
  };

  useEffect(() => {
    if (!modalOpen) return;
    const opener = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document
      .querySelector<HTMLElement>("[data-gallery-dialog] button")
      ?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveProject(null);
        setActivePoster(null);
        return;
      }
      if (e.key !== "Tab") return;
      const items = document.querySelectorAll<HTMLElement>(
        "[data-gallery-dialog] button, [data-gallery-dialog] video[controls]"
      );
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      opener?.focus({ preventScroll: true });
    };
  }, [modalOpen]);

  return (
    <div className="space-y-20">
      {/* PART 1: 9:16 VIDEO REELS & PROJECTS */}
      <div className="space-y-8">
        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-2.5">
          {VISIBLE_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-all duration-200 ${
                  active ? "btn-amber font-semibold" : "btn-amber-ghost"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <h2 className="sr-only">Video projects</h2>

        {/* 9:16 Vertical Video Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {filteredProjects.map((project, index) => {
              const isHovered = hoveredId === project.id;

              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35, delay: index * 0.03 }}
                  onMouseEnter={() => setHoveredId(project.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onClick={() => openProject(project)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      openProject(project);
                    }
                  }}
                  className="focus:outline-none focus-visible:ring-2 focus-visible:ring-signal rounded-xl"
                >
                  <Tilt3DCard
                    maxTilt={7}
                    className="group cursor-pointer rounded-xl glass-amber-card overflow-hidden transition-all duration-300"
                  >
                    {/* 9:16 Video Thumbnail / Hover Preview Area */}
                    <div className="relative aspect-[9/16] w-full overflow-hidden bg-panel">
                      {project.thumbnailUrl ? (
                        <Image
                          src={project.thumbnailUrl}
                          alt={project.title}
                          fill
                          quality={90}
                          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="relative h-full w-full flex flex-col justify-between p-4 bg-gradient-to-b from-[#2b2622] to-[#111111]">
                          <div className="flex items-center justify-between">
                            <span className="font-mono-code text-[10px] uppercase tracking-[0.2em] text-ink/80 rounded-full border border-ink/20 bg-ink/10 px-2.5 py-0.5">
                              VIDEO #{String(project.slotNumber).padStart(2, "0")}
                            </span>
                            <span className="font-mono-code text-[10px] text-ink/80 bg-ink/10 px-2 py-0.5 rounded-md border border-ink/15">
                              Coming soon
                            </span>
                          </div>

                          <div className="flex items-end gap-1 h-10 opacity-45 group-hover:opacity-90 transition-opacity">
                            {[45, 80, 55, 95, 65, 88, 40, 72, 60].map(
                              (h, i) => (
                                <span
                                  key={i}
                                  className="w-1 rounded-full bg-gradient-to-t from-ink to-signal transition-all duration-300"
                                  style={{
                                    height: isHovered
                                      ? `${Math.min(100, h + 10)}%`
                                      : `${h * 0.55}%`,
                                  }}
                                />
                              )
                            )}
                          </div>
                        </div>
                      )}

                      {/* Auto-playing muted video preview on hover when videoUrl is provided */}
                      {project.previewUrl && isHovered && (
                        <video
                          src={project.previewUrl}
                          autoPlay
                          muted
                          loop
                          playsInline
                          className="absolute inset-0 h-full w-full object-cover z-10"
                        />
                      )}

                      {project.previewUrl && isHovered && (
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-0 bottom-0 z-30 h-1.5 overflow-hidden bg-[#111111]"
                        >
                          <span className="preview-playhead absolute inset-0 -left-full bg-signal" />
                        </span>
                      )}

                      {project.videoUrl && (
                        <span className="absolute right-3 top-3 z-30 rounded-md liquid-glass px-2 py-1 font-mono-code text-xs text-ink">
                          {project.duration}
                        </span>
                      )}

                      {/* Center Play Button Overlay */}
                      <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/10 group-hover:bg-black/0 transition-colors">
                        <span className="flex h-14 w-14 items-center justify-center rounded-full liquid-lens transition-transform duration-300 group-hover:scale-110">
                          <Play className="h-5 w-5 fill-current ml-0.5" />
                        </span>
                      </div>
                    </div>

                    {/* Card Details */}
                    <div className="p-4 sm:p-5 space-y-2.5">
                      <h3 className="font-display text-base font-medium text-ink/95 group-hover:text-signal-text transition-colors line-clamp-1">
                        {project.title}
                      </h3>

                      <p className="text-xs font-light text-ink/80 leading-relaxed line-clamp-2">
                        {project.description}
                      </p>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs text-ink/80 truncate">
                          {project.category}
                        </span>
                        {/* Results only show once the real video is added */}
                        {project.videoUrl && project.metric && (
                          <span className="inline-flex items-center gap-1 text-[10px] font-mono-code text-ink bg-signal/30 border border-signal/40 px-2 py-0.5 rounded-full shrink-0">
                            <TrendingUp className="h-3 w-3 text-ink" />
                            {project.metric}
                          </span>
                        )}
                      </div>
                    </div>
                  </Tilt3DCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* PART 2: DEDICATED 10-SLOT POSTER DESIGN SECTION */}
      <section className="pt-14 border-t border-ink/15 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <h2 className="font-display text-3xl sm:text-5xl font-medium tracking-[-0.04em] text-ink/95"><FocusPull>
            Poster Designs
          </FocusPull></h2>
          <p className="text-sm font-light text-ink/80 max-w-md">
            Promotional posters, YouTube thumbnails, cover art, and social
            creatives. Click any poster to view it full-size.
          </p>
        </div>

        {/* Poster grid */}
        <div className="scroll-rise grid grid-cols-2 lg:grid-cols-4 gap-4">
          {VISIBLE_POSTERS.map((poster) => (
            <div
              key={poster.id}
              onClick={() => openPoster(poster)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  openPoster(poster);
                }
              }}
              className="focus:outline-none focus-visible:ring-2 focus-visible:ring-signal rounded-xl"
            >
              <Tilt3DCard
                maxTilt={7}
                className="group cursor-pointer rounded-xl glass-amber-card overflow-hidden"
              >
                <div className="relative aspect-[1414/2000] w-full overflow-hidden bg-panel">
                  {poster.imageUrl ? (
                    <Image
                      src={poster.imageUrl}
                      alt={poster.title}
                      fill
                      quality={90}
                      sizes="(min-width: 1024px) 25vw, 50vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="h-full w-full flex flex-col justify-between p-4 bg-gradient-to-b from-[#2b2622] to-[#111111]">
                      <span className="self-start font-mono-code text-[10px] uppercase tracking-widest text-ink/80 rounded-full border border-ink/20 bg-ink/10 px-2.5 py-0.5">
                        POSTER #{String(poster.slotNumber).padStart(2, "0")}
                      </span>
                      <div className="flex items-center justify-center">
                        <span className="flex h-11 w-11 items-center justify-center rounded-xl btn-amber group-hover:scale-110 transition-transform">
                          <Maximize2 className="h-4 w-4" />
                        </span>
                      </div>
                      <span className="font-mono-code text-[10px] text-ink truncate">
                        {poster.category}
                      </span>
                    </div>
                  )}
                </div>

                <div className="p-3.5 space-y-1">
                  <h3 className="font-display text-sm font-medium text-ink/95 group-hover:text-signal-text transition-colors line-clamp-1">
                    {poster.title}
                  </h3>
                  <p className="text-[11px] font-light text-ink/80 line-clamp-1">
                    {poster.category}
                  </p>
                </div>
              </Tilt3DCard>
            </div>
          ))}
        </div>
      </section>

      {/* Lightbox 9:16 Video Player Modal */}
      {portalRoot && createPortal(
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            data-gallery-dialog
            role="dialog"
            aria-modal="true"
            aria-label={activeProject.title}
            className="fixed inset-0 z-50 flex items-center justify-center liquid-scrim p-4 sm:p-6 overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md rounded-2xl glass-amber-card  overflow-hidden shadow-2xl my-auto"
            >
              <div className="flex items-center justify-between px-5 py-4 border-b border-ink/10">
                <div className="min-w-0">
                  <h3 className="font-display text-base font-medium text-ink truncate">
                    {activeProject.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-ink/80">
                    {activeProject.category}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  aria-label="Close project player"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ink/15 bg-ink/[0.04] text-ink hover:bg-signal hover:text-[#ffffff] transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="relative aspect-[9/16] max-h-[68dvh] w-full bg-black mx-auto">
                {activeProject.videoUrl ? (
                  <video
                    src={activeProject.videoUrl}
                    poster={activeProject.thumbnailUrl || undefined}
                    controls
                    autoPlay
                    playsInline
                    preload="auto"
                    className="h-full w-full object-contain"
                  />
                ) : (
                  <div className="h-full w-full flex flex-col items-center justify-center p-6 text-center bg-[#111111]">
                    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl btn-amber">
                      <Film className="h-7 w-7" />
                    </div>
                    <p className="font-display text-lg font-medium text-ink">
                      Video coming soon
                    </p>
                    <p className="mt-2 text-xs text-ink/80">
                      This project is being prepared for the portfolio. Message
                      me on WhatsApp to see samples now.
                    </p>
                  </div>
                )}
              </div>

              <div className="p-5 space-y-3">
                <p className="text-xs sm:text-sm font-light text-ink/80 leading-relaxed">
                  {activeProject.description}
                </p>
                {activeProject.videoUrl && (
                <div className="flex items-center justify-between pt-2 border-t border-ink/10 text-xs font-mono-code text-ink/80">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-ink" />
                    {activeProject.duration}
                  </span>
                  {activeProject.metric && (
                    <span className="inline-flex items-center gap-1.5 text-ink">
                      <TrendingUp className="h-3.5 w-3.5" />
                      {activeProject.metric}
                    </span>
                  )}
                </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>,
      portalRoot
      )}

      {/* Lightbox Poster Modal */}
      {portalRoot && createPortal(
      <AnimatePresence>
        {activePoster && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActivePoster(null)}
            data-gallery-dialog
            role="dialog"
            aria-modal="true"
            aria-label={activePoster.title}
            className="fixed inset-0 z-50 flex items-center justify-center liquid-scrim p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg rounded-2xl glass-amber-card  overflow-hidden shadow-2xl"
            >
              <div className="flex items-center justify-between px-5 py-4 border-b border-ink/10">
                <div>
                  <h3 className="font-display text-base font-medium text-ink">
                    {activePoster.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-ink/80">
                    {activePoster.category}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActivePoster(null)}
                  aria-label="Close poster preview"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/15 bg-ink/[0.04] text-ink hover:bg-signal hover:text-[#ffffff] transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="relative aspect-[1414/2000] max-h-[72dvh] w-full bg-black flex items-center justify-center">
                {activePoster.imageUrl ? (
                  <Image
                    src={activePoster.imageUrl}
                    alt={activePoster.title}
                    fill
                    unoptimized
                    className="object-contain"
                  />
                ) : (
                  <div className="p-8 text-center">
                    <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-xl btn-amber">
                      <ImageIcon className="h-7 w-7" />
                    </div>
                    <p className="font-display text-lg font-medium text-ink">
                      Poster coming soon
                    </p>
                    <p className="mt-2 text-xs text-ink/80">
                      This design is being prepared for the portfolio. Message
                      me on WhatsApp to see samples now.
                    </p>
                  </div>
                )}
              </div>

              <div className="p-5">
                <p className="text-xs sm:text-sm font-light text-ink/80">
                  {activePoster.description}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>,
      portalRoot
      )}
    </div>
  );
}
