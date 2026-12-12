"use client";

import {
  AnimatePresence,
  MotionConfig,
  motion,
  useInView,
  useReducedMotion,
} from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const EASE_CORPORATE = [0.22, 1, 0.36, 1] as const;

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/**
 * Lightweight route-change entrance & scroll restoration
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const shouldReduce = useReducedMotion();

  useEffect(() => {
    if (typeof window !== "undefined" && !window.location.hash) {
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    }
  }, [pathname]);

  if (shouldReduce) {
    return <>{children}</>;
  }

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={pathname}
        initial={{ opacity: 0.9, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, ease: EASE_CORPORATE }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

/**
 * Refined scroll-triggered entrance
 */
export function Reveal({
  children,
  className = "",
  delay = 0,
  y = 14,
  x = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  x?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.5, delay, ease: EASE_CORPORATE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Subtle image curtain reveal (never distorts photographs)
 */
export function ClipReveal({
  children,
  className = "",
  direction = "up",
  delay = 0,
  eager = false,
}: {
  children: React.ReactNode;
  className?: string;
  direction?: "up" | "left" | "right";
  delay?: number;
  eager?: boolean;
}) {
  const shouldReduce = useReducedMotion();
  const initialClip =
    direction === "left"
      ? "inset(0 12% 0 0)"
      : direction === "right"
      ? "inset(0 0 0 12%)"
      : "inset(6% 0 0 0)";

  if (shouldReduce) {
    return <div className={className}>{children}</div>;
  }

  if (eager) {
    return (
      <motion.div
        initial={{ clipPath: initialClip, opacity: 0.85 }}
        animate={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
        transition={{ duration: 0.65, delay, ease: EASE_CORPORATE }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ clipPath: initialClip, opacity: 0.85 }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, delay, ease: EASE_CORPORATE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Smooth headline reveal (respects reduced motion)
 */
export function TextReveal({
  children,
  className = "",
  delay = 0,
  eager = false,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  eager?: boolean;
}) {
  const shouldReduce = useReducedMotion();

  if (shouldReduce) {
    return <div className={className}>{children}</div>;
  }

  if (eager) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay, ease: EASE_CORPORATE }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay, ease: EASE_CORPORATE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Animated number counter (triggers once when entering viewport)
 */
export function AnimatedCounter({
  value,
  suffix = "",
  displayText,
}: {
  value: number | null;
  suffix?: string;
  displayText?: string;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.15 });
  const shouldReduce = useReducedMotion();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!inView || value === null || shouldReduce) return;
    let rafId = 0;
    const duration = 650;
    const start = performance.now();

    const step = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCurrent(Math.round(eased * value));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [inView, value, shouldReduce]);

  if (value === null && displayText) {
    return <span ref={ref}>{displayText}</span>;
  }

  if (shouldReduce) {
    return (
      <span ref={ref}>
        {value}
        {suffix}
      </span>
    );
  }

  return (
    <span ref={ref}>
      {inView ? current : 0}
      {suffix}
    </span>
  );
}
