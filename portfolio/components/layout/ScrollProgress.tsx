"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/**
 * A thin gradient progress bar fixed to the top of the viewport,
 * reflecting how far the user has scrolled through the page.
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="fixed left-0 top-0 z-[90] h-[3px] w-full origin-left bg-gradient-to-r from-primary via-secondary to-accent"
      style={{ scaleX }}
      aria-hidden="true"
    />
  );
}
