"use client";

import { Reveal } from "@/components/ui/Reveal";
import type { TimelineEntry } from "@/lib/types";
import { cn } from "@/lib/utils";

const badgeStyles: Record<TimelineEntry["type"], string> = {
  education: "border-primary/40 bg-primary/10 text-primary",
  project: "border-accent/40 bg-accent/10 text-accent",
  internship: "border-secondary/40 bg-secondary/10 text-secondary",
  achievement: "border-emerald-400/40 bg-emerald-400/10 text-emerald-300",
};

export function TimelineItem({
  entry,
  index,
}: {
  entry: TimelineEntry;
  index: number;
}) {
  const isEven = index % 2 === 0;

  return (
    <Reveal direction={isEven ? "left" : "right"} delay={index * 0.05}>
      <div className="relative pl-12 md:grid md:grid-cols-2 md:gap-10 md:pl-0">
        <span className="absolute left-3.5 top-6 h-3 w-3 rounded-full border-2 border-primary bg-background md:left-1/2 md:-translate-x-1/2" />

        <div
          className={cn(
            "glass-card p-6 shadow-card",
            isEven ? "md:col-start-1" : "md:col-start-2"
          )}
        >
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs text-primary">{entry.date}</span>
            <span
              className={cn(
                "rounded-full border px-2.5 py-0.5 text-[11px] font-medium capitalize",
                badgeStyles[entry.type]
              )}
            >
              {entry.type}
            </span>
          </div>
          <h3 className="font-heading text-lg font-semibold text-white">
            {entry.title}
          </h3>
          <p className="mt-1 text-xs font-medium text-secondary">
            {entry.subtitle}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            {entry.description}
          </p>
        </div>
      </div>
    </Reveal>
  );
}
