"use client";

import { motion } from "framer-motion";

const BUILDS = [
  {
    title: "Agentic Research Desk",
    stack: ["Claude", "OpenRouter", "Next.js"],
    result: "Multi-agent pipeline that drafts sourced briefs from a single prompt.",
    hue: 210,
  },
  {
    title: "Ops Automation Mesh",
    stack: ["n8n", "Supabase", "Composio"],
    result: "24/7 workflow grid handling intake, enrichment and alerts without manual touch.",
    hue: 150,
  },
  {
    title: "Model Router Gateway",
    stack: ["Groq", "DeepSeek", "Gemini"],
    result: "Latency-aware router that cut inference cost while keeping quality gates green.",
    hue: 30,
  },
  {
    title: "Cinematic Portfolio Engine",
    stack: ["R3F", "Framer Motion", "Tailwind"],
    result: "Scroll-driven 3D site system — the one you are reading right now.",
    hue: 280,
  },
  {
    title: "Discord Ops Copilot",
    stack: ["Discord.js", "Claude", "CLI"],
    result: "Bot that triages issues and runs scripted fixes from chat commands.",
    hue: 350,
  },
  {
    title: "Vision Intake Pipeline",
    stack: ["Gemini", "Supabase", "Webhooks"],
    result: "Image-to-structured-data flow feeding a live dashboard end to end.",
    hue: 90,
  },
];

export default function ArchiveSection() {
  return (
    <section id="archive" className="overflow-hidden bg-[var(--bg)] py-28">
      <div className="px-4 md:px-10">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          className="font-mono-label mb-6 text-center text-[11px] text-[var(--fg-muted)]"
        >
          ( REDEFINING WHAT ONE BUILDER SHIPS )
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 44 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="font-display mx-auto max-w-5xl text-center text-[clamp(2.4rem,8vw,6.5rem)] uppercase leading-[0.95]"
        >
          Archive of Selected
          <br />
          Builds by Kanav
        </motion.h2>
      </div>

      {/* horizontal strip */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="scroll-strip mt-16 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 md:px-10"
      >
        {BUILDS.map((b, i) => (
          <article
            key={b.title}
            data-cursor-grow
            className="group w-[78vw] shrink-0 snap-start rounded-lg border border-[var(--card-border)] bg-[var(--card)] sm:w-[46vw] lg:w-[30vw]"
          >
            <div
              aria-hidden
              className="h-44 rounded-t-lg transition-transform duration-500"
              style={{
                background: `
                  radial-gradient(130% 120% at 15% 20%, hsl(${b.hue} 22% 30% / 0.9), transparent 60%),
                  radial-gradient(120% 130% at 90% 85%, hsl(${b.hue + 50} 18% 18% / 0.9), transparent 55%),
                  var(--bg-soft)`,
              }}
            >
              <span className="font-mono-label block p-4 text-[10px] text-[var(--fg-muted)]">
                BUILD_0{i + 1}
              </span>
            </div>
            <div className="p-5">
              <h3 className="font-display text-lg uppercase">{b.title}</h3>
              <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1">
                {b.stack.map((s) => (
                  <span key={s} className="font-mono-label text-[9px] text-[var(--fg-faint)]">
                    {s}
                  </span>
                ))}
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[var(--fg-muted)]">{b.result}</p>
            </div>
          </article>
        ))}
      </motion.div>

      <p className="font-mono-label mt-4 px-4 text-[10px] text-[var(--fg-faint)] md:px-10">
        DRAG / SCROLL →
      </p>
    </section>
  );
}
