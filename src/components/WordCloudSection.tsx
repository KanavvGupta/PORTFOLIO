"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import DotMatrixText from "./DotMatrixText";

const LEFT_CLOUD = [
  { word: "SYSTEMS", depth: 1 },
  { word: "MOTION", depth: 0.7 },
  { word: "PIXEL PERFECT", depth: 0.45 },
  { word: "LOGIC BUILD", depth: 0.85 },
  { word: "FLUID UI", depth: 0.55 },
  { word: "DIGITAL ART", depth: 0.35 },
];

const RIGHT_CLOUD = [
  { word: "STRATEGY", depth: 0.9 },
  { word: "DESIGN", depth: 0.6 },
  { word: "TECH", depth: 0.4 },
  { word: "FUTURE", depth: 0.8 },
  { word: "VISION", depth: 0.5 },
  { word: "CORE", depth: 0.7 },
  { word: "CRAFT", depth: 0.35 },
];

const ROW_WORDS = [
  "SYSTEMS", "MOTION", "AGENTS", "PIXEL PERFECT", "LOGIC BUILD",
  "FLUID UI", "GEN-AI VISUAL", "WEBGL REALM", "KINETIC TYPE", "AERO DESIGN",
];

function WordRow({ muted = false }: { muted?: boolean }) {
  return (
    <div className="flex shrink-0 items-center">
      {ROW_WORDS.map((w) => (
        <span key={w} className="flex items-center">
          <span
            className={`font-display text-[clamp(1.4rem,3.5vw,2.6rem)] uppercase ${
              muted ? "text-outline" : "text-[var(--fg-muted)]"
            }`}
          >
            {w}
          </span>
          <span className="mx-6 text-[var(--accent)]">•</span>
        </span>
      ))}
    </div>
  );
}

function Cloud({
  words,
  align,
  y,
}: {
  words: { word: string; depth: number }[];
  align: "left" | "right";
  y: ReturnType<typeof useTransform<number, number>>;
}) {
  return (
    <motion.ul
      style={{ y }}
      className={`space-y-3 ${align === "right" ? "text-right" : ""}`}
      aria-hidden
    >
      {words.map((w, i) => (
        <li
          key={w.word}
          className="cloud-word font-display uppercase leading-none"
          style={{
            fontSize: `clamp(${0.9 + w.depth * 0.8}rem, ${1 + w.depth * 2.4}vw, ${1.2 + w.depth * 1.8}rem)`,
            opacity: 0.25 + w.depth * 0.65,
            filter: w.depth < 0.5 ? "blur(1.2px)" : undefined,
            "--shift": `${align === "left" ? i * 8 : -i * 8}px`,
            transform: `translateX(var(--shift))`,
            color: "var(--fg-muted)",
          } as React.CSSProperties}
        >
          {w.word}
        </li>
      ))}
    </motion.ul>
  );
}

export default function WordCloudSection() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });

  const xMarquee = useTransform(scrollYProgress, [0, 1], ["4%", "-14%"]);
  const yLeft = useTransform(scrollYProgress, [0, 1], [reduced ? 0 : 50, reduced ? 0 : -50]);
  const yRight = useTransform(scrollYProgress, [0, 1], [reduced ? 0 : -40, reduced ? 0 : 40]);

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-[var(--bg-soft)] py-32"
    >
      {/* giant dot-matrix word crossing the viewport */}
      <motion.div
        style={{ x: reduced ? 0 : xMarquee }}
        className="pointer-events-none mb-14 w-[140%] text-[var(--fg)]"
        aria-hidden
      >
        <DotMatrixText text="SYSTEMS" className="w-full opacity-90" />
      </motion.div>

      {/* continuous moving word rows (left→right and right→left) */}
      <div className="pointer-events-none mb-16 space-y-2 overflow-hidden" aria-hidden>
        <div className="flex w-max animate-marquee" style={{ "--marquee-duration": "34s" } as React.CSSProperties}>
          <WordRow />
          <WordRow />
        </div>
        <div
          className="flex w-max animate-marquee-reverse"
          style={{ "--marquee-duration": "42s" } as React.CSSProperties}
        >
          <WordRow muted />
          <WordRow muted />
        </div>
      </div>

      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 md:px-10">
        <Cloud words={LEFT_CLOUD} align="left" y={yLeft} />

        {/* center tile — echoes NUDOT's punched-in device card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="hidden shrink-0 md:block"
        >
          <div className="live-gradient flex h-56 w-44 items-center justify-center overflow-hidden rounded-md border border-[var(--card-border)]">
            <span className="metal-band bg-clip-text font-display text-5xl text-transparent">
              K
            </span>
          </div>
          <p className="font-mono-label mt-3 text-center text-[9px] text-[var(--fg-faint)]">
            ( GUARDING THE CORE, PLACING THE PIXELS )
          </p>
        </motion.div>

        <Cloud words={RIGHT_CLOUD} align="right" y={yRight} />
      </div>
    </section>
  );
}
