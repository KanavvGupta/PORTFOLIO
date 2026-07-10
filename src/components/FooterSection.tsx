"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion, MotionValue } from "framer-motion";

const EMAIL = "simplykanav@gmail.com";

const MANIFESTO_TEXT =
  "For me, design means aesthetics, clean solutions, and attention to UX. Create fast. On time. On brief. Bring ideas and adjustments grounded in design principles. Typography and animation are my key tools to bring interfaces alive. Building my own projects and open to new collaborations.";
const WORDS = MANIFESTO_TEXT.split(" ");

function ScrollWord({
  word,
  index,
  total,
  progress,
  reduced,
}: {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
  reduced: boolean;
}) {
  const start = index / total;
  const end = (index + 1) / total;
  const opacity = useTransform(progress, [start, end], [0.15, 1]);
  const color = useTransform(progress, [start, end], ["var(--fg-faint)", "var(--fg)"]);

  return (
    <motion.span
      style={reduced ? {} : { opacity, color }}
      className={`inline-block ${reduced ? "text-[var(--fg)]" : ""}`}
    >
      {word}&nbsp;
    </motion.span>
  );
}

export default function FooterSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  // Track scroll progress of the footer pinning container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Map word progress across 10% to 88% of the pinning scroll progress
  const wordProgress = useTransform(scrollYProgress, [0.1, 0.88], [0, 1]);

  // Synchronized smooth video animations
  const videoScale = useTransform(scrollYProgress, [0.05, 0.93], [0.92, 1]);
  const videoOpacity = useTransform(scrollYProgress, [0.05, 0.65], [0.65, 1]);
  const videoY = useTransform(scrollYProgress, [0.05, 0.93], [40, 0]);

  return (
    <footer id="contact" ref={footerRef} className="relative bg-[var(--bg)]">
      {/* pre-footer caption rule (NUDOT style) */}
      <div className="flex flex-col justify-between gap-2 border-t border-[var(--line)] px-4 py-5 font-mono-label text-[10px] text-[var(--fg-muted)] md:flex-row md:px-10">
        <span>AI SPECIALIST · DEVELOPER</span>
        <span>AGENTIC SYSTEMS · MOTION INTERFACES</span>
        <span>EST. 2025 · DELHI</span>
      </div>

      {/* Pinning container: Pinned only on desktop (lg:h-[250vh]), static on mobile */}
      <div ref={containerRef} className="relative h-auto lg:h-[250vh] w-full">
        <div className="relative lg:sticky lg:top-0 h-auto lg:h-screen w-full flex items-center justify-center overflow-hidden py-20 lg:py-0 px-4 md:px-10">
          <div className="w-full max-w-7xl">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
              {/* Left Column: CTA Text and Contact Links */}
              <div className="lg:col-span-7 flex flex-col justify-start">
                {/* big Anton CTA */}
                <motion.h2
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  className="font-display text-[clamp(2.6rem,10vw,8rem)] lg:text-[clamp(3.5rem,6.5vw,5.8rem)] uppercase leading-[0.9] text-[var(--fg)]"
                >
                  When are we
                  <br />
                  starting?
                </motion.h2>

                {/* Scroll-reveal manifesto paragraph */}
                <div className="mt-12 max-w-2xl font-['Clash_Grotesk'] text-[clamp(1.4rem,3.2vw,2.5rem)] lg:text-[clamp(1.2rem,2vw,1.7rem)] font-semibold leading-tight tracking-tight text-[var(--fg-faint)]">
                  <div className="text-[10px] font-mono tracking-widest text-[var(--fg-muted)] mb-3 uppercase">
                    MANIFESTO
                  </div>
                  {WORDS.map((word, i) => (
                    <ScrollWord
                      key={`${word}-${i}`}
                      word={word}
                      index={i}
                      total={WORDS.length}
                      progress={wordProgress}
                      reduced={!!reduced}
                    />
                  ))}
                </div>

                {/* Email link */}
                <motion.a
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-20px" }}
                  transition={{ duration: 0.8, delay: 0.15 }}
                  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor-grow
                  className="mt-8 block break-words font-[var(--font-grotesk)] text-[clamp(1.2rem,4.2vw,2.8rem)] lg:text-[clamp(1.2rem,2.8vw,2.3rem)] font-light tracking-tight text-[var(--fg)] underline-offset-8 hover:underline"
                >
                  {EMAIL}
                </motion.a>

                <p className="mt-4 text-sm text-[var(--fg-faint)]">Delhi, India</p>
              </div>

              {/* Right Column: Premium Looping Video Card */}
              <div className="lg:col-span-5 flex items-center justify-center lg:justify-end mt-4 lg:mt-0">
                <motion.div
                  style={{
                    scale: reduced ? 1 : videoScale,
                    opacity: reduced ? 0.85 : videoOpacity,
                    y: reduced ? 0 : videoY,
                  }}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-45px" }}
                  transition={{ duration: 1, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className="relative aspect-[9/16] w-full max-w-[280px] sm:max-w-[320px] rounded-2xl overflow-hidden border border-[var(--line)] bg-[var(--card)] shadow-[0_24px_50px_-15px_rgba(0,0,0,0.9)] group cursor-pointer"
                >
                  {/* Autoplaying loop video */}
                  <video
                    src="/upscaled-video.mp4"
                    loop
                    muted
                    playsInline
                    autoPlay
                    className="h-full w-full object-cover opacity-85 transition-all duration-700 ease-out group-hover:scale-105 group-hover:opacity-100"
                  />

                  {/* Subtle vignette/gradient overlay for visual integration */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg)]/50 via-transparent to-transparent pointer-events-none" />

                  {/* Micro-labels in NUDOT style */}
                  <div className="absolute top-4 left-4 px-2 py-0.5 rounded bg-black/60 backdrop-blur-md border border-white/10 font-mono-label text-[8px] tracking-wider text-[var(--fg-muted)]">
                    ( SYSTEM MOTION )
                  </div>
                  <div className="absolute bottom-4 right-4 px-2 py-0.5 rounded bg-black/60 backdrop-blur-md border border-white/10 font-mono-label text-[8px] tracking-wider text-[var(--fg-muted)]">
                    K // LOOP
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <p className="px-4 pb-6 font-mono-label text-[10px] text-[var(--fg-faint)] md:px-10">
        KANAV GUPTA · © 2026 KANAV GUPTA. ALL RIGHTS RESERVED.
      </p>

      {/* metallic embossed wordmark band */}
      <div className="metal-band relative overflow-hidden py-10 md:py-16" aria-hidden>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="emboss-text select-none whitespace-nowrap text-center font-display text-[clamp(3.4rem,14vw,13rem)] uppercase leading-none tracking-tight"
        >
          Kanav&nbsp;Gupta
        </motion.h2>
      </div>
    </footer>
  );
}
