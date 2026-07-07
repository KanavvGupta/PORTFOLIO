"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import ThemeToggle from "./ThemeToggle";

/** Liquid-metal "K" monogram — inline SVG, original mark. */
export function KMonogram({ size = 22 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-label="Kanav Gupta monogram"
    >
      <defs>
        <linearGradient id="kmetal" x1="4" y1="2" x2="28" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#f4f4f6" />
          <stop offset="0.45" stopColor="#9a9ba0" />
          <stop offset="0.7" stopColor="#dedfe2" />
          <stop offset="1" stopColor="#77787c" />
        </linearGradient>
      </defs>
      <path
        d="M7 3.5c2.6 0 4 1.3 4 3.6v7.2L21.4 4.4c.8-.9 1.9-.9 2.9-.9h4L17 15.2c4.6.9 7.2 3.5 8.7 7.9l3 8.4h-4.3c-2.3 0-3.4-.8-4-2.8l-1.6-4.8c-1-3-2.8-4.4-5.8-4.6v8.6c0 2.3-1.4 3.6-4 3.6H5V3.5h2Z"
        fill="url(#kmetal)"
      />
    </svg>
  );
}

const LINKS = [
  { label: "Systems", href: "#systems" },
  { label: "Models", href: "#models" },
  { label: "Archive", href: "#archive" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="fixed left-1/2 top-4 z-[80] -translate-x-1/2">
        <nav
          className="flex h-12 w-[min(92vw,560px)] items-center justify-between rounded-xl border border-[var(--card-border)] bg-black/70 px-2 backdrop-blur-md"
          aria-label="Primary"
        >
          <a
            href="#contact"
            aria-label="Email Kanav"
            className="flex h-11 w-11 items-center justify-center text-neutral-300 transition-colors hover:text-white"
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="m3 7 9 6 9-6" />
            </svg>
          </a>

          <a href="#top" aria-label="Back to top" className="flex h-11 items-center px-4">
            <KMonogram />
          </a>

          <div className="flex items-center">
            <ThemeToggle />
            <button
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
              className="flex h-11 w-11 items-center justify-center text-neutral-300 transition-colors hover:text-white"
            >
              <motion.svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="1.8"
                animate={open ? "open" : "closed"}
              >
                <motion.line
                  x1="4" x2="20"
                  variants={{ closed: { y1: 9, y2: 9, rotate: 0 }, open: { y1: 12, y2: 12, rotate: 45 } }}
                  style={{ originX: "12px", originY: "12px" }}
                />
                <motion.line
                  x1="4" x2="20"
                  variants={{ closed: { y1: 15, y2: 15, rotate: 0 }, open: { y1: 12, y2: 12, rotate: -45 } }}
                  style={{ originX: "12px", originY: "12px" }}
                />
              </motion.svg>
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed left-1/2 top-20 z-[79] w-[min(92vw,560px)] -translate-x-1/2 rounded-xl border border-[var(--card-border)] bg-[var(--card)]/95 p-2 backdrop-blur-lg"
          >
            <ul>
              {LINKS.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i }}
                >
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="font-display block px-4 py-3 text-2xl uppercase text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)]"
                  >
                    {l.label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
