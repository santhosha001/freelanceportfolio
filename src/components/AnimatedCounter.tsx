interface AnimatedCounterProps {
  target: number;
  suffix?: string;
  label: string;
  sublabel?: string;
}

export function AnimatedCounter({
  target,
  suffix = "",
  label,
  sublabel,
}: AnimatedCounterProps) {
  return (
    <div className="h-full rounded-xl glass-amber-card p-6 sm:p-8">
      <p className="font-display text-4xl sm:text-5xl tracking-[-0.04em] text-ink">
        {target}
        {suffix}
      </p>
      <p className="mt-2.5 text-sm sm:text-base font-medium text-ink/95">
        {label}
      </p>
      {sublabel && <p className="mt-1 text-xs text-ink/80">{sublabel}</p>}
    </div>
  );
}
