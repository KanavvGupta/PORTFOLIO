"use client";

import Image from "next/image";

export type CardSpec =
  | { kind: "logo"; src: string; alt: string }
  | { kind: "abstract"; hue: number; label?: string };

/**
 * A single tilted floating tile for the THE SYSTEMS cluster.
 * Logos are monochrome SVGs on dark card stock; abstract tiles are
 * procedural gradients — no scraped imagery.
 */
export default function FloatingCard({
  spec,
  className = "",
  style,
}: {
  spec: CardSpec;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      aria-hidden
      className={`animate-drift absolute rounded-md border border-[var(--card-border)] shadow-[0_18px_44px_-18px_rgba(0,0,0,0.8)] ${className}`}
      style={style}
    >
      {spec.kind === "logo" ? (
        <div className="flex h-full w-full items-center justify-center rounded-md bg-[var(--card)] p-[22%]">
          <Image
            src={spec.src}
            alt={spec.alt}
            width={48}
            height={48}
            className="logo-img h-full w-full opacity-70"
          />
        </div>
      ) : (
        <div
          className="h-full w-full rounded-md"
          style={{
            background: `
              radial-gradient(120% 100% at 20% 10%, hsl(${spec.hue} 14% 34% / 0.9), transparent 60%),
              radial-gradient(120% 120% at 85% 90%, hsl(${spec.hue + 40} 18% 22% / 0.8), transparent 55%),
              var(--card)`,
          }}
        >
          {spec.label && (
            <span className="font-mono-label absolute bottom-1.5 left-2 text-[7px] text-[var(--fg-faint)]">
              {spec.label}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
