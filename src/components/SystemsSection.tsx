"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import FloatingCard, { type CardSpec } from "./FloatingCard";
import { KMonogram } from "./Navbar";

/* ~40% recognizable marks, ~60% abstract editorial tiles */
const CARDS: {
  spec: CardSpec;
  top: string;
  left: string;
  size: number;
  tilt: number;
  depth: number; // 0 = far, 1 = near
  hideOnMobile?: boolean;
}[] = [
  { spec: { kind: "logo", src: "/logos/claude.svg", alt: "Claude" }, top: "8%", left: "12%", size: 92, tilt: -9, depth: 0.9 },
  { spec: { kind: "abstract", hue: 210, label: "SYS-01" }, top: "16%", left: "30%", size: 64, tilt: 6, depth: 0.4, hideOnMobile: true },
  { spec: { kind: "logo", src: "/logos/vercel.svg", alt: "Vercel" }, top: "6%", left: "64%", size: 70, tilt: 8, depth: 0.6 },
  { spec: { kind: "abstract", hue: 80, label: "GRID" }, top: "14%", left: "82%", size: 88, tilt: -7, depth: 0.8 },
  { spec: { kind: "abstract", hue: 320, label: "FLOW" }, top: "34%", left: "5%", size: 72, tilt: 5, depth: 0.5, hideOnMobile: true },
  { spec: { kind: "logo", src: "/logos/googlegemini.svg", alt: "Gemini" }, top: "42%", left: "22%", size: 66, tilt: -12, depth: 0.35, hideOnMobile: true },
  { spec: { kind: "abstract", hue: 30, label: "NODE" }, top: "38%", left: "88%", size: 60, tilt: 10, depth: 0.4, hideOnMobile: true },
  { spec: { kind: "logo", src: "/logos/supabase.svg", alt: "Supabase" }, top: "58%", left: "9%", size: 84, tilt: 7, depth: 0.75 },
  { spec: { kind: "abstract", hue: 260, label: "MESH" }, top: "66%", left: "27%", size: 58, tilt: -5, depth: 0.3, hideOnMobile: true },
  { spec: { kind: "logo", src: "/logos/n8n.svg", alt: "n8n" }, top: "72%", left: "70%", size: 76, tilt: -8, depth: 0.65 },
  { spec: { kind: "abstract", hue: 160, label: "PIPE" }, top: "60%", left: "84%", size: 92, tilt: 6, depth: 0.9 },
  { spec: { kind: "logo", src: "/logos/github.svg", alt: "GitHub" }, top: "84%", left: "18%", size: 64, tilt: 9, depth: 0.5 },
  { spec: { kind: "abstract", hue: 0, label: "CORE" }, top: "86%", left: "48%", size: 70, tilt: -6, depth: 0.6, hideOnMobile: true },
  { spec: { kind: "logo", src: "/logos/deepseek.svg", alt: "DeepSeek" }, top: "80%", left: "86%", size: 68, tilt: 11, depth: 0.45, hideOnMobile: true },
];

const PILLS = ["( AI SYSTEMS )", "( AGENTIC TOOLS )", "( MOTION UI )", "( FULL-STACK BUILDS )"];
const RIGHT_STACK = ["GEN-AI VISUALS", "MOTION FLOW", "WEBGL REALM", "KINETIC TYPE"];

type CardData = (typeof CARDS)[number];

