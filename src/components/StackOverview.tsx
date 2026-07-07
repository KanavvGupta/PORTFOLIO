"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const STACKS = [
  {
    title: "Agents & Reasoning",
    tools: [
      { name: "Claude", logo: "/logos/claude.svg" },
      { name: "Gemini", logo: "/logos/googlegemini.svg" },
      { name: "DeepSeek", logo: "/logos/deepseek.svg" },
      { name: "Groq Llama", logo: null },
      { name: "OpenRouter", logo: null },
    ],
    outcome:
      "Multi-model agents that route each task to the model that does it best — deep reasoning to Claude, speed-critical calls to Groq — with structured outputs your app can trust.",
  },
  {
    title: "Orchestration",
    tools: [
      { name: "n8n", logo: "/logos/n8n.svg" },
      { name: "Supabase", logo: "/logos/supabase.svg" },
      { name: "Composio", logo: null },
      { name: "REST / Webhooks", logo: null },
    ],
    outcome:
      "Automation pipelines that run without you: triggers, retries, state in Postgres, and third-party actions wired through one auditable flow.",
  },
  {
    title: "Interface",
    tools: [
      { name: "Next.js", logo: "/logos/vercel.svg" },
      { name: "React Three Fiber", logo: null },
      { name: "Framer Motion", logo: "/logos/framer.svg" },
      { name: "Tailwind", logo: null },
    ],
    outcome:
      "Front-ends where the motion is the message — scroll-driven 3D, kinetic type, and interfaces that make AI output feel tangible instead of like a chat log.",
  },
  {
    title: "Ops",
    tools: [
      { name: "GitHub", logo: "/logos/github.svg" },
      { name: "CLI Tooling", logo: null },
      { name: "Discord Bots", logo: null },
      { name: "OpenCode", logo: null },
    ],
    outcome:
      "The unglamorous layer that keeps it shipping: versioned repos, scripted deploys, and bots that surface failures where the team already lives.",
  },
];

export default function StackOverview() {
  return (
    <section id="stack" className="relative bg-[var(--bg)] px-4 py-28 md:px-10">
      <div className="mx-auto max-w-6xl">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          className="font-mono-label mb-3 text-[11px] text-[var(--fg-muted)]"
        >
          ( WHAT SYSTEM YOU ACTUALLY GET )
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="font-display mb-16 text-[clamp(2.2rem,6vw,4.5rem)] uppercase leading-none"
        >
          Stack, In Practice
        </motion.h2>

        <div className="grid gap-px overflow-hidden rounded-lg border border-[var(--card-border)] bg-[var(--line)] md:grid-cols-2">
          {STACKS.map((s, i) => (
            <motion.article
              key={s.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group bg-[var(--card)] p-6 transition-colors hover:bg-[var(--bg-soft)] md:p-8"
            >
              <div className="mb-5 flex items-baseline justify-between">
                <h3 className="font-display text-2xl uppercase">{s.title}</h3>
                <span className="font-mono-label text-[10px] text-[var(--fg-faint)]">
                  0{i + 1}
                </span>
              </div>
              <ul className="mb-6 flex flex-wrap gap-x-4 gap-y-2">
                {s.tools.map((t) => (
                  <li key={t.name} className="flex items-center gap-1.5 text-sm text-[var(--fg-muted)]">
                    {t.logo && (
                      <Image
                        src={t.logo}
                        alt=""
                        width={13}
                        height={13}
                        className="logo-img opacity-60"
                      />
                    )}
                    {t.name}
                  </li>
                ))}
              </ul>
              <p className="text-sm leading-relaxed text-[var(--fg-muted)]">{s.outcome}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
