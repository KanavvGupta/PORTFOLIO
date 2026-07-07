"use client";

import { useEffect, useRef } from "react";

/**
 * Desktop-only NUDOT-style cursor:
 * - a small arrow mark that rotates to point in the direction of travel
 * - a soft trailing glow blob that lags behind
 * Mounted only when (hover:hover) and (pointer:fine); rAF-driven, zero re-renders.
 * Respects prefers-reduced-motion (no trailing lag, no rotation).
 */
export default function CursorGlow() {
  const arrowRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!fine.matches) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.body.dataset.cursor = "on";

    const arrow = arrowRef.current!;
    const glow = glowRef.current!;
    arrow.style.display = "block";
    glow.style.display = "block";

    let mx = -100;
    let my = -100;
    let gx = -100;
    let gy = -100;
    let angle = 0;
    let scale = 1;
    let targetScale = 1;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      const dx = e.clientX - mx;
      const dy = e.clientY - my;
      // only update heading when moving enough to be meaningful
      if (Math.hypot(dx, dy) > 2 && !reduced) {
        angle = (Math.atan2(dy, dx) * 180) / Math.PI;
      }
      mx = e.clientX;
      my = e.clientY;
      const t = e.target as HTMLElement;
      targetScale = t.closest("a,button,[data-cursor-grow]") ? 1.9 : 1;
    };

    const tick = () => {
      const ease = reduced ? 1 : 0.18;
      gx += (mx - gx) * ease;
      gy += (my - gy) * ease;
      scale += (targetScale - scale) * 0.2;
      // arrow sits at the exact pointer, rotates toward heading (+45° so the
      // SVG's default up-right point aligns with 0° = east)
      arrow.style.transform = `translate3d(${mx - 9}px, ${my - 9}px, 0) rotate(${angle + 45}deg) scale(${scale})`;
      glow.style.transform = `translate3d(${gx - 22}px, ${gy - 22}px, 0) scale(${scale})`;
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
      {/* trailing glow blob */}
      <div
        ref={glowRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[98] hidden h-11 w-11 rounded-full"
        style={{
          background:
            "radial-gradient(circle, color-mix(in srgb, var(--accent) 45%, transparent) 0%, transparent 68%)",
          filter: "blur(2px)",
        }}
      />
      {/* arrow mark */}
      <div
        ref={arrowRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[100] hidden mix-blend-difference"
      >
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
          <path
            d="M2 2 L16 8 L9 9 L8 16 Z"
            fill="#ffffff"
            stroke="#ffffff"
            strokeWidth="1"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </>
  );
}
