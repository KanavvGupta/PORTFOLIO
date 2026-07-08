"use client";

import { useEffect, useRef } from "react";

/**
 * Desktop-only modern custom cursor:
 * - a small precise solid dot that sits at the exact pointer position
 * - a hollow trailing circle ring that lags behind smoothly with eased physics
 * - expands and changes visual theme on hover (a, button, data-cursor-grow)
 * Mounted only on (hover:hover) and (pointer:fine); rAF-driven, zero React re-renders.
 */
export default function CursorGlow() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!fine.matches) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.body.dataset.cursor = "on";

    const dot = dotRef.current!;
    const ring = ringRef.current!;
    dot.style.display = "block";
    ring.style.display = "block";

    let mx = -100;
    let my = -100;
    let rx = -100;
    let ry = -100;
    let scale = 1;
    let targetScale = 1;
    let isHovering = false;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      const t = e.target as HTMLElement;
      // Identify clickable or accent interactive elements
      const hovering = !!t.closest("a, button, [data-cursor-grow], [role='button']");
      isHovering = hovering;
      targetScale = hovering ? 1.6 : 1;
    };

    const tick = () => {
      const ease = reduced ? 1 : 0.16; // smooth trailing ease
      rx += (mx - rx) * ease;
      ry += (my - ry) * ease;
      scale += (targetScale - scale) * 0.16;

      // Inner dot positioning (instant)
      dot.style.transform = `translate3d(${mx - 3}px, ${my - 3}px, 0)`;
      dot.style.scale = isHovering ? "0" : "1";
      // Outer ring positioning (smooth lag)
      ring.style.transform = `translate3d(${rx - 16}px, ${ry - 16}px, 0) scale(${scale})`;

      if (isHovering) {
        ring.style.borderColor = "var(--accent)";
        ring.style.backgroundColor = "rgba(255, 255, 255, 0.08)";
      } else {
        ring.style.borderColor = "var(--fg)";
        ring.style.backgroundColor = "transparent";
      }

      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
      delete document.body.dataset.cursor;
    };
  }, []);

  return (
    <>
      {/* Outer lagging hollow ring */}
      <div
        ref={ringRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[9999] hidden h-8 w-8 rounded-full border border-[var(--fg)] mix-blend-difference transition-[border-color,background-color] duration-300 ease-out"
      />
      {/* Inner instant solid dot */}
      <div
        ref={dotRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[10000] hidden h-1.5 w-1.5 rounded-full bg-[var(--fg)] mix-blend-difference transition-[scale] duration-200 ease-out"
      />
    </>
  );
}
