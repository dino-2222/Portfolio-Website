"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/**
 * A subtle glowing custom cursor with a magnetic follower ring.
 * Automatically disabled on touch devices.
 */
export function CustomCursor() {
  const [isEnabled, setIsEnabled] = useState(false);
  const [isPointer, setIsPointer] = useState(false);
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const springConfig = { damping: 28, stiffness: 320, mass: 0.4 };
  const ringX = useSpring(cursorX, springConfig);
  const ringY = useSpring(cursorY, springConfig);

  useEffect(() => {
    const hasFinePointer = window.matchMedia("(pointer: fine)").matches;
    setIsEnabled(hasFinePointer);
    if (!hasFinePointer) return;

    function handleMove(event: MouseEvent) {
      cursorX.set(event.clientX - 16);
      cursorY.set(event.clientY - 16);

      const target = event.target as HTMLElement;
      setIsPointer(Boolean(target.closest("a, button, [data-cursor-pointer]")));
    }

    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, [cursorX, cursorY]);

  if (!isEnabled) return null;

  return (
    <motion.div
      className="pointer-events-none fixed left-0 top-0 z-[100] h-8 w-8 rounded-full border border-primary/60 mix-blend-difference"
      style={{
        x: ringX,
        y: ringY,
        scale: isPointer ? 1.6 : 1,
        backgroundColor: isPointer ? "rgba(79,157,255,0.15)" : "transparent",
      }}
      transition={{ scale: { duration: 0.2 } }}
    />
  );
}
