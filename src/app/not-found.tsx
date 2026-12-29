import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="mx-auto max-w-7xl px-4 pt-36 pb-28 sm:px-6 sm:pt-44 lg:px-8">
      <h1 className="font-display text-5xl sm:text-7xl tracking-[-0.04em] leading-[1.03] text-ink max-w-3xl">
        This clip isn&apos;t on the timeline.
      </h1>
      <p className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-ink/80">
        The page you opened doesn&apos;t exist or has moved.
      </p>
      <div className="mt-9 flex flex-wrap gap-4">
        <Link
          href="/works"
          className="btn-amber inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold"
        >
          <span>See my work</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          href="/"
          className="btn-amber-ghost inline-flex items-center rounded-full px-7 py-3.5 text-sm font-medium"
        >
          Go to home
        </Link>
      </div>
    </section>
  );
}
