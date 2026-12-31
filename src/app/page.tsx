"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Play, Calendar } from "lucide-react";
import { HeroMediaShowcase } from "@/components/HeroMediaShowcase";
import { TimelineStrip } from "@/components/TimelineStrip";
import { HeroScrubVideo } from "@/components/HeroScrubVideo";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { FocusPull } from "@/components/FocusPull";
import { Tilt3DCard } from "@/components/Tilt3DCard";
import { Model3D } from "@/components/models/Model3D";
import {
  HolographicWireframeIcon,
  HoloIconVariant,
} from "@/components/HolographicWireframeIcon";
import { PORTFOLIO_PROJECTS, POSTER_SLOTS } from "@/data/portfolio";

const SERVICES: Array<{
  title: string;
  description: string;
  variant: HoloIconVariant;
}> = [
  {
    title: "Short-Form Video Editing",
    description:
      "Scroll-stopping Instagram Reels and Shorts engineered with 3-second hooks and retention pacing.",
    variant: "shortform",
  },
  {
    title: "Long-Form Video Editing",
    description:
      "Story-driven YouTube videos and podcasts crafted to hold viewer attention from intro to CTA.",
    variant: "longform",
  },
  {
    title: "Motion Graphics",
    description:
      "Kinetic typography, custom 2D animations, and dynamic transitions that elevate visual clarity.",
    variant: "motion",
  },
  {
    title: "Professional Color Grading",
    description:
      "Cinematic color correction and mood-based LUT styling for a cohesive, high-budget look.",
    variant: "color",
  },
  {
    title: "Poster Designing",
    description:
      "High-impact promotional posters, launch key visuals, and click-worthy thumbnails.",
    variant: "poster",
  },
  {
    title: "Branding & Visual Identity",
    description:
      "Consistent typography, color systems, and motion templates so your brand stands out.",
    variant: "branding",
  },
];

// The 3D phone plays the short previews of the real reels, one after another.
const PHONE_CLIPS = PORTFOLIO_PROJECTS.flatMap((p) =>
  p.previewUrl && p.thumbnailUrl
    ? [{ video: p.previewUrl, thumbnail: p.thumbnailUrl }]
    : []
).slice(0, 4);
const PHONE_POSTERS = POSTER_SLOTS.flatMap((p) =>
  p.imageUrl
    ? [`/_next/image?url=${encodeURIComponent(p.imageUrl)}&w=640&q=75`]
    : []
).slice(0, 2);

