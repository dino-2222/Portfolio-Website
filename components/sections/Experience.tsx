"use client";

import { Reveal } from "@/components/ui/Reveal";
import { TimelineItem } from "@/components/ui/TimelineItem";
import type { TimelineEntry } from "@/lib/types";

export function Experience({ experience }: { experience: TimelineEntry[] }) {
  return (
    <section id="experience" className="relative px-4 py-28">
      <div className="mx-auto max-w-4xl">
        <Reveal>
          <span className="section-eyebrow">Experience</span>
          <h2 className="section-heading mb-14 max-w-2xl">
            Education, projects &amp; milestones.
          </h2>
        </Reveal>

        <div className="relative flex flex-col gap-10">
          <div className="absolute left-5 top-2 h-full w-px bg-border md:left-1/2 md:-translate-x-1/2" />
          {experience.map((entry, index) => (
            <TimelineItem key={entry.id} entry={entry} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
