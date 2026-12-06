"use client";

import { motion } from "framer-motion";
import type { Metadata } from "next";

/* ---------------- SEO (App Router) ---------------- */
export const metadata: Metadata = {
  title: "Roadmap — Scroll of Fire (Codex of Reality)",
  description:
    "The Scroll unfolds in phases: archive, field notes, releases, and a living timeline of synchronicities.",
  alternates: { canonical: "/roadmap" },
  openGraph: {
    title: "Roadmap — Scroll of Fire",
    description:
      "Archive → Field Notes → Releases → Timeline. What is written becomes lived.",
    url: "https://your-domain.tld/roadmap",
    type: "website",
    images: [{ url: "/og/roadmap.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Roadmap — Scroll of Fire",
    description:
      "Phases for the Living Codex: documentation, releases, and proofs.",
    images: ["/og/roadmap.jpg"],
  },
};

/* ---------------- Data ---------------- */
const roadmapData = [
  {
    phase: "Phase I",
    title: "Foundation & Archive",
    details: [
      "📜 Establish the GitHub archive (images, PDFs, logs, media).",
      "🖼 Social preview art + OG/Twitter images.",
      "🧭 Link hub (Linktree/Pages) with GitHub, X, Patreon, License.",
      "⚖️ All rights reserved from November 23, 2026 (copies obtained before that date keep CC BY-NC 4.0); third-party attributions preserved.",
    ],
  },
  {
    phase: "Phase II",
    title: "Field Notes & Method",
    details: [
      "🕯 Witness → Record → Align → Share workflow documented.",
      "⏱ Time/number capture convention (1:11, 12:12 → 12:13, etc.).",
      "🔎 Issue template for ‘Signal’ submissions (community witness).",
      "📖 /whitepaper page with embedded PDF + download.",
    ],
  },
  {
    phase: "Phase III",
    title: "Releases & Media Packs",
    details: [
      "📦 Monthly Releases: PDFs/ZIPs of images + captions + proofs.",
      "📰 RSS feed for releases; auto-post via Zapier/IFTTT.",
      "🎬 Hero video/reel assets; caption library synced to posts.",
      "🔗 DOI via Zenodo (optional) for citable snapshots.",
    ],
  },
  {
    phase: "Phase IV",
    title: "Searchable Timeline",
    details: [
      "🗂 Timeline view (filter by date/number/signal type).",
      "🔁 Cross-links between paired witnesses (e.g., your + Tanya’s).",
      "📚 Compendium v1 (printable zine) from curated entries.",
      "🌐 Public roadmap & contribution guide for collaborators.",
    ],
  },
  {
    phase: "Phase V",
    title: "Experiments & Tools",
    details: [
      "🧪 Lightweight ‘signal logger’ UI for quick entries.",
      "🖼 Image footer/watermark generator (license + seal).",
      "🧠 Optional research license for non-commercial model use.",
      "🛡 Content authenticity notes (hash/commit references).",
    ],
  },
];

export default function RoadmapPage() {
  return (
    <motion.section
      className="relative container mx-auto pt-[100px] pb-32 px-6 lg:px-12 min-h-screen bg-black text-zinc-100"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, delay: 0.2 }}
    >
      {/* Ember field */}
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
      <h1 className="text-4xl md:text-5xl font-bold text-center mb-14">
        <span className="bg-gradient-to-r from-amber-400 via-rose-400 to-yellow-300 bg-clip-text text-transparent drop-shadow-[0_0_22px_rgba(251,191,36,0.28)]">
          Scroll of Fire — Roadmap
        </span>
      </h1>

      {/* Timeline grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 relative z-10">
        {roadmapData.map(({ phase, title, details }, index) => (
          <motion.div
            key={phase}
            className="bg-neutral-900/70 ring-1 ring-amber-500/10 p-6 rounded-2xl shadow-[0_0_40px_-18px_rgba(251,191,36,0.25)] hover:shadow-[0_0_55px_-16px_rgba(251,191,36,0.35)] transition-transform duration-300 hover:scale-[1.02]"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: index * 0.12 }}
          >
            <h2 className="text-2xl font-semibold text-amber-300">
              {phase} — {title}
            </h2>
            <ul className="mt-4 space-y-2 text-zinc-300">
              {details.map((d, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="text-amber-400" aria-hidden="true">
                    ✦
                  </span>
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>

      {/* CTA buttons */}
      <motion.div
        className="mt-14 flex flex-wrap items-center justify-center gap-4 relative z-10"
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <a
          href="/whitepaper"
          className="px-6 py-3 rounded-lg font-semibold text-black bg-gradient-to-r from-amber-500 to-rose-500 shadow-lg hover:scale-105 transition"
        >
          📜 Read the Scroll
        </a>
        <a
          href="/releases"
          className="px-6 py-3 rounded-lg font-medium bg-neutral-800 border border-amber-500/20 hover:border-amber-500/40 hover:bg-neutral-900 transition"
        >
          🔥 Latest Releases
        </a>
        <a
          href="https://github.com/ssnfts24/scroll-of-fire/blob/main/LICENSE.md"
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-3 rounded-lg font-medium bg-neutral-800 border border-amber-500/20 hover:border-amber-500/40 hover:bg-neutral-900 transition"
        >
          ⚖️ License
        </a>
      </motion.div>
    </motion.section>
  );
}