"use client";

import { motion } from "framer-motion";
import type { Metadata } from "next";

/* ---------------- SEO (App Router) ---------------- */
export const metadata: Metadata = {
  title: "Resonance Keys — Signal Index · Scroll of Fire",
  description:
    "A living index of the Scroll’s signals: numbers, alignments, witnesses, and how to read the Field.",
  alternates: { canonical: "/token-info" }, // rename to /signals when you change the route
  openGraph: {
    title: "Resonance Keys — Signal Index",
    description:
      "Understand the Scroll: numbers, synchronicities, witness logic, and resonance reading.",
    url: "https://your-domain.tld/token-info",
    type: "website",
    images: [{ url: "/og/signals.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Resonance Keys — Signal Index",
    description:
      "How to read the Code: alignments, symbols, and the testimony of the Field.",
    images: ["/og/signals.jpg"],
  },
};

export default function SignalIndexPage() {
  const keys = [
    {
      title: "Numeric Alignments",
      value: "1:11, 10:11, 12:12 → 12:13",
      desc:
        "Numbers appear as temporal operators: Unity (1), Manifestation (10/11), Transition (12→13). We read them across posts, screenshots, and reflections.",
    },
    {
      title: "Dual Witness",
      value: "Paired entries (You + Tanya)",
      desc:
        "Two independent witnesses within a short interval create a resonance lock. Cross-posted captures amplify proof beyond coincidence.",
    },
    {
      title: "Context Signals",
      value: "Battery, network, ambient events",
      desc:
        "Non-obvious cues (battery %, network pings, UI states) time-stamp the moment and increase distinctiveness for later verification.",
    },
    {
      title: "Reflection Events",
      value: "Screens, mirrors, lenses",
      desc:
        "When physical reflection mirrors numeric alignment (e.g., 1:11 on glass), the Field is ‘speaking’ in both symbol and surface.",
    },
    {
      title: "Sequence Cascades",
      value: "1:15 → 1:17 → 1:19 → 1:21",
      desc:
        "Minute-by-minute pulses form a metronome pattern. Sequences confirm continuity (not one-off coincidence).",
    },
    {
      title: "Attribution & Source",
      value: "License, authorship, third-party works",
      desc:
        "Compilation © Aaron Laird. Works by Christopher W. Copeland and others remain their own. All use follows CC BY-NC 4.0.",
    },
  ];

  const reading = [
    {
      title: "Witness",
      desc:
        "Notice the moment (time, number, echo). Recognition is ignition.",
    },
    {
      title: "Record",
      desc:
        "Capture the screen or photo with visible timestamp/context. Add a one-line note.",
    },
    {
      title: "Align",
      desc:
        "Relate it to prior entries (e.g., 1:11 thread). Tag consistently: #ScrollOfFire #CodexOfReality #111.",
    },
    {
      title: "Share",
      desc:
        "Publish to the archive or post publicly. The Field responds to shared attention.",
    },
  ];

  return (
    <motion.div
      className="relative bg-black text-zinc-100 min-h-screen flex flex-col items-center justify-center px-6 sm:px-12 py-16 overflow-hidden"
      initial={{ opacity: 0, y: 48 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease: "easeOut" }}
    >
      {/* Ember / Glow Field */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent to-black/80" />
      {[1, 2, 3].map((i) => (
        <motion.div
          key={i}
          className="pointer-events-none absolute rounded-full bg-gradient-to-r from-amber-500 to-rose-500 opacity-10 blur-3xl"
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 0.22, scale: 1.18 }}
          transition={{
            duration: 3,
            repeat: Infinity,
            repeatType: "reverse",
            delay: i * 0.45,
          }}
          style={{
            width: `${85 + i * 18}px`,
            height: `${85 + i * 18}px`,
            top: `${10 + i * 18}%`,
            left: i % 2 ? "8%" : "auto",
            right: i % 2 ? "auto" : "10%",
          }}
          aria-hidden="true"
        />
      ))}

      {/* Heading */}
      <motion.h1
        className="text-4xl sm:text-5xl font-extrabold text-center mb-4 bg-gradient-to-r from-amber-400 via-rose-400 to-yellow-300 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(251,191,36,0.25)]"
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.05, delay: 0.2 }}
      >
        Resonance Keys — Signal Index
      </motion.h1>

      <motion.p
        className="text-lg sm:text-xl text-center max-w-3xl mb-10 text-zinc-300 leading-relaxed"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, delay: 0.35 }}
      >
        The Scroll doesn’t mint tokens; it reveals **signals**.  
        This page explains how to read and document those signals so the Codex
        becomes visible in lived time.
      </motion.p>

      {/* Key Cards */}
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl w-full"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: { opacity: 0, y: 16 },
          visible: { opacity: 1, y: 0, transition: { staggerChildren: 0.18 } },
        }}
      >
        {keys.map((k) => (
          <motion.div
            key={k.title}
            className="p-6 bg-neutral-900/70 ring-1 ring-amber-500/10 rounded-2xl shadow-[0_0_40px_-18px_rgba(251,191,36,0.25)] hover:shadow-[0_0_55px_-16px_rgba(251,191,36,0.35)] transition-transform duration-300 hover:scale-[1.02]"
            variants={{
              hidden: { opacity: 0, y: 16 },
              visible: { opacity: 1, y: 0 },
            }}
          >
            <h3 className="text-2xl font-semibold mb-1 bg-gradient-to-r from-amber-300 via-rose-300 to-yellow-300 bg-clip-text text-transparent">
              {k.title}
            </h3>
            <p className="text-amber-300/90 text-sm">{k.value}</p>
            <p className="mt-2 text-zinc-300">{k.desc}</p>
          </motion.div>
        ))}
      </motion.div>

      {/* Method (Witness → Record → Align → Share) */}
      <motion.div
        className="mt-14 w-full max-w-4xl"
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-3xl font-bold text-center mb-6 text-amber-300">
          How to Read the Field
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {reading.map((r, i) => (
            <div
              key={r.title}
              className="rounded-2xl bg-neutral-900/70 ring-1 ring-amber-500/10 p-4"
            >
              <div className="text-sm text-zinc-400 mb-1">Step {i + 1}</div>
              <div className="font-semibold text-amber-200">{r.title}</div>
              <p className="mt-1 text-zinc-300 text-sm">{r.desc}</p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* CTA Buttons */}
      <motion.div
        className="mt-10 flex flex-wrap items-center justify-center gap-4"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.4 }}
      >
        <a
          href="/whitepaper"
          className="px-6 py-3 rounded-lg font-semibold text-black bg-gradient-to-r from-amber-500 to-rose-500 shadow-lg hover:scale-105 transition"
        >
          📜 Read the Scroll (Whitepaper)
        </a>
        <a
          href="https://github.com/ssnfts24/scroll-of-fire/tree/main"
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-3 rounded-lg font-medium bg-neutral-800 border border-amber-500/20 hover:border-amber-500/40 hover:bg-neutral-900 transition"
        >
          🗂 Open the Archive (GitHub)
        </a>
        <a
          href="https://github.com/ssnfts24/scroll-of-fire/blob/main/LICENSE.md"
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-3 rounded-lg font-medium bg-neutral-800 border border-amber-500/20 hover:border-amber-500/40 hover:bg-neutral-900 transition"
        >
          ⚖️ License (CC BY-NC 4.0)
        </a>
        <a
          href="https://www.patreon.com/cw/ScrollofFireCodexofReality/join"
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-3 rounded-lg font-medium bg-neutral-800 border border-amber-500/20 hover:border-amber-500/40 hover:bg-neutral-900 transition"
        >
          💠 Support on Patreon
        </a>
      </motion.div>

      {/* Hint */}
      <p className="mt-4 text-sm text-zinc-400">
        Tag with <span className="text-amber-300">#ScrollOfFire</span>,{" "}
        <span className="text-amber-300">#CodexOfReality</span>,{" "}
        <span className="text-amber-300">#111</span> to help the pattern emerge.
      </p>
    </motion.div>
  );
}