/** One floating card: combines scroll parallax (y) with cursor parallax (x/y by depth). */
function ParallaxCard({
  c,
  i,
  scrollY,
  mx,
  my,
  reduced,
}: {
  c: CardData;
  i: number;
  scrollY: MotionValue<number>;
  mx: MotionValue<number>;
  my: MotionValue<number>;
  reduced: boolean;
}) {
  // near cards react more strongly to the cursor than far ones
  const strength = (c.depth - 0.3) * 46;
  const cursorX = useTransform(mx, [-0.5, 0.5], [-strength, strength]);
  const cursorY = useTransform(my, [-0.5, 0.5], [-strength * 0.7, strength * 0.7]);

  return (
    <motion.div
      style={{
        y: reduced ? 0 : scrollY,
        x: reduced ? 0 : cursorX,
        translateY: reduced ? 0 : cursorY,
        top: c.top,
        left: c.left,
      }}
      className={`absolute ${c.hideOnMobile ? "hidden md:block" : ""}`}
    >
      <FloatingCard
        spec={c.spec}
        style={
          {
            position: "relative",
            width: c.size,
            height: c.size * 1.25,
            opacity: 0.25 + c.depth * 0.6,
            filter: c.depth < 0.5 ? "blur(1.5px)" : undefined,
            "--tilt": `${c.tilt}deg`,
            "--drift-duration": `${7 + i * 0.9}s`,
            "--dx": `${(i % 3) * 4 - 4}px`,
            "--dy": `${(i % 4) * -4 - 4}px`,
          } as React.CSSProperties
        }
      />
    </motion.div>
  );
}

export default function SystemsSection() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const yNear = useTransform(scrollYProgress, [0, 1], [90, -90]);
  const yFar = useTransform(scrollYProgress, [0, 1], [30, -30]);

  // normalized cursor position (-0.5 .. 0.5), smoothed with a spring
  const mxSpring = useSpring(0, { stiffness: 60, damping: 18, mass: 0.6 });
  const mySpring = useSpring(0, { stiffness: 60, damping: 18, mass: 0.6 });

  const onMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reduced) return;
    const r = e.currentTarget.getBoundingClientRect();
    mxSpring.set((e.clientX - r.left) / r.width - 0.5);
    mySpring.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onMouseLeave = () => {
    mxSpring.set(0);
    mySpring.set(0);
  };

  return (
    <section
      id="systems"
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className="relative flex min-h-[110svh] flex-col items-center justify-center overflow-hidden bg-[var(--bg)] py-28"
    >
      {/* floating card field — scroll + cursor parallax */}
      <div className="absolute inset-0" aria-hidden>
        {CARDS.map((c, i) => (
          <ParallaxCard
            key={i}
            c={c}
            i={i}
            scrollY={c.depth > 0.55 ? yNear : yFar}
            mx={mxSpring}
            my={mySpring}
            reduced={!!reduced}
          />
        ))}
      </div>

      {/* right vertical label stack */}
      <div className="absolute right-4 top-24 hidden text-right md:right-10 md:block">
        {RIGHT_STACK.map((l) => (
          <div key={l} className="font-mono-label text-[10px] leading-5 text-[var(--fg-faint)]">
            {l}
          </div>
        ))}
      </div>

      {/* center content */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 text-center md:px-10">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8 }}
          className="font-mono-label mb-6 text-[11px] text-[var(--fg-muted)]"
        >
          ( DEFINING THE CORE LOGIC OF AI-DRIVEN BUILDS )
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-[clamp(3rem,10vw,8.5rem)] uppercase leading-none text-[var(--fg)]"
        >
          The Systems
        </motion.h2>

        {/* stat band */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="mt-14 flex flex-col items-center justify-between gap-4 border-y border-[var(--line)] py-4 md:flex-row"
        >
          <span className="font-mono-label text-[11px] text-[var(--fg-muted)]">
            1Y_SYSTEM_BUILDER
          </span>
          <span className="flex items-center gap-3">
            <KMonogram size={18} />
            <span className="font-mono-label text-[11px] text-[var(--fg)]">
              INTERACTION · MOTION · AGENTS
            </span>
          </span>
          <span className="font-mono-label text-[11px] text-[var(--fg-muted)]">
            BASED_IN_DELHI · 2026
          </span>
        </motion.div>

        {/* keyword pills */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3"
        >
          {PILLS.map((p) => (
            <span key={p} className="font-mono-label text-[11px] text-[var(--fg-muted)]">
              {p}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