export default function HomePage() {
  const featuredWorks = PORTFOLIO_PROJECTS.slice(0, 3);

  return (
    <div className="relative">
      {/* 1. FULL-BLEED TOP VIDEO ATTACHED TO THE TOP */}
      <section className="relative w-full">
        <HeroScrubVideo />
        <TimelineStrip />
      </section>

      {/* 2. HERO TEXT & 16:9 WORKSPACE SECTION */}
      <section className="relative pt-6 pb-16 sm:pt-10 sm:pb-24">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid items-center gap-x-8 gap-y-10 lg:grid-cols-[minmax(0,1fr)_20rem] xl:grid-cols-[minmax(0,1fr)_25rem]">
          <div className="max-w-4xl">
            <div className="overflow-hidden">
              <h1
                className="font-display text-5xl sm:text-7xl lg:text-[4.75rem] font-bold tracking-[-0.04em] leading-[1.03] text-ink"
              ><FocusPull>
                Turning Raw Footage Into{" "}
                <span className="text-gradient-amber">Stories</span> That
                Connect.
              </FocusPull></h1>
            </div>

            <div
              className="mt-7 space-y-4 text-base sm:text-lg font-medium text-ink/85 leading-relaxed max-w-3xl"
            >
              <p>
                I&apos;m a Freelance Video Editor with 2+ years of experience
                transforming raw footage into engaging, audience-focused
                content.
              </p>
              <p>
                I believe video editing is more than just opening software and
                putting clips together. It&apos;s about building a connection
                with the audience through powerful visual storytelling.
              </p>
              <p className="text-ink font-medium">
                I transform boring content into engaging reels that capture
                attention, communicate your message, and encourage viewers to
                take action, always delivered on time, before your deadline.
              </p>
            </div>

            {/* Primary Hero CTAs */}
            <div
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <Link
                href="/works"
                className="btn-amber inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-sm sm:text-base font-semibold transition-all duration-300 hover:scale-[1.03] hover:-translate-y-0.5"
              >
                <Play className="h-4 w-4 fill-current" />
                <span>Explore My Work</span>
              </Link>

              <Link
                href="/contact"
                className="btn-amber-ghost inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-sm sm:text-base font-medium transition-all duration-300 hover:-translate-y-0.5"
              >
                <span>Let&apos;s Work Together</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
          <Model3D
            kind="phone"
            clips={PHONE_CLIPS}
            posters={PHONE_POSTERS}
            className="mx-auto h-[22rem] w-full max-w-md sm:h-[27rem] lg:h-[30rem] xl:h-[34rem]"
          />
          </div>

          {/* Dedicated 16:9 Image Showcase */}
          <div className="scroll-grow pt-2">
            <HeroMediaShowcase />
          </div>
        </div>
      </section>

      {/* 2. PERFORMANCE STATISTICS SECTION */}
      <section className="relative py-16 sm:py-24 border-t border-ink/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.035em] text-ink/95"><FocusPull>
              Numbers that speak for{" "}
              every frame
            </FocusPull></h2>
            <p className="text-sm font-medium text-ink/80 max-w-md">
              Built through retention-focused pacing, intentional sound design,
              and thumb-stopping visual identity.
            </p>
          </div>

          <div className="scroll-rise grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <AnimatedCounter
              target={10}
              suffix="M+"
              label="Views Generated"
              sublabel="Across Reels, Shorts & YouTube"
            />
            <AnimatedCounter
              target={500}
              suffix="+"
              label="Videos Crafted"
              sublabel="Short-form, Long-form & Promos"
            />
            <AnimatedCounter
              target={30}
              suffix="+"
              label="Posters Designed"
              sublabel="Campaigns & Brand Key Art"
            />
            <AnimatedCounter
              target={2}
              suffix="+"
              label="Years of Experience"
              sublabel="Creative Partner for Creators"
            />
          </div>
        </div>
      </section>

      {/* 3. WORKS I CAN DO (Holographic Amber Glass Grid + Tablet Horizontal Stack) */}
      <section className="relative py-20 sm:py-28 border-t border-ink/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <h2 className="font-display text-4xl sm:text-6xl font-bold tracking-[-0.04em] text-ink/95"><FocusPull>
                Works I Can Do
              </FocusPull></h2>
              <p className="text-sm sm:text-base font-medium text-ink/75">
                A unified creative stack across editing, motion, color, and
                poster design.
              </p>
            </div>
            <Link
              href="/skills"
              className="inline-flex items-center gap-2 text-sm font-medium text-ink hover:text-ink transition-colors"
            >
              <span>Explore All Skills &amp; Strategy</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* 3-col desktop, horizontal stacked cards on tablet, stacked on phone */}
          <div className="scroll-rise grid grid-cols-1 lg:grid-cols-3 gap-4">
            {SERVICES.map((service) => (
              <div
                key={service.title}
              >
                <div className="group h-full rounded-xl">
                  <div className="h-full rounded-xl glass-amber-card p-6 sm:p-7 flex flex-col sm:flex-row lg:flex-col items-center sm:items-center lg:items-start gap-6">
                    <div className="w-full sm:w-auto lg:w-full flex items-center justify-center py-2">
                      <HolographicWireframeIcon variant={service.variant} />
                    </div>
                    <div className="space-y-2 text-left w-full">
                      <h3 className="font-display text-lg font-medium tracking-[-0.02em] text-ink/95">
                        {service.title}
                      </h3>
                      <p className="text-sm font-light text-ink/80 leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FEATURED WORKS PREVIEW + CONVERSION CTA */}
      <section className="relative py-20 sm:py-28 border-t border-ink/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.035em] text-ink/95"><FocusPull>
              Recent Creative{" "}
              Highlights
            </FocusPull></h2>
            <Link
              href="/works"
              className="btn-amber-ghost inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-all"
            >
              <span>View All Works</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="scroll-rise grid grid-cols-1 md:grid-cols-3 gap-5">
            {featuredWorks.map((work) => (
              <Link key={work.id} href="/works" className="block">
                <Tilt3DCard maxTilt={7} className="group rounded-xl">
                  <div className="h-full rounded-xl glass-amber-card p-5 space-y-4">
                    <div className="aspect-[9/16] max-h-72 w-full rounded-lg flex items-center justify-center relative overflow-hidden bg-black/50 border border-ink/15">
                      {work.thumbnailUrl && (
                        <Image
                          src={work.thumbnailUrl}
                          alt=""
                          fill
                          quality={90}
                          sizes="(min-width: 768px) 33vw, 100vw"
                          className="object-cover object-[50%_25%] transition-transform duration-500 group-hover:scale-105"
                        />
                      )}
                      <span className="relative flex h-14 w-14 items-center justify-center rounded-full liquid-lens group-hover:scale-110 transition-transform">
                        <Play className="h-4 w-4 fill-current ml-0.5" />
                      </span>
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-medium text-ink/95 group-hover:text-signal-text transition-colors">
                        {work.title}
                      </h3>
                      <p className="mt-1.5 text-sm font-light text-ink/80 line-clamp-2">
                        {work.description}
                      </p>
                      <p className="mt-3 text-xs text-ink/80">
                        {work.category}
                        {work.videoUrl && (
                          <span className="ml-2 font-mono-code">
                            {work.duration}
                          </span>
                        )}
                      </p>
                    </div>
                  </div>
                </Tilt3DCard>
              </Link>
            ))}
          </div>

          {/* Bottom Conversion Banner */}
          <div className="relative overflow-hidden rounded-2xl glass-amber-card p-8 sm:p-12 lg:p-14">
            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-2xl space-y-3">
                <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-[-0.04em] text-ink/95">
                  Let&apos;s turn your raw footage into{" "}
                  high-performing{" "}
                  stories.
                </h2>
                <p className="text-ink/80 text-sm sm:text-base font-light">
                  Guaranteed on-time delivery within your deadline. Book a
                  1-on-1 strategy call between 8:00 PM – 10:00 PM IST or start
                  your project inquiry in seconds.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-4 shrink-0">
                <Link
                  href="/contact"
                  className="btn-amber inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold hover:scale-[1.03] transition-transform"
                >
                  <Calendar className="h-4 w-4" />
                  <span>Book a Strategy Call</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
