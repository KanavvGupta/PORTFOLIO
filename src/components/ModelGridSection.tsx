"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";

const MODELS = [
  {
    name: "Claude",
    logo: "/logos/claude.svg",
    role: "Deep reasoning",
    note: "Long-context planning, agentic tool use, code that survives review.",
    hue: 24,
  },
  {
    name: "Gemini",
    logo: "/logos/googlegemini.svg",
    role: "Multimodal systems",
    note: "Vision + text pipelines, grounding against live data at scale.",
    hue: 215,
  },
  {
    name: "DeepSeek",
    logo: "/logos/deepseek.svg",
    role: "Efficient depth",
    note: "Open-weight reasoning where cost per token actually matters.",
    hue: 250,
  },
  {
    name: "Groq · Llama",
    logo: null,
    role: "High-speed inference",
    note: "Sub-second responses for the interactive paths users feel.",
    hue: 12,
  },
  {
    name: "GPT",
    logo: null,
    role: "Generalist baseline",
    note: "The control group every routing decision is benchmarked against.",
    hue: 160,
  },
];

function TiltCard({ children, hue }: { children: React.ReactNode; hue: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const onMove = (e: React.MouseEvent) => {
    if (reduced || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    ref.current.style.transform = `perspective(700px) rotateY(${px * 10}deg) rotateX(${-py * 10}deg) scale(1.02)`;
  };
  const onLeave = () => {
    if (ref.current) ref.current.style.transform = "";
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      data-cursor-grow
      className="h-full rounded-lg border border-[var(--card-border)] bg-[var(--card)] p-6 transition-transform duration-200 will-change-transform"
      style={{
        backgroundImage: `radial-gradient(140% 110% at 80% 0%, hsl(${hue} 18% 18% / 0.55), transparent 55%)`,
      }}
    >
      {children}
    </div>
  );
}

export default function ModelGridSection() {
  return (
    <section id="models" className="bg-[var(--bg)] px-4 py-28 md:px-10">
      <div className="mx-auto max-w-6xl">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          className="font-mono-label mb-3 text-[11px] text-[var(--fg-muted)]"
        >
          ( ROUTED BY STRENGTH, NOT HYPE )
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="font-display mb-16 text-[clamp(2.2rem,6vw,4.5rem)] uppercase leading-none"
        >
          The Model Bench
        </motion.h2>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {MODELS.map((m, i) => (
            <motion.div
              key={m.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
            >
              <TiltCard hue={m.hue}>
                <div className="mb-8 flex items-center justify-between">
                  {m.logo ? (
                    <Image
                      src={m.logo}
                      alt={`${m.name} mark`}
                      width={28}
                      height={28}
                      className="logo-img opacity-80"
                    />
                  ) : (
                    <span
                      aria-hidden
                      className="inline-block h-7 w-7 rounded-sm"
                      style={{
                        background: `conic-gradient(from 220deg, hsl(${m.hue} 20% 62%), hsl(${m.hue} 12% 28%), hsl(${m.hue} 20% 62%))`,
                      }}
                    />
                  )}
                  <span className="font-mono-label text-[10px] text-[var(--fg-faint)]">0{i + 1}</span>
                </div>
                <h3 className="font-display text-xl uppercase">{m.name}</h3>
                <p className="font-mono-label mt-1 text-[10px] text-[var(--accent)]">{m.role}</p>
                <p className="mt-4 text-sm leading-relaxed text-[var(--fg-muted)]">{m.note}</p>
              </TiltCard>
            </motion.div>
          ))}

          {/* routing summary card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="flex h-full flex-col justify-between rounded-lg border border-dashed border-[var(--card-border)] p-6"
          >
            <p className="text-sm leading-relaxed text-[var(--fg-muted)]">
              None of these is &ldquo;the best model.&rdquo; The system is the skill:
              routing, fallbacks, structured output contracts and evals that
              decide who answers what.
            </p>
            <span className="font-mono-label mt-6 text-[10px] text-[var(--fg-faint)]">
              ROUTER &gt; MODEL
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
