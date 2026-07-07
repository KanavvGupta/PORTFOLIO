const SEGMENT =
  "© KANAV GUPTA | 2026 · LOCATED IN INDIA · SYSTEMS · AGENTS · MOTION · ";

export default function TickerBand() {
  const row = SEGMENT.repeat(4);
  return (
    <div
      aria-hidden
      className="overflow-hidden border-t border-[var(--line)] bg-[var(--bg)] py-3"
    >
      <div
        className="animate-marquee flex w-max whitespace-nowrap"
        style={{ "--marquee-duration": "38s" } as React.CSSProperties}
      >
        <span className="font-display text-xl uppercase tracking-wide text-[var(--fg)]">
          {row}
        </span>
        <span className="font-display text-xl uppercase tracking-wide text-[var(--fg)]">
          {row}
        </span>
      </div>
    </div>
  );
}
