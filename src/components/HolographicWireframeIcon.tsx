export type HoloIconVariant =
  | "shortform"
  | "longform"
  | "motion"
  | "color"
  | "poster"
  | "branding";

export function HolographicWireframeIcon({
  variant,
}: {
  variant: HoloIconVariant;
}) {
  return (
    <div className="relative h-28 w-28 sm:h-32 sm:w-32 mx-auto rounded-full border border-ink/25 bg-gradient-to-br from-ink/10 to-signal/20 p-3  flex items-center justify-center shrink-0 overflow-hidden">
      <div className="h-full w-full rounded-full flex items-center justify-center">
      {/* 1. Short-Form Video Editing: 9:16 Vertical Reel Frame + Play + Hook Spark */}
      {variant === "shortform" && (
        <svg
          viewBox="0 0 120 120"
          className="h-full w-full"
          fill="none"
        >
          {/* Outer 9:16 Vertical Reel Frame */}
          <rect
            x="38"
            y="18"
            width="44"
            height="76"
            rx="8"
            stroke="#E8DCC8"
            strokeWidth="1.4"
            fill="#E0233F"
            fillOpacity="0.1"
          />
          {/* Inner Safe Area */}
          <rect
            x="43"
            y="25"
            width="34"
            height="54"
            rx="4"
            stroke="#E0233F"
            strokeWidth="0.9"
            strokeOpacity="0.65"
            strokeDasharray="3 2"
          />
          {/* Play Triangle */}
          <polygon
            points="55,44 55,60 69,52"
            stroke="#E8DCC8"
            strokeWidth="1.3"
            fill="#E8DCC8"
            fillOpacity="0.85"
          />
          {/* Reel Cut Progress Bar */}
          <line x1="45" y1="86" x2="62" y2="86" stroke="#E8DCC8" strokeWidth="2" strokeLinecap="round" />
          <line x1="65" y1="86" x2="75" y2="86" stroke="#E0233F" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.6" />
          {/* Hook Spark Accent */}
          <path d="M88 26 L92 20 M91 31 L97 29 M84 21 L85 15" stroke="#E8DCC8" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      )}

      {/* 2. Long-Form Video Editing: 16:9 Cinema Frame + Multi-Track Timeline */}
      {variant === "longform" && (
        <svg
          viewBox="0 0 120 120"
          className="h-full w-full"
          fill="none"
        >
          {/* 16:9 Cinema Monitor */}
          <rect
            x="22"
            y="22"
            width="76"
            height="44"
            rx="6"
            stroke="#E8DCC8"
            strokeWidth="1.3"
            fill="#E0233F"
            fillOpacity="0.09"
          />
          <polygon
            points="55,37 55,51 68,44"
            stroke="#E8DCC8"
            strokeWidth="1.2"
            fill="#E8DCC8"
            fillOpacity="0.85"
          />
          {/* Timeline Track 1 (Video Clips) */}
          <rect x="22" y="74" width="26" height="8" rx="2.5" stroke="#E0233F" strokeWidth="1.1" fill="#E0233F" fillOpacity="0.22" />
          <rect x="52" y="74" width="46" height="8" rx="2.5" stroke="#E8DCC8" strokeWidth="1.1" fill="#E8DCC8" fillOpacity="0.16" />
          {/* Timeline Track 2 (Audio Waveform) */}
          <rect x="22" y="86" width="38" height="7" rx="2" stroke="#E0233F" strokeWidth="1" fill="#E0233F" fillOpacity="0.15" />
          <rect x="64" y="86" width="34" height="7" rx="2" stroke="#E0233F" strokeWidth="1" fill="#E0233F" fillOpacity="0.15" />
          {/* Playhead Scrubber */}
          <line x1="60" y1="68" x2="60" y2="98" stroke="#E8DCC8" strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="60" cy="68" r="2.5" fill="#E0233F" />
        </svg>
      )}

      {/* 3. Motion Graphics: Bezier Curve + Keyframe Diamonds */}
      {variant === "motion" && (
        <svg
          viewBox="0 0 120 120"
          className="h-full w-full"
          fill="none"
        >
          {/* Motion Bezier Path */}
          <path
            d="M24 84 C 36 28, 84 92, 96 36"
            stroke="#E8DCC8"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M24 84 C 36 42, 84 78, 96 36"
            stroke="#E0233F"
            strokeWidth="1"
            strokeOpacity="0.55"
            strokeDasharray="3 3"
          />
          {/* Tangent Handles */}
          <line x1="24" y1="84" x2="36" y2="44" stroke="#E0233F" strokeWidth="0.9" strokeOpacity="0.7" />
          <line x1="96" y1="36" x2="84" y2="74" stroke="#E0233F" strokeWidth="0.9" strokeOpacity="0.7" />
          {/* Keyframe Diamonds */}
          <polygon points="24,78 30,84 24,90 18,84" stroke="#E8DCC8" strokeWidth="1.2" fill="#E0233F" fillOpacity="0.7" />
          <polygon points="60,52 67,59 60,66 53,59" stroke="#E8DCC8" strokeWidth="1.3" fill="#E8DCC8" fillOpacity="0.85" />
          <polygon points="96,30 102,36 96,42 90,36" stroke="#E8DCC8" strokeWidth="1.2" fill="#E0233F" fillOpacity="0.7" />
        </svg>
      )}

      {/* 4. Color Grading: RGB Color Wheels (Lift / Gamma / Gain) */}
      {variant === "color" && (
        <svg
          viewBox="0 0 120 120"
          className="h-full w-full"
          fill="none"
        >
          {/* Top Color Wheel */}
          <circle cx="60" cy="44" r="22" stroke="#E8DCC8" strokeWidth="1.3" fill="#E0233F" fillOpacity="0.14" />
          <circle cx="60" cy="44" r="4" fill="#E8DCC8" />
          {/* Bottom Left Wheel */}
          <circle cx="42" cy="74" r="22" stroke="#E0233F" strokeWidth="1.2" fill="#E0233F" fillOpacity="0.14" />
          <circle cx="42" cy="74" r="3.5" fill="#E0233F" />
          {/* Bottom Right Wheel */}
          <circle cx="78" cy="74" r="22" stroke="#E0233F" strokeWidth="1.2" fill="#E0233F" fillOpacity="0.14" />
          <circle cx="78" cy="74" r="3.5" fill="#E0233F" />
          {/* Center Luminance Crosshair */}
          <circle cx="60" cy="63" r="8" stroke="#E8DCC8" strokeWidth="1" strokeDasharray="2 2" />
        </svg>
      )}

      {/* 5. Poster Designing: Layered Poster Artboard + Typography Bars */}
      {variant === "poster" && (
        <svg
          viewBox="0 0 120 120"
          className="h-full w-full"
          fill="none"
        >
          {/* Back Layer */}
          <rect x="38" y="20" width="52" height="72" rx="5" stroke="#E0233F" strokeWidth="1" strokeOpacity="0.45" fill="#E0233F" fillOpacity="0.06" />
          {/* Main Poster Artboard */}
          <rect x="28" y="28" width="54" height="72" rx="5" stroke="#E8DCC8" strokeWidth="1.3" fill="#E0233F" fillOpacity="0.12" />
          {/* Poster Focal Graphic */}
          <rect x="36" y="38" width="38" height="28" rx="3" stroke="#E0233F" strokeWidth="1.1" fill="#E8DCC8" fillOpacity="0.12" />
          <circle cx="48" cy="49" r="4" fill="#E8DCC8" fillOpacity="0.85" />
          <path d="M38 64 L50 53 L60 61 L68 55 L74 64" stroke="#E8DCC8" strokeWidth="1.1" strokeLinejoin="round" />
          {/* Poster Headline & Copy Lines */}
          <line x1="36" y1="76" x2="72" y2="76" stroke="#E8DCC8" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="36" y1="84" x2="62" y2="84" stroke="#E0233F" strokeWidth="1.4" strokeLinecap="round" />
          <line x1="36" y1="91" x2="54" y2="91" stroke="#E0233F" strokeWidth="1.2" strokeLinecap="round" strokeOpacity="0.75" />
        </svg>
      )}

      {/* 6. Branding & Visual Identity: Brand Grid + Swatches */}
      {variant === "branding" && (
        <svg
          viewBox="0 0 120 120"
          className="h-full w-full"
          fill="none"
        >
          {/* Brand System Outer Frame */}
          <rect x="24" y="24" width="72" height="72" rx="8" stroke="#E0233F" strokeWidth="1.1" strokeOpacity="0.6" />
          {/* Alignment Crosshairs */}
          <line x1="60" y1="24" x2="60" y2="96" stroke="#E8DCC8" strokeWidth="0.8" strokeOpacity="0.35" strokeDasharray="3 3" />
          <line x1="24" y1="60" x2="96" y2="60" stroke="#E8DCC8" strokeWidth="0.8" strokeOpacity="0.35" strokeDasharray="3 3" />
          {/* Central Brand Monogram Gem */}
          <polygon points="60,34 78,52 60,70 42,52" stroke="#E8DCC8" strokeWidth="1.3" fill="#E0233F" fillOpacity="0.24" />
          {/* 3 Brand Swatch Circles */}
          <circle cx="44" cy="82" r="5" stroke="#E8DCC8" strokeWidth="1.1" fill="#E8DCC8" fillOpacity="0.8" />
          <circle cx="60" cy="82" r="5" stroke="#E8DCC8" strokeWidth="1.1" fill="#E0233F" fillOpacity="0.8" />
          <circle cx="76" cy="82" r="5" stroke="#E8DCC8" strokeWidth="1.1" fill="#E0233F" fillOpacity="0.8" />
        </svg>
      )}
      </div>
    </div>
  );
}
