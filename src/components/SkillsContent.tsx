"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { FocusPull } from "@/components/FocusPull";
import { Model3D } from "@/components/models/Model3D";
import {
  HolographicWireframeIcon,
  HoloIconVariant,
} from "@/components/HolographicWireframeIcon";

interface SkillGroup {
  id: string;
  title: string;
  tagline: string;
  variant: HoloIconVariant;
  skills: string[];
}

const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "video-editing",
    title: "Video Editing",
    tagline: "Precision pacing across short-form & long-form formats",
    variant: "shortform",
    skills: [
      "Short-Form Content Editing",
      "Long-Form Video Editing",
      "Instagram Reels",
      "YouTube Videos",
      "Promotional Videos",
    ],
  },
  {
    id: "visual-storytelling",
    title: "Visual Storytelling",
    tagline: "Retention-engineered structure that guides viewer action",
    variant: "longform",
    skills: [
      "Audience Retention Editing",
      "Engaging Hooks",
      "Story-Based Editing",
      "Content Flow & Pacing",
      "Strategic Call-to-Action Placement",
    ],
  },
  {
    id: "motion-graphics",
    title: "Motion Graphics",
    tagline: "Kinetic typography & custom 2D motion systems",
    variant: "motion",
    skills: [
      "Animated Typography",
      "2D Motion Graphics",
      "Kinetic Typography",
      "Visual Effects",
      "Dynamic Transitions",
    ],
  },
  {
    id: "color-grading",
    title: "Color Grading",
    tagline: "Cinematic tone, skin-tone accuracy & mood styling",
    variant: "color",
    skills: [
      "Cinematic Color Grading",
      "Professional Color Correction",
      "Mood-Based Color Styling",
    ],
  },
  {
    id: "design-branding",
    title: "Design & Branding",
    tagline: "Scroll-stopping posters & cohesive visual identity",
    variant: "poster",
    skills: [
      "Social Media Poster Designing",
      "Promotional Creatives",
      "Brand Identity",
      "Visual Consistency",
    ],
  },
];

const STRATEGY_PILLARS = [
  {
    title: "Hook & First-3-Second Audits",
    description:
      "Refining your opening line, visual framing, and pacing so viewers stop scrolling immediately.",
  },
  {
    title: "Retention & Drop-Off Diagnostics",
    description:
      "Structuring pattern interrupts, B-roll shifts, and audio cues to keep watch-time high.",
  },
  {
    title: "Channel & Content Direction",
    description:
      "Practical suggestions on scripting, lighting, camera framing, and series formats that compound growth.",
  },
  {
    title: "Conversion-Focused CTAs",
    description:
      "Natural call-to-action placement that drives comments, saves, follows, and inbound leads.",
  },
];

export function SkillsContent() {
  const [activeGroup, setActiveGroup] = useState<string>("all");

  const visibleGroups =
    activeGroup === "all"
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((g) => g.id === activeGroup);

  return (
    <div className="pt-28 sm:pt-36">
      {/* Header */}
      <section className="relative pb-14">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-4">
            <h1 className="font-display text-5xl sm:text-7xl font-medium tracking-[-0.04em] text-ink/95 max-w-4xl leading-[1.03]"><FocusPull>
              Craft, Motion &amp;{" "}
              <span className="text-gradient-amber">Retention</span> Science
            </FocusPull></h1>
            <p className="text-base sm:text-lg font-light text-ink/80 max-w-2xl leading-relaxed">
              Every skill in my toolkit is focused on one outcome: making your
              content impossible to ignore and effortless to watch.
            </p>
          </div>

          {/* Interactive Category Filter */}
          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => setActiveGroup("all")}
              className={`rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-all ${
                activeGroup === "all"
                  ? "btn-amber font-semibold"
                  : "btn-amber-ghost"
              }`}
            >
              All Disciplines
            </button>
            {SKILL_GROUPS.map((group) => (
              <button
                key={group.id}
                type="button"
                onClick={() => setActiveGroup(group.id)}
                className={`rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-all ${
                  activeGroup === group.id
                    ? "btn-amber font-semibold"
                    : "btn-amber-ghost"
                }`}
              >
                {group.title}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Skills Cards Grid */}
      <section className="py-14 sm:py-20 border-t border-ink/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="scroll-rise grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {visibleGroups.map((group) => (
              <motion.div
                key={group.id}
                layout
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="h-full group rounded-xl">
                  <div className="h-full rounded-xl glass-amber-card p-6 sm:p-7 flex flex-col justify-between">
                    <div>
                      <div className="py-2">
                        <HolographicWireframeIcon variant={group.variant} />
                      </div>

                      <h2 className="mt-2 font-display text-2xl font-medium tracking-[-0.03em] text-ink/95">
                        {group.title}
                      </h2>
                      <p className="mt-1.5 text-sm font-light text-ink/80">
                        {group.tagline}
                      </p>
                    </div>

                    <ul className="mt-6 space-y-2.5">
                      {group.skills.map((skill) => (
                        <li
                          key={skill}
                          className="flex items-center gap-2.5 text-sm font-light text-ink/85"
                        >
                          <CheckCircle2 className="h-4 w-4 text-signal shrink-0" />
                          <span>{skill}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
            {activeGroup === "all" && (
              <Model3D
                kind="camera"
                className="h-64 md:h-full md:min-h-72"
              />
            )}
          </div>
        </div>
      </section>

      {/* Dedicated Section: Content Strategy & Creator Guidance */}
      <section className="py-20 sm:py-24 border-t border-ink/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-5">
              <h2 className="font-display text-3xl sm:text-5xl font-medium tracking-[-0.04em] text-ink/95 leading-tight"><FocusPull>
                Content Strategy &amp;{" "}
                Creator Guidance
              </FocusPull></h2>
              <p className="text-ink/80 font-light leading-relaxed">
                Great editing starts before you hit record. Alongside
                post-production, I partner with creators and brands to refine
                their content direction, hooks, and channel growth strategy.
              </p>
              <div className="pt-2">
                <Link
                  href="/contact"
                  className="btn-amber inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
                >
                  <span>Book a Strategy Call</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 scroll-rise grid grid-cols-1 sm:grid-cols-2 gap-4">
              {STRATEGY_PILLARS.map((pillar) => (
                <div key={pillar.title}>
                  <div className="h-full rounded-xl">
                    <div className="h-full rounded-xl glass-amber-card p-6">
                      <h3 className="font-display text-lg font-medium text-ink/95">
                        {pillar.title}
                      </h3>
                      <p className="mt-2 text-sm font-light text-ink/80 leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
