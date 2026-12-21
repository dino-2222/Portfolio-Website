"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Download, Github, Linkedin } from "lucide-react";
import { useMousePosition } from "@/hooks/useMousePosition";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { TypingText } from "@/components/ui/TypingText";
import type { SiteConfig } from "@/lib/types";

type Particle = {
  id: number;
  size: number;
  left: string;
  top: string;
  duration: number;
  delay: number;
};

function seededValue(seed: number) {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}

function generateParticles(count: number): Particle[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    size: seededValue(i + 1) * 3 + 1,
    left: `${(seededValue(i + 101) * 100).toFixed(2)}%`,
    top: `${(seededValue(i + 201) * 100).toFixed(2)}%`,
    duration: seededValue(i + 301) * 8 + 6,
    delay: seededValue(i + 401) * 6,
  }));
}

export function Hero({ site }: { site: SiteConfig }) {
  const particles = useMemo(() => generateParticles(40), []);
  const mouse = useMousePosition();

  function scrollToProjects() {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-4 pt-24"
    >
      <div className="grid-bg animate-grid-pan absolute inset-0" aria-hidden="true" />
      <div className="absolute inset-0 bg-radial-glow" aria-hidden="true" />

      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {particles.map((particle) => (
          <motion.span
            key={particle.id}
            className="absolute rounded-full bg-accent/60"
            style={{
              width: particle.size,
              height: particle.size,
              left: particle.left,
              top: particle.top,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.8, 0.2],
            }}
            transition={{
              duration: particle.duration,
              delay: particle.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <motion.div
        className="relative z-10 flex max-w-4xl flex-col items-center text-center"
        animate={{ x: mouse.x * 8, y: mouse.y * 8 }}
        transition={{ type: "spring", stiffness: 60, damping: 20 }}
      >
        {site.availabilityBadge && (
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="section-eyebrow"
          >
            {site.availabilityBadge}
          </motion.span>
        )}

        <motion.h1
          initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-heading text-5xl font-bold leading-tight tracking-tight text-white sm:text-6xl md:text-7xl"
        >
          {site.name}
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-4 font-mono text-lg text-secondary sm:text-xl"
        >
          <TypingText words={site.roles} />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="mt-6 max-w-xl text-balance text-base text-muted sm:text-lg"
        >
          {site.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <MagneticButton onClick={scrollToProjects} className="btn-primary">
            View Projects
          </MagneticButton>
          {site.resumeUrl && (
            <MagneticButton href={site.resumeUrl} className="btn-outline">
              <Download className="h-4 w-4" />
              Download Resume
            </MagneticButton>
          )}
          {site.social.github && site.social.github !== "#" && (
            <MagneticButton
              href={site.social.github}
              target="_blank"
              rel="noreferrer"
              className="btn-outline"
            >
              <Github className="h-4 w-4" />
              GitHub
            </MagneticButton>
          )}
          {site.social.linkedin && site.social.linkedin !== "#" && (
            <MagneticButton
              href={site.social.linkedin}
              target="_blank"
              rel="noreferrer"
              className="btn-outline"
            >
              <Linkedin className="h-4 w-4" />
              LinkedIn
            </MagneticButton>
          )}
        </motion.div>
      </motion.div>

      <motion.button
        onClick={scrollToProjects}
        aria-label="Scroll to projects"
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-muted"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <ArrowDown className="h-6 w-6" />
      </motion.button>
    </section>
  );
}
