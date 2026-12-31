import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FocusPull } from "@/components/FocusPull";
import { PortfolioGallery } from "@/components/PortfolioGallery";

export const metadata: Metadata = {
  title: "Works & Portfolio",
  description:
    "Explore curated 9:16 video editing, motion graphics, color grading, and poster design projects.",
};

export default function WorksPage() {
  return (
    <div className="pt-28 sm:pt-36 pb-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Page Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl space-y-4">
            <h1 className="font-display text-5xl sm:text-7xl font-medium tracking-[-0.045em] text-ink/95"><FocusPull>
              Selected{" "}
              <span className="text-gradient-amber">Works &amp; Reels</span>
            </FocusPull></h1>
            <p className="text-base sm:text-lg font-light text-ink/80 leading-relaxed">
              Video edits and poster designs spanning short-form reels, long-form storytelling, kinetic motion
              graphics, brand commercials, and poster creatives.
            </p>
          </div>

          <Link
            href="/contact"
            className="btn-amber inline-flex items-center gap-2 self-start lg:self-auto rounded-full px-6 py-3 text-sm font-semibold"
          >
            <span>Start a Similar Project</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Portfolio Gallery */}
        <PortfolioGallery />
      </div>
    </div>
  );
}
