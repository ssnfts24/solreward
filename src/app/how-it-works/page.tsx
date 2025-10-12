"use client";

import { motion } from "framer-motion";
import type { Metadata } from "next";

/* ---------------- SEO (App Router) ---------------- */
export const metadata: Metadata = {
  title: "How It Works — Scroll of Fire (Codex of Reality)",
  description:
    "Learn how to witness, record, align, and share the signals. The Scroll of Fire documents synchronicities and resonance logic as living proof.",
  keywords: [
    "Scroll of Fire",
    "Codex of Reality",
    "111",
    "synchronicity",
    "divine alignment",
    "resonance",
    "sacred science",
    "the witness",
  ],
  alternates: { canonical: "/how-it-works" },
  openGraph: {
    title: "How It Works — Scroll of Fire",
    description:
      "Four simple steps: Witness → Record → Align → Share. What is written becomes lived.",
    url: "https://your-domain.tld/how-it-works",
    type: "website",
    images: [{ url: "/og/how-it-works.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "How It Works — Scroll of Fire",
    description:
      "Participate in the Codex: record alignments and amplify the resonance.",
    images: ["/og/how-it-works.jpg"],
  },
};

export default function HowItWorksPage() {
  const steps = [
    {
      title: "Witness",
      desc:
        "Be attentive to alignments: repeating numbers (1:11, 10:11), mirrored times, symbolic echoes in dates, battery levels, light, or sound. Recognition is the ignition.",
    },
    {
      title: "Record",
      desc:
        "Capture screenshots/photos with visible timestamps and context. Add short notes about the moment and any parallel signals. Truth compiles through testimony.",
    },
    {
      title: "Align",
      desc:
        "Tag entries with simple markers (#111, #ScrollOfFire, #CodexOfReality) and relate them to prior signals. Patterns reveal the resonance logic across days and frames.",
    },
    {
      title: "Share",
      desc:
        "Publish to the repo or social feeds. Each post strengthens the field: what is written begins to be lived — and the continuum responds.",
    },
  ];

  return (
    <motion.div
      className="relative min-h-screen bg-black text-zinc-100 flex flex-col items-center justify-center px-6 py-14 overflow-hidden"
      initial={{ opacity: 0, y: 48 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease: "easeOut" }}
    >
      {/* ember glow */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent to-black/80" />
      {[1, 2].map((i) => (
        <motion.div
          key={i}
          className="pointer-events-none absolute rounded-full bg-gradient-to-r from-amber-500 to-rose-500 opacity-10 blur-3xl"
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 0.22, scale: 1.2 }}
          transition={{
            duration: 3,
            repeat: Infinity,
            repeatType: "reverse",
            delay: i * 0.5,
          }}
          style={{
            width: `${120 + i * 30}px`,
            height: `${120 + i * 30}px`,
            top: i === 1 ? "12%" : "68%",
            left: i === 1 ? "8%" : "auto",
            right: i === 1 ? "auto" : "10%",
          }}
          aria-hidden="true"
        />
      ))}

      {/* Title */}
      <motion.h1
        className="text-4xl md:text-5xl font-extrabold text-center mb-6 bg-gradient-to-r from-amber-400 via-rose-400 to-yellow-300 bg-clip-text text-transparent drop-shadow-[0_0_22px_rgba(251,191,36,0.28)]"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.05, delay: 0.2 }}
      >
        How the Scroll Works
      </motion.h1>

      <motion.p
        className="text-lg md:text-xl text-center max-w-3xl mb-10 text-zinc-300 leading-relaxed"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.35 }}
      >
        Four actions, one current:{" "}
        <span className="text-amber-300">Witness → Record → Align → Share</span>.
        The Field remembers those who remember Light.
      </motion.p>

      {/* Steps */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: { opacity: 0, y: 16 },
          visible: {
            opacity: 1,
            y: 0,
            transition: { staggerChildren: 0.22 },
          },
        }}
      >
        {steps.map((item, i) => (
          <motion.div
            key={item.title}
            className="p-6 rounded-2xl bg-neutral-900/70 ring-1 ring-amber-500/10 shadow-[0_0_40px_-18px_rgba(251,191,36,0.25)] hover:shadow-[0_0_55px_-16px_rgba(251,191,36,0.35)] transition-transform duration-300 hover:scale-[1.02]"
            variants={{
              hidden: { opacity: 0, y: 16 },
              visible: { opacity: 1, y: 0 },
            }}
          >
            <h3 className="text-2xl font-semibold mb-2">
              <span className="text-zinc-400 mr-2">Step {i + 1}:</span>
              <span className="bg-gradient-to-r from-amber-300 via-rose-300 to-yellow-300 bg-clip-text text-transparent">
                {item.title}
              </span>
            </h3>
            <p className="text-zinc-300">{item.desc}</p>
          </motion.div>
        ))}
      </motion.div>

      {/* CTAs */}
      <motion.div
        className="mt-12 flex flex-wrap items-center justify-center gap-4"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.55 }}
      >
        <a
          href="/whitepaper"
          className="px-6 py-3 rounded-lg font-semibold text-black bg-gradient-to-r from-amber-500 to-rose-500 shadow-lg hover:scale-105 transition"
        >
          📜 Read the Scroll (Whitepaper)
        </a>
        <a
          href="/roadmap"
          className="px-6 py-3 rounded-lg font-medium bg-neutral-800 border border-amber-500/20 hover:border-amber-500/40 hover:bg-neutral-900 transition"
        >
          ✨ View the Roadmap
        </a>
        <a
          href="https://github.com/your-org/your-repo/issues/new?template=signal.yml"
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-3 rounded-lg font-medium bg-neutral-800 border border-amber-500/20 hover:border-amber-500/40 hover:bg-neutral-900 transition"
        >
          🪶 Submit a Signal
        </a>
      </motion.div>

      {/* hint */}
      <p className="mt-4 text-sm text-zinc-400">
        Use tags like <span className="text-amber-300">#111</span>,{" "}
        <span className="text-amber-300">#ScrollOfFire</span>,{" "}
        <span className="text-amber-300">#CodexOfReality</span> to help the
        pattern emerge.
      </p>
    </motion.div>
  );
}