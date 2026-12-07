"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { animate, motion, MotionConfig, useReducedMotion, type Variants } from "motion/react";

export const SILK_EASE = [0.22, 1, 0.36, 1] as const;
export const SPRING = { type: "spring", stiffness: 320, damping: 32, mass: 0.9 } as const;

export function MotionRoot({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user" transition={{ duration: 0.6, ease: SILK_EASE }}>{children}</MotionConfig>;
}

/** Fades up once when scrolled into view. */
export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEW}
      transition={{ duration: 0.6, ease: SILK_EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

/** Fades up on mount (hero entrance). */
export function Enter({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: SILK_EASE, delay }}>
      {children}
    </motion.div>
  );
}

const VIEW = { once: true, amount: 0.04, margin: "0px 0px -24px 0px" } as const;
const grid: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.05 } } };
const item: Variants = { hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: SILK_EASE } } };

export function StaggerGrid({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div className={className} variants={grid} initial="hidden" whileInView="show" viewport={VIEW}>
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className }: { children: ReactNode; className?: string }) {
  return <motion.div className={className} variants={item}>{children}</motion.div>;
}

/** Slow settle from 1.05 to 1 on mount (hero photo). Reduced motion skips it via MotionConfig. */
export function Settle({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div className={className} initial={{ scale: 1.05 }} animate={{ scale: 1 }} transition={{ duration: 1.4, ease: SILK_EASE }}>
      {children}
    </motion.div>
  );
}

/** Tweens between values; writes to the DOM directly so it never re-renders per frame. */
export function AnimatedNumber({ value, format, className }: { value: number; format: (n: number) => string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const shown = useRef(value);
  const fmt = useRef(format);
  const reduce = useReducedMotion();
  useEffect(() => {
    fmt.current = format;
  });
  useEffect(() => {
    const c = animate(shown.current, value, {
      duration: reduce ? 0 : 0.5,
      ease: SILK_EASE,
      onUpdate: (v) => {
        shown.current = v;
        if (ref.current) ref.current.textContent = fmt.current(v);
      },
    });
    return () => c.stop();
  }, [value, reduce]);
  return <span ref={ref} className={className}>{format(value)}</span>;
}
