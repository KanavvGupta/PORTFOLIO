"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";

const QuoteCube = dynamic(() => import("./QuoteCube"), { ssr: false, loading: () => null });

const PHRASES = ["JACK", "OF ALL", "TRADES,", "BUT MASTER", "OF MANY", "TOO."];

function Phrase({
  phrase,
  index,
  progress,
}: {
  phrase: string;
  index: number;
  progress: MotionValue<number>;
}) {
  const start = index / PHRASES.length;
  const end = (index + 0.85) / PHRASES.length; // highlight finishes slightly before next transition
  const opacity = useTransform(progress, [start, end], [0.18, 1]);
  const color = useTransform(progress, [start, end], ["var(--fg-faint)", "var(--fg)"]);
  return (
    <motion.span style={{ opacity, color }} className="inline-block mr-[0.3em]">
      {phrase}
    </motion.span>
  );
}

export default function QuoteCubeSection() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const progressRef = useRef(0);
  const [isMobile, setIsMobile] = useState(false);
  const [webgl, setWebgl] = useState(true);

  useEffect(() => {
    setIsMobile(window.matchMedia("(max-width: 767px)").matches);
    try {
      const c = document.createElement("canvas");
      setWebgl(!!(c.getContext("webgl2") || c.getContext("webgl")));
    } catch {
      setWebgl(false);
    }
  }, []);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });

  // Map progress across the middle 65% of the viewport scroll
  const animProgress = useTransform(scrollYProgress, [0.18, 0.82], [0, 1]);

  useMotionValueEvent(animProgress, "change", (v) => {
    progressRef.current = reduced ? 0.0 : v;
  });

  return (
    <section
      ref={ref}
      className="relative flex min-h-[130svh] flex-col items-center justify-center overflow-hidden bg-[var(--bg-soft)] py-32"
    >
      <p className="font-mono-label mb-4 text-[11px] text-[var(--fg-muted)]">
        ( ONE MIND, MANY SYSTEMS )
      </p>

      <div className="relative h-[46vh] w-full max-w-3xl md:h-[56vh]" aria-hidden>
        {webgl ? (
          <QuoteCube progressRef={progressRef} mobile={isMobile} />
        ) : (
          <div className="flex h-full items-center justify-center">
            <div className="metal-text font-display text-6xl uppercase">K</div>
          </div>
        )}
      </div>

      <blockquote className="relative z-10 mt-6 max-w-3xl px-6 text-center">
        <p className="font-display text-[clamp(1.6rem,4.5vw,3.2rem)] uppercase leading-tight">
          {PHRASES.map((p, i) => (
            <Phrase key={`${p}-${i}`} phrase={p} index={i} progress={animProgress} />
          ))}
        </p>
        <footer className="font-mono-label mt-6 text-[10px] text-[var(--fg-faint)]">
          — HOW I BUILD
        </footer>
      </blockquote>
    </section>
  );
}
