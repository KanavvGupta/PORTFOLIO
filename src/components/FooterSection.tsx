"use client";

import { motion } from "framer-motion";

const EMAIL = "simplykanav@gmail.com";

export default function FooterSection() {
  return (
    <footer id="contact" className="relative bg-[var(--bg)]">
      {/* pre-footer caption rule (NUDOT style) */}
      <div className="flex flex-col justify-between gap-2 border-t border-[var(--line)] px-4 py-5 font-mono-label text-[10px] text-[var(--fg-muted)] md:flex-row md:px-10">
        <span>AI SPECIALIST · DEVELOPER</span>
        <span>AGENTIC SYSTEMS · MOTION INTERFACES</span>
        <span>EST. 2025 · DELHI</span>
      </div>

      <div className="px-4 py-20 md:px-10 md:py-28">
        {/* big Anton CTA */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-[clamp(2.6rem,10vw,8rem)] uppercase leading-[0.9] text-[var(--fg)]"
        >
          When are we
          <br />
          starting?
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-10 max-w-md text-sm leading-relaxed text-[var(--fg-muted)]"
        >
          I design and ship agentic systems: model pipelines that reason,
          automations that run unattended, and interfaces with real motion
          craft. If you&apos;re building something where AI has to actually
          work, let&apos;s talk.
        </motion.p>

        <motion.a
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, delay: 0.15 }}
          href={`https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}`}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor-grow
          className="mt-8 block break-all font-[var(--font-grotesk)] text-[clamp(1.6rem,5.5vw,3.6rem)] font-light tracking-tight text-[var(--fg)] underline-offset-8 hover:underline"
        >
          {EMAIL}
        </motion.a>

        <p className="mt-4 text-sm text-[var(--fg-faint)]">Delhi, India</p>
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
