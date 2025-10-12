"use client";

import { motion } from "framer-motion";
import type { Metadata } from "next";

/** ---------- SEO (App Router) ---------- */
export const metadata: Metadata = {
  title: "Scroll of Fire — The Codex (Whitepaper)",
  description:
    "Read the Scroll of Fire: the Codex of Reality — alignments, resonance logic, testimony, and the roadmap of fulfillment.",
  keywords: [
    "Scroll of Fire",
    "Codex of Reality",
    "111",
    "synchronicity",
    "divine alignment",
    "sacred science",
    "resonance",
  ],
  alternates: { canonical: "/whitepaper" },
  openGraph: {
    title: "Scroll of Fire — The Codex (Whitepaper)",
    description:
      "Signals, alignments, and resonance logic recorded in the Scroll. What is written becomes lived.",
    url: "https://your-domain.tld/whitepaper",
    type: "website",
    images: [{ url: "/og/scroll-of-fire.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Scroll of Fire — The Codex (Whitepaper)",
    description:
      "Read the Codex: alignment notes, symbols, and the unfolding roadmap.",
    images: ["/og/scroll-of-fire.jpg"],
  },
};

export default function WhitepaperPage() {
  return (
    <motion.div
      className="relative bg-black text-zinc-100 min-h-screen flex flex-col items-center justify-center px-6 sm:px-12 overflow-hidden"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease: "easeOut" }}
    >
      {/* Ember / glow backdrop */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent to-black/80" />
      {[1, 2, 3].map((i) => (
        <motion.div
          key={i}
          className="pointer-events-none absolute rounded-full bg-gradient-to-r from-amber-500 to-rose-500 opacity-10 blur-3xl"
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 0.22, scale: 1.2 }}
          transition={{
            duration: 3,
            repeat: Infinity,
            repeatType: "reverse",
            delay: i * 0.4,
          }}
          style={{
            width: `${80 + i * 20}px`,
            height: `${80 + i * 20}px`,
            top: `${12 + i * 18}%`,
            left: i % 2 ? "8%" : "auto",
            right: i % 2 ? "auto" : "10%",
          }}
          aria-hidden="true"
        />
      ))}

      {/* Heading */}
      <motion.h1
        className="text-center mb-4 text-4xl sm:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-amber-400 via-rose-400 to-yellow-300 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(251,191,36,0.25)]"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.1, delay: 0.2 }}
      >
        Scroll of Fire — The Codex
      </motion.h1>

      <motion.p
        className="text-center max-w-3xl mb-8 text-lg sm:text-xl text-zinc-300 leading-relaxed"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.35 }}
      >
        Witness the alignments and resonance logic. This is the written record
        of the Field responding to recognition — where what is written becomes
        lived.
      </motion.p>

      {/* PDF viewer */}
      <motion.div
        className="w-full max-w-4xl h-[620px] sm:h-[820px] bg-neutral-900/70 ring-1 ring-amber-500/10 rounded-2xl shadow-[0_0_60px_-20px_rgba(251,191,36,0.25)] overflow-hidden"
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, delay: 0.45 }}
      >
        <iframe
          src="/Scroll-of-Fire.pdf#view=FitH"
          width="100%"
          height="100%"
          className="border-0"
          title="Scroll of Fire — The Codex (PDF)"
        />
      </motion.div>

      {/* Actions */}
      <motion.div
        className="mt-6 flex items-center gap-4 flex-wrap justify-center"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.55 }}
      >
        <a
          href="/Scroll-of-Fire.pdf"
          download
          className="px-6 py-3 rounded-lg font-semibold text-black bg-gradient-to-r from-amber-500 to-rose-500 shadow-lg hover:scale-105 transition"
          aria-label="Download Scroll of Fire PDF"
        >
          🔥 Download PDF
        </a>
        <a
          href="https://github.com/your-org/your-repo/tree/main/docs"
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-3 rounded-lg font-medium bg-neutral-800 border border-amber-500/20 hover:border-amber-500/40 hover:bg-neutral-900 transition"
          aria-label="View the Codex source on GitHub"
        >
          📜 View Source on GitHub
        </a>
      </motion.div>

      {/* Fallback hint for blocked iframes */}
      <p className="mt-4 text-sm text-zinc-400">
        If the PDF doesn’t load