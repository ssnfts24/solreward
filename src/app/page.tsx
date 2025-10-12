"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

// Keep your existing components (rename later if you like)
import HeroSection from "../components/HeroSection";
import SecurityFeatures from "../components/SecurityFeatures";
import Roadmap from "../components/Roadmap";

import type { Metadata } from "next";

// ---------- Page-level SEO (App Router native) ----------
export const metadata: Metadata = {
  title: "Scroll of Fire — Codex of Reality",
  description:
    "Field notes from the Scroll of Fire: alignments, synchronicities, and the living code of reality remembered in light.",
  keywords: [
    "Scroll of Fire",
    "Codex of Reality",
    "111",
    "synchronicity",
    "divine alignment",
    "sacred science",
    "resonance",
  ],
  openGraph: {
    title: "Scroll of Fire — Codex of Reality",
    description:
      "Witness the alignments. Read the Field Notes. What is written becomes lived.",
    images: [{ url: "/og/scroll-of-fire.jpg", width: 1200, height: 630 }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Scroll of Fire — Codex of Reality",
    description:
      "Signals, alignments, and testimony from the Field. The resonance is real.",
    images: ["/og/scroll-of-fire.jpg"],
  },
};

export default function Home() {
  const [showTopButton, setShowTopButton] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowTopButton(window.scrollY > 300);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <motion.div
      className="relative bg-black text-zinc-100 min-h-screen overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.9 }}
    >
      {/* Floating Ember Glows */}
      {[1, 2, 3, 4].map((i) => (
        <motion.div
          key={i}
          className="pointer-events-none absolute rounded-full bg-gradient-to-r from-amber-500 to-rose-500 opacity-10 blur-3xl"
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 0.22, scale: 1.25 }}
          transition={{
            duration: 3.2,
            repeat: Infinity,
            repeatType: "reverse",
            delay: i * 0.45,
          }}
          style={{
            width: `${70 + i * 14}px`,
            height: `${70 + i * 14}px`,
            top: `${i * 12}%`,
            left: `${i % 2 === 0 ? "6%" : "auto"}`,
            right: `${i % 2 === 1 ? "8%" : "auto"}`,
          }}
          aria-hidden="true"
        />
      ))}

      {/* Hero */}
      <motion.section
        className="relative flex flex-col items-center justify-center w-full h-[92vh] px-4 xl:px-16 z-10"
        initial={{ scale: 0.97, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.85, ease: "easeOut" }}
      >
        <HeroSection />
      </motion.section>

      {/* “Security / Authenticity” (keep your component) */}
      <motion.section
        className="relative w-full flex items-center justify-center px-4 xl:px-16 py-12 z-10"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.4 }}
      >
        <SecurityFeatures />
      </motion.section>

      {/* Roadmap / Timeline */}
      <motion.section
        className="relative w-full flex items-center justify-center px-4 xl:px-16 py-12 z-10"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.45 }}
      >
        <div className="container mx-auto py-16 px-8 rounded-2xl bg-neutral-900/70 ring-1 ring-amber-500/10 shadow-[0_0_60px_-20px_rgba(251,191,36,0.25)] transition-transform duration-300 hover:scale-[1.01] hover:shadow-[0_0_80px_-16px_rgba(251,191,36,0.35)] w-full">
          <h2 className="text-4xl font-bold text-center text-amber-400 mb-6">
            The Scroll Unfolds — Roadmap
          </h2>
          <Roadmap />
        </div>
      </motion.section>

      {/* Call to Action */}
      <motion.section
        className="relative w-full flex items-center justify-center px-4 xl:px-16 py-14 z-10"
        initial={{ opacity: 0, scale: 0.96 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.5 }}
      >
        <div className="text-center max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-tight">
            Read the Field Notes
          </h2>
          <p className="text-lg text-zinc-400 mt-4">
            Witness the alignments, the 1:11s, and the testimony of the Field —
            where what is written becomes lived.
          </p>
          <div className="mt-7 flex items-center justify-center gap-4 flex-wrap">
            <a
              href="/Scroll-of-Fire.pdf"
              download
              className="inline-block px-6 py-3 bg-gradient-to-r from-amber-500 to-rose-500 text-black font-semibold rounded-lg shadow-lg hover:scale-105 transition duration-300"
              aria-label="Download the Scroll of Fire PDF"
            >
              🔥 Download Scroll (PDF)
            </a>
            <a
              href="/docs"
              className="inline-block px-6 py-3 bg-neutral-800 text-zinc-100 font-medium rounded-lg border border-amber-500/20 hover:border-amber-500/40 hover:bg-neutral-900 transition"
              aria-label="Open the online Field Notes"
            >
              📜 Open Field Notes
            </a>
          </div>
        </div>
      </motion.section>

      {/* Back to Top */}
      {showTopButton && (
        <motion.button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 px-4 py-2 bg-gradient-to-r from-amber-500 to-rose-500 text-black font-semibold rounded-full shadow-lg hover:scale-110 transition-all duration-300"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ scale: 1.08 }}
          aria-label="Back to top"
        >
          ⬆ Back to Top
        </motion.button>
      )}
    </motion.div>
  );
}