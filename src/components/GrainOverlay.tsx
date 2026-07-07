"use client";

/**
 * Full-viewport film grain via an inline SVG feTurbulence data URI.
 * Pure CSS compositing — no canvas loop, no JS after mount.
 */
const NOISE_URI =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E";

export default function GrainOverlay() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[90]"
      style={{
        backgroundImage: `url("${NOISE_URI}")`,
        backgroundRepeat: "repeat",
        opacity: "var(--grain-opacity)",
        mixBlendMode: "overlay",
      }}
    />
  );
}
