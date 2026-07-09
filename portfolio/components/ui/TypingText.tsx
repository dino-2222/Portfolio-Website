"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

type TypingTextProps = {
  words: string[];
  className?: string;
  typingSpeedMs?: number;
  pauseMs?: number;
};

/**
 * Cycles through a list of words with a typewriter effect:
 * types out a word, pauses, deletes it, then moves to the next.
 */
export function TypingText({
  words,
  className,
  typingSpeedMs = 55,
  pauseMs = 1600,
}: TypingTextProps) {
  const [wordIndex, setWordIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [phase, setPhase] = useState<"typing" | "pausing" | "deleting">(
    "typing"
  );

  useEffect(() => {
    const currentWord = words[wordIndex % words.length];
    let timeout: ReturnType<typeof setTimeout>;

    if (phase === "typing") {
      if (displayed.length < currentWord.length) {
        timeout = setTimeout(() => {
          setDisplayed(currentWord.slice(0, displayed.length + 1));
        }, typingSpeedMs);
      } else {
        timeout = setTimeout(() => setPhase("pausing"), pauseMs);
      }
    } else if (phase === "pausing") {
      timeout = setTimeout(() => setPhase("deleting"), pauseMs / 3);
    } else {
      if (displayed.length > 0) {
        timeout = setTimeout(() => {
          setDisplayed(currentWord.slice(0, displayed.length - 1));
        }, typingSpeedMs / 2);
      } else {
        setPhase("typing");
        setWordIndex((prev) => (prev + 1) % words.length);
      }
    }

    return () => clearTimeout(timeout);
  }, [displayed, phase, wordIndex, words, typingSpeedMs, pauseMs]);

  return (
    <span className={className}>
      <AnimatePresence mode="wait">
        <motion.span key={displayed}>{displayed}</motion.span>
      </AnimatePresence>
      <motion.span
        animate={{ opacity: [1, 0] }}
        transition={{ duration: 0.8, repeat: Infinity, repeatType: "reverse" }}
        className="ml-0.5 inline-block w-[2px] bg-accent"
        style={{ height: "1em", verticalAlign: "-0.15em" }}
        aria-hidden="true"
      />
    </span>
  );
}
