"use client";

export function HeroScrubVideo() {
  return (
    <div
      aria-hidden="true"
      className="relative w-full h-[260px] sm:h-[340px] md:h-[100dvh] md:min-h-[640px] overflow-hidden select-none"
    >
      <video
        src="/videos/hero-red.mp4"
        poster="/images/hero-red-first-frame.webp"
        autoPlay
        muted
        playsInline
        preload="auto"
        className="h-full w-full object-cover object-[70%_25%] scale-[1.15] origin-top md:object-[78%_center] md:scale-100 md:origin-center"
      />
      {/* Subtle top-left red mask on desktop to hide the AI badge without zooming the boy */}
      <div
        className="pointer-events-none hidden md:block absolute top-0 left-0 w-40 h-24"
        style={{
          background:
            "radial-gradient(ellipse at top left, rgba(196,13,43,1) 0%, rgba(196,13,43,0.85) 45%, transparent 80%)",
        }}
      />
      {/* Seamless bottom fade into the black timeline strip (also hides bottom-right watermark) */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 md:h-40"
        style={{
          background:
            "linear-gradient(to bottom, transparent 0%, rgba(17,17,17,0.68) 60%, rgba(17,17,17,0.98) 82%, rgba(17,17,17,1) 100%)",
        }}
      />
      {/* Extra bottom-right radial mask on desktop to completely hide KlingAI 4.0 watermark */}
      <div
        className="pointer-events-none hidden md:block absolute bottom-0 right-0 w-60 h-24"
        style={{
          background:
            "radial-gradient(ellipse at bottom right, rgba(17,17,17,1) 0%, rgba(17,17,17,0.96) 52%, transparent 88%)",
        }}
      />
    </div>
  );
}
