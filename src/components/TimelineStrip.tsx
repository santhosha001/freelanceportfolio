const CLIPS = [
  { width: "18%", tone: "bg-signal" },
  { width: "27%", tone: "bg-ink/25" },
  { width: "12%", tone: "bg-ink/60" },
  { width: "24%", tone: "bg-signal/70" },
  { width: "19%", tone: "bg-ink/25" },
];

// Fixed heights so server and browser draw the same waveform.
const WAVE = Array.from({ length: 120 }, (_, i) =>
  Math.round(22 + 70 * Math.abs(Math.sin(i * 0.61) * Math.cos(i * 0.23)))
);

/** Decorative edit timeline under the hero video. */
export function TimelineStrip() {
  return (
    <div
      aria-hidden="true"
      className="on-dark relative overflow-hidden bg-[#111111] pb-4"
    >
      <div className="timeline-ticks h-3" />
      <div className="mt-1.5 flex h-5 gap-0.5 sm:h-6">
        {CLIPS.map((clip, i) => (
          <span
            key={i}
            className={`timeline-clip h-full rounded-[3px] ${clip.tone}`}
            style={{ width: clip.width, animationDelay: `${i * 0.12}s` }}
          />
        ))}
      </div>
      <div className="mt-1 flex h-7 items-center gap-[2px] sm:h-9">
        {WAVE.map((height, i) => (
          <span
            key={i}
            className={`timeline-wave flex-1 rounded-full bg-ink/45 ${
              i % 2 ? "hidden sm:block" : ""
            }`}
            style={{ height: `${height}%`, animationDelay: `${(i % 9) * -0.17}s` }}
          />
        ))}
      </div>
      <span className="timeline-playhead absolute inset-y-0 left-0 w-full">
        <span className="absolute inset-y-0 left-0 w-0.5 bg-signal" />
        <span className="absolute left-[-5px] top-0 h-2.5 w-3 bg-signal [clip-path:polygon(0_0,100%_0,100%_50%,50%_100%,0_50%)]" />
      </span>
    </div>
  );
}
