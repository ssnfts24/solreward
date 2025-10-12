"use client";

import "../styles/global.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import type { Metadata } from "next";
import Script from "next/script";

// ---------- Site constants (edit in one place) ----------
const SITE = {
  name: "Scroll of Fire — Codex of Reality",
  short: "Scroll of Fire",
  url: "https://solreward.com", // TODO: change to your final domain
  ogImage: "/og/scroll-of-fire.jpg", // place the file under /public/og/
  twitter: "@SS_NFTs",
  author: "Aaron Laird & Tanya Volosyanko",
  keywords: [
    "Scroll of Fire",
    "Codex of Reality",
    "111",
    "synchronicity",
    "divine alignment",
    "field notes",
    "sacred science",
    "resonance",
  ],
};

// ---------- Metadata (App Router native SEO) ----------
export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: SITE.name,
    template: `%s · ${SITE.short}`,
  },
  description:
    "Field notes from the Scroll of Fire — synchronicity, resonance, and the living code of reality remembered in light.",
  keywords: SITE.keywords,
  authors: [{ name: SITE.author }],
  creator: SITE.author,
  robots: { index: true, follow: true },
  applicationName: SITE.short,
  openGraph: {
    title: SITE.name,
    description:
      "The Scroll of Fire: signals, alignments, and testimony from the Field — what is written becomes lived.",
    url: SITE.url,
    siteName: SITE.short,
    type: "website",
    images: [{ url: SITE.ogImage, width: 1200, height: 630, alt: SITE.short }],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.name,
    description:
      "Witness the alignments. Read the Field Notes. Scroll of Fire — Codex of Reality.",
    creator: SITE.twitter,
    images: [SITE.ogImage],
  },
  alternates: {
    canonical: "/",
    types: {
      "application/rss+xml": "/rss.xml",
    },
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  themeColor: "#0b0b0b",
  verification: {
    // Fill when ready
    google: "",
  },
  other: {
    // 🔗 subtle licensing signal for crawlers & link parsers
    license:
      "https://github.com/ssnfts24/scroll-of-fire/blob/main/LICENSE.md",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const [showTopButton, setShowTopButton] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTopButton(window.scrollY > 300);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <html lang="en" className="scroll-smooth">
      <head>
        {/* Manifest + sitemap + canonical helpers */}
        <link rel="manifest" href="/site.webmanifest" />
        <link rel="sitemap" type="application/xml" title="Sitemap" href="/sitemap.xml" />
        {/* 🔗 Subtle, standards-friendly license link */}
        <link
          rel="license"
          href="https://github.com/ssnfts24/scroll-of-fire/blob/main/LICENSE.md"
        />
        {/* Accessibility: skip to content */}
        <link rel="prefetch" href={SITE.ogImage} as="image" />

        {/* Optional: JSON-LD CreativeWork for richer previews */}
        <Script id="ld-json" type="application/ld+json" strategy="afterInteractive">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CreativeWork",
            name: SITE.name,
            url: SITE.url,
            image: SITE.ogImage,
            author: { "@type": "Person", name: SITE.author },
            license:
              "https://github.com/ssnfts24/scroll-of-fire/blob/main/LICENSE.md",
            keywords: SITE.keywords.join(", "),
            description:
              "Field notes and releases from the Scroll of Fire — Codex of Reality.",
          })}
        </Script>
      </head>

      <body className="bg-gradient-to-r from-neutral-950 via-black to-neutral-950 text-zinc-100 antialiased selection:bg-amber-400/30 selection:text-amber-100 relative">
        {/* Skip link */}
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[1002] focus:bg-amber-500 focus:text-black focus:px-3 focus:py-2 focus:rounded-lg"
        >
          Skip to content
        </a>

        {/* Navbar */}
        <Navbar />

        {/* Main */}
        <motion.main
          id="content"
          className="container mx-auto px-4 min-h-screen pt-20 relative z-10"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          {children}
        </motion.main>

        {/* Footer */}
        <Footer />

        {/* Back to Top */}
        {showTopButton && (
          <motion.button
            onClick={scrollToTop}
            className="fixed bottom-6 right-6 px-4 py-3 bg-gradient-to-r from-amber-500 to-rose-500 text-black font-semibold rounded-full shadow-lg hover:shadow-amber-500/30 transition-transform duration-300 z-[1001]"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.06 }}
            aria-label="Back to top"
          >
            ⬆ Back to Top
          </motion.button>
        )}

        {/* Respect reduced-motion users */}
        <style jsx global>{`
          @media (prefers-reduced-motion: reduce) {
            * {
              animation-duration: 0.001ms !important;
              animation-iteration-count: 1 !important;
              transition-duration: 0.001ms !important;
              scroll-behavior: auto !important;
            }
          }
        `}</style>
      </body>
    </html>
  );
}