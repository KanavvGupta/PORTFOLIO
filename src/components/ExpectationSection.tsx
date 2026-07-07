"use client";

import { motion } from "framer-motion";

const BANDS = [
  {
    word: "SYSTEM",
    sub: "Nothing ships as a one-off script",
    body:
      "Every build gets state, retries, logs and a place to live. If it can't survive a restart, it isn't done.",
    labels: ["LOGIC BUILD", "PIPELINES", "STATE-FIRST"],
  },
  {
    word: "DEPTH",
    sub: "Model choices are argued, not assumed",
    body:
      "I benchmark the routing before I defend it — which model, which context size, which fallback, and what it costs per call.",
    labels: ["EVALS", "ROUTING", "COST-AWARE"],
  },
  {
    word: "MOTION",
    sub: "Interfaces that behave like film",
    body:
      "Scroll choreography, kinetic type and 3D that serves the story — tuned until the easing feels inevitable, then cut back for reduced-motion users.",
    labels: ["PIXEL PERFECT", "AERO DESIGN", "DIGITAL ART"],
  },
  {
    word: "PRECISION",
    sub: "Small details carry the whole build",
    body:
      "Type scales on a grid, contrast passes checks, touch targets are honest, and the console stays clean on every route.",
    labels: ["A11Y", "TYPE SYSTEM", "CLEAN CONSOLE"],
  },
  {
    word: "COMMUNICATION",
    sub: "You always know where the build stands",
    body:
      "Short async updates, decisions written down, demos over descriptions. No vanishing act between kickoff and delivery.",
    labels: ["ASYNC-FIRST", "WRITTEN DECISIONS", "DEMOS"],
  },
];

export default function ExpectationSection() {
  return (
    <section className="bg-[var(--bg-soft)] px-4 py-28 md:px-10">
      <div className="mx-auto max-w-6xl">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          className="font-mono-label mb-16 text-[11px] text-[var(--fg-muted)]"
        >
          ( WHAT YOU CAN EXPECT, WORKING WITH ME )
        </motion.p>

        <div>
          {BANDS.map((b, i) => (
            <motion.article
              key={b.word}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="grid gap-6 border-t border-[var(--line)] py-12 md:grid-cols-[1fr_minmax(0,420px)] md:gap-16"
            >
              <div>
                <h3 className="font-display text-[clamp(2.6rem,8vw,6.5rem)] uppercase leading-none text-[var(--fg)]">
                  <span className="mr-4 align-super font-mono-label text-[11px] text-[var(--fg-faint)]">
                    0{i + 1}
                  </span>
                  {b.word}
                </h3>
              </div>
              <div className="flex flex-col justify-center">
                <h4 className="mb-2 text-base font-medium text-[var(--fg)]">{b.sub}</h4>
                <p className="text-sm leading-relaxed text-[var(--fg-muted)]">{b.body}</p>
                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5">
                  {b.labels.map((l) => (
                    <span key={l} className="font-mono-label text-[9px] text-[var(--fg-faint)]">
                      {l}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
