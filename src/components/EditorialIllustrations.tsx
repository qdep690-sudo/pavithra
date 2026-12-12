"use client";

import { motion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Simplified Practice Emblem for POSH & Workplace Dignity:
 * Combines a protective shield, warm gold inner hairline,
 * minimal leadership silhouette, and equality lines on a dark obsidian medallion.
 * Presented strictly as an illustrative practice mark (not an official seal).
 */
export function PoshAwarenessEmblem({ className = "h-20 w-20" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Illustrative workplace safety emblem combining a protective shield, leadership silhouette, and equality lines"
      className={className}
    >
      <circle cx="60" cy="60" r="54" fill="#1F1F1F" stroke="#6B5512" strokeWidth="1" />

      {/* Outer protective shield */}
      <motion.path
        d="M60 14L24 29V58C24 82 39.6 100 60 107.5C80.4 100 96 82 96 58V29L60 14Z"
        stroke="#F2C149"
        strokeWidth="2"
        fill="#141414"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: EASE }}
      />

      {/* Inner gold hairline */}
      <path
        d="M60 20.5L30.5 33V57.5C30.5 78 43.2 93.5 60 100C76.8 93.5 89.5 78 89.5 57.5V33L60 20.5Z"
        stroke="#6B5512"
        strokeWidth="1.2"
      />

      {/* Minimal leadership silhouette */}
      <circle cx="60" cy="42" r="7.5" stroke="#FFCF00" strokeWidth="1.9" fill="#1F1F1F" />
      <path
        d="M44 73C45.5 60.5 51.5 54.5 60 54.5C68.5 54.5 74.5 60.5 76 73"
        stroke="#FFFFFF"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Equality bars */}
      <line
        x1="46"
        y1="81"
        x2="74"
        y2="81"
        stroke="#F2C149"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <line
        x1="50"
        y1="87.5"
        x2="70"
        y2="87.5"
        stroke="#FFCF00"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Consistent thin-line editorial icon set
 */
export function LineIconShield({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.6" className={className}>
      <path d="M16 3L5 7.5V15.5C5 22.8 9.8 27.6 16 29.5C22.2 27.6 27 22.8 27 15.5V7.5L16 3Z" />
      <path d="M11.5 16L14.5 19L21 12.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function LineIconScales({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.6" className={className}>
      <path d="M16 4V27M10 27H22M6 9H26" strokeLinecap="round" />
      <path d="M6 9L3 17H9L6 9ZM26 9L23 17H29L26 9Z" strokeLinejoin="round" />
      <path d="M3 17C3 18.8 4.3 20 6 20C7.7 20 9 18.8 9 17M23 17C23 18.8 24.3 20 26 20C27.7 20 29 18.8 29 17" />
    </svg>
  );
}

export function LineIconVoice({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.6" className={className}>
      <circle cx="13" cy="11" r="4.5" />
      <path d="M5.5 26C6.5 21 9.5 18.5 13 18.5C16.5 18.5 19.5 21 20.5 26" strokeLinecap="round" />
      <path d="M22 9.5C24.2 11.2 24.2 14.8 22 16.5" strokeLinecap="round" />
      <path d="M25.5 7C29 10.2 29 15.8 25.5 19" strokeLinecap="round" />
    </svg>
  );
}

export function LineIconDignity({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.6" className={className}>
      <path
        d="M16 4L18.8 10.2L25.5 11L20.5 15.6L21.8 22.3L16 19L10.2 22.3L11.5 15.6L6.5 11L13.2 10.2L16 4Z"
        strokeLinejoin="round"
      />
      <path d="M7 27H25" strokeLinecap="round" />
    </svg>
  );
}

export function LineIconMind({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.6" className={className}>
      <path
        d="M10 26V22C7 20.2 5.5 17.2 5.5 13.8C5.5 8.4 10 4.5 15.5 4.5C20.5 4.5 24.5 8 25 13L27.5 17.5L24.5 19V22.5C24.5 24.2 23.2 25.5 21.5 25.5H17.5V28"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="15" cy="13" r="2.2" />
      <path d="M15 8V10.5M15 15.5V18M10.5 13H12.8M17.2 13H19.5" strokeLinecap="round" />
    </svg>
  );
}
