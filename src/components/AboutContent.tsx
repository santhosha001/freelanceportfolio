"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Eye,
  HeartHandshake,
  Image as ImageIcon,
  MessageSquareText,
  Target,
  Zap,
} from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { FocusPull } from "@/components/FocusPull";
import { Tilt3DCard } from "@/components/Tilt3DCard";
import { Model3D } from "@/components/models/Model3D";

const PURPOSE_STEPS = [
  {
    title: "Capture attention within the first few seconds.",
    description:
      "Pattern interrupts, bold visual hooks, and kinetic framing that stop the scroll immediately.",
    icon: Zap,
  },
  {
    title: "Build audience connection through visual storytelling.",
    description:
      "Emotional pacing, intentional music selection, and narrative structure that make viewers feel understood.",
    icon: HeartHandshake,
  },
  {
    title: "Maintain viewer interest throughout the video.",
    description:
      "Strategic rhythm shifts, B-roll layering, and sound design cues that eliminate drop-off.",
    icon: Eye,
  },
  {
    title: "Communicate the message clearly.",
    description:
      "Clean typography, visual hierarchy, and uncluttered framing so your core idea lands effortlessly.",
    icon: MessageSquareText,
  },
  {
    title: "Guide viewers towards the desired action.",
    description:
      "Natural, high-converting call-to-action placement that turns passive viewers into subscribers and clients.",
    icon: Target,
  },
];

export function AboutContent() {
  return (
    <div className="pt-28 sm:pt-36 overflow-x-clip">
      {/* Header */}
      <section className="relative pb-20">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div
              className="lg:col-span-7"
            >
              <h1 className="font-display text-5xl sm:text-7xl font-medium tracking-[-0.04em] text-ink/95 leading-[1.03]"><FocusPull>
                Professional Video Editor &amp;{" "}
                <span className="text-gradient-amber">Poster Designer</span>
              </FocusPull></h1>

              <p className="mt-6 text-lg sm:text-2xl font-light text-ink/90 leading-relaxed">
                I specialize in transforming raw content into meaningful,
                engaging visual experiences.
              </p>

              <p className="mt-4 text-base sm:text-lg font-light text-ink/80 leading-relaxed max-w-3xl">
                My approach goes beyond simply editing videos. I take the time
                to understand your niche, target audience, content goals, and
                communication style before crafting the final output.
              </p>
            </div>

            {/* Dedicated 16:9 About Me Portrait Image Slot */}
            <div
              className="lg:col-span-5"
            >
              <Tilt3DCard maxTilt={6} className="group rounded-2xl">
                <div className="relative aspect-video w-full rounded-2xl glass-amber-card overflow-hidden">
                  {SITE_CONFIG.aboutImageUrl ? (
                    <Image
                      src={SITE_CONFIG.aboutImageUrl}
                      alt={`${SITE_CONFIG.brandName}, video editor and poster designer`}
                      fill
                      sizes="(min-width: 1024px) 42vw, 100vw"
                      loading="eager"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="h-full w-full flex flex-col items-center justify-center p-8 text-center">
                      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl btn-amber">
                        <ImageIcon className="h-7 w-7" />
                      </div>
                      <h3 className="font-display text-lg font-medium text-ink">
                        Your Photo Goes Here
                      </h3>
                      <p className="mt-2 text-xs text-ink/80">
                        Place your portrait in{" "}
                        <code className="text-ink">
                          public/images/about-me.jpg
                        </code>
                        .
                      </p>
                    </div>
                  )}
                </div>
              </Tilt3DCard>
            </div>
          </div>
        </div>
      </section>

      {/* Purpose-Driven Framework */}
      <section className="py-20 sm:py-24 border-t border-ink/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl sm:text-5xl font-medium tracking-[-0.04em] text-ink/95"><FocusPull>
              Every video is designed with a{" "}
              clear purpose
            </FocusPull></h2>
          </div>

          <div className="scroll-rise grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {PURPOSE_STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.title}
                >
                  <div className="h-full group rounded-xl">
                    <div className="h-full rounded-xl glass-amber-card p-7">
                      <div className="flex items-center justify-between mb-5">
                        <span className="flex h-11 w-11 items-center justify-center rounded-lg border border-signal/40 bg-signal/20 text-ink">
                          <Icon className="h-5 w-5" />
                        </span>
                      </div>
                      <h3 className="font-display text-lg font-medium text-ink/95 leading-snug">
                        {step.title}
                      </h3>
                      <p className="mt-2.5 text-sm font-light text-ink/80 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
            <Model3D kind="reel" className="h-60 md:h-full md:min-h-56" />
          </div>
        </div>
      </section>

      {/* Philosophy & Creative Partnership */}
      <section className="py-20 sm:py-28 border-t border-ink/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div
              className="lg:col-span-7 space-y-6"
            >
              <blockquote className="font-display text-2xl sm:text-4xl font-medium tracking-[-0.03em] text-ink/95 leading-tight">
                &ldquo;I don&apos;t believe in random editing. Every transition,
                visual element, sound effect, and animation should serve a{" "}
                purpose.&rdquo;
              </blockquote>

              <p className="text-base sm:text-lg font-light text-ink/80 leading-relaxed">
                Apart from editing, I also share content improvement
                suggestions and practical guidance to help creators improve
                their channels and grow their online presence.
              </p>

              <p className="text-base sm:text-lg font-normal text-ink leading-relaxed">
                My goal is not just to deliver videos but to become a creative
                partner in your content journey.
              </p>
            </div>

            <div
              className="lg:col-span-5"
            >
              <div className="h-full rounded-2xl">
                <div className="rounded-2xl glass-amber-card p-8 space-y-6">
                  <h3 className="font-display text-2xl font-medium tracking-[-0.03em] text-ink">
                    What Working Together Looks Like
                  </h3>
                  <ul className="space-y-4 text-sm font-light text-ink/80">
                    <li className="flex items-start gap-3">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-signal shrink-0" />
                      <span>
                        Deep-dive into your niche, audience psychology, and
                        brand tone before cutting a single frame.
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-signal shrink-0" />
                      <span>
                        Actionable hook &amp; retention feedback on your raw
                        recordings to level up future shoots.
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-signal shrink-0" />
                      <span>
                        Cohesive posters, thumbnails, and motion graphics that
                        unify your entire online presence.
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-signal shrink-0" />
                      <span>
                        Strict on-time delivery: every video and poster is
                        completed and delivered within your promised deadline.
                      </span>
                    </li>
                  </ul>

                  <div className="pt-2 flex flex-wrap gap-3">
                    <Link
                      href="/works"
                      className="btn-amber inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
                    >
                      <span>See My Work</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Link
                      href="/contact"
                      className="btn-amber-ghost inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium"
                    >
                      <span>Book a Strategy Call</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
