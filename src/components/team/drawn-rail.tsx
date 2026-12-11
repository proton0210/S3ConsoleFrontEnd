"use client";

import { motion } from "framer-motion";

import { EASE_OUT } from "@/lib/motion";

/**
 * The vertical line behind the week-by-week list. It draws itself once when
 * the list scrolls into view; with reduced motion it is simply there
 * (MotionProvider skips transform animations).
 */
export function DrawnRail({ className }: { className?: string }) {
  return (
    <motion.span
      aria-hidden
      className={className}
      initial={{ scaleY: 0 }}
      whileInView={{ scaleY: 1 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 1.4, ease: EASE_OUT }}
    />
  );
}
