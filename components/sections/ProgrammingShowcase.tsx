"use client";

import { Reveal } from "@/components/ui/Reveal";
import { SystemCard } from "@/components/ui/SystemCard";
import type { SystemEntry } from "@/lib/types";

export function ProgrammingShowcase({ systems }: { systems: SystemEntry[] }) {
  return (
    <section id="systems" className="relative px-4 py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <span className="section-eyebrow">Programming Showcase</span>
          <h2 className="section-heading mb-4 max-w-2xl">
            Reusable gameplay systems, not just games.
          </h2>
          <p className="mb-14 max-w-xl text-muted">
            Beyond finished games, here are the core gameplay systems I&apos;ve
            engineered — click any card for implementation details.
          </p>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {systems.map((system, index) => (
            <Reveal key={system.id} direction="up" delay={index * 0.05}>
              <SystemCard system={system} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
