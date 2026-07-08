"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

const HeroScene = dynamic(() => import("./HeroScene"), {
  ssr: false,
  loading: () => null,
});

const LEFT_LABELS = ["Agentic Workflows", "Automation Pipelines", "Model Orchestration", "Interface Engineering"];
const RIGHT_LABELS = ["Creative Strategy", "System Design", "Motion Interfaces", "AI Pipelines"];
const TAGS = ["( AGENTIC SYSTEMS )", "( MOTION UI )", "( AI PIPELINES )", "( FULL-STACK )"];

function useWebGLSupport() {
  const [ok, setOk] = useState(true);
  useEffect(() => {
    try {
      const c = document.createElement("canvas");
      setOk(!!(c.getContext("webgl2") || c.getContext("webgl")));
    } catch {
      setOk(false);
    }
  }, []);
  return ok;
}

export default function HeroIntro() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const webgl = useWebGLSupport();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    setIsMobile(mq.matches);
    const cb = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener("change", cb);
    return () => mq.removeEventListener("change", cb);
  }, []);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const yTitle = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : -120]);
  const ySub = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : -40]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  
  // Custom scroll-linked CursorHighlight reveal math
  const revealPercent = useTransform(scrollYProgress, [0, 0.25], [100, 0]);
  const clipPath = useTransform(revealPercent, (v) => `inset(0 ${v}% 0 0)`);
  const pointerX = useTransform(revealPercent, [100, 0], ["-2%", "98%"]);
  const pointerOpacity = useTransform(scrollYProgress, [0, 0.01, 0.24, 0.25], [0, 1, 1, 0]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden pb-10 pt-24"
    >
      {/* 3D scene behind type */}
      <div className="absolute inset-0" aria-hidden>
        {webgl ? (
          <HeroScene mobile={isMobile} />
        ) : (
          <div className="h-full w-full bg-[radial-gradient(ellipse_at_center,var(--bg-soft),var(--bg))]" />
        )}
      </div>

      {/* Split display type */}
      <motion.div
        style={{ y: yTitle, opacity: fade }}
        className="pointer-events-none relative z-10 mt-6 flex items-start justify-between px-4 md:px-10"
      >
        <motion.h1
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-[clamp(3.2rem,13vw,11rem)] uppercase leading-[0.85] text-[var(--fg)]"
        >
          Kanav
        </motion.h1>
        
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative font-display text-[clamp(3.2rem,13vw,11rem)] uppercase leading-[0.85] select-none"
        >
          {/* Bottom faint span */}
          <span className="text-[var(--fg-faint)]">
            Gupta
          </span>
          {/* Top white span (revealed on scroll) */}
          <motion.span
            style={{ clipPath: reduced ? "inset(0 0% 0 0)" : clipPath }}
            className="absolute inset-0 text-[var(--fg)]"
          >
            Gupta
          </motion.span>
          
          {/* Scrolling pointer highlight mark */}
          {!reduced && (
            <motion.div
              style={{ left: pointerX, opacity: pointerOpacity }}
              className="absolute top-[20%] -translate-y-1/2 pointer-events-none z-50"
            >
              <svg
                stroke="var(--accent)"
                fill="var(--accent)"
                strokeWidth="1"
                strokeLinecap="round"
                strokeLinejoin="round"
                viewBox="0 0 16 16"
                className="h-6 w-6 rotate-[50deg] drop-shadow-[0_2px_6px_rgba(215,255,63,0.6)]"
              >
                <path d="M14.082 2.182a.5.5 0 0 1 .103.557L8.528 15.467a.5.5 0 0 1-.917-.007L5.57 10.694.803 8.652a.5.5 0 0 1-.006-.916l12.728-5.657a.5.5 0 0 1 .556.103z" />
              </svg>
            </motion.div>
          )}
        </motion.div>
      </motion.div>

      {/* corner label stacks */}
      <motion.div
        style={{ y: ySub, opacity: fade }}
        className="relative z-10 flex items-start justify-between px-4 md:px-10"
      >
        <ul className="space-y-1">
          {LEFT_LABELS.map((l, i) => (
            <motion.li
              key={l}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + i * 0.08 }}
              className="text-sm text-[var(--fg-muted)]"
            >
              {l}
            </motion.li>
          ))}
        </ul>
        <ul className="space-y-1 text-right">
          {RIGHT_LABELS.map((l, i) => (
            <motion.li
              key={l}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + i * 0.08 }}
              className="border-b border-[var(--line)] pb-0.5 text-sm text-[var(--fg-muted)]"
            >
              {l}
            </motion.li>
          ))}
        </ul>
      </motion.div>

      {/* role line */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.8 }}
        className="relative z-10 px-4 md:px-10"
      >
        <p className="max-w-sm text-sm leading-relaxed text-[var(--fg-muted)]">
          AI Specialist &amp; Developer. I build agentic systems and
          motion-heavy interfaces — model pipelines wired into front-ends
          that feel alive.
        </p>
      </motion.div>

      {/* parenthetical tag line */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.8 }}
        className="relative z-10 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-[var(--line)] px-4 pt-4 md:px-10"
      >
        {TAGS.map((t) => (
          <span key={t} className="font-mono-label text-[11px] text-[var(--fg-muted)]">
            {t}
          </span>
        ))}
      </motion.div>

      {/* scroll cue */}
      <motion.a
        href="#stack"
        aria-label="Scroll down"
        animate={reduced ? {} : { y: [0, 6, 0] }}
        transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
        className="absolute bottom-24 left-1/2 z-10 -translate-x-1/2 font-mono-label text-[10px] text-[var(--fg-muted)]"
      >
        DOWN ↓
      </motion.a>
    </section>
  );
}
