"use client";

import { GraduationCap, Code2, Briefcase, Trophy } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import type { TimelineEntry } from "@/lib/data/experience";
import { cn } from "@/lib/utils";

const iconByType: Record<TimelineEntry["type"], typeof GraduationCap> = {
  education: GraduationCap,
  project: Code2,
  internship: Briefcase,
  achievement: Trophy,
};

const colorByType: Record<TimelineEntry["type"], string> = {
  education: "bg-primary/15 text-primary",
  project: "bg-accent/15 text-accent",
  internship: "bg-secondary/15 text-secondary",
  achievement: "bg-primary/15 text-primary",
};

export function TimelineItem({
  entry,
  index,
}: {
  entry: TimelineEntry;
  index: number;
}) {
  const Icon = iconByType[entry.type];
  const isEven = index % 2 === 0;

  return (
    <div
      className={cn(
        "relative flex items-start gap-6 md:gap-10",
        "md:flex-row",
        !isEven && "md:flex-row-reverse"
      )}
    >
      {/* Icon marker, sits on the vertical line */}
      <div
        className={cn(
          "relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full ring-4 ring-background",
          colorByType[entry.type]
        )}
      >
        <Icon className="h-4 w-4" />
      </div>

      {/* Card */}
      <Reveal
        direction={isEven ? "right" : "left"}
        className="flex-1 pb-2 md:max-w-[calc(50%-2.5rem)]"
      >
        <div className="glass-card p-6 shadow-card">
          <span className="font-mono text-xs uppercase tracking-wide text-accent">
            {entry.date}
          </span>
          <h3 className="mt-2 font-heading text-lg font-semibold text-white">
            {entry.title}
          </h3>
          <p className="mt-1 text-sm text-secondary">{entry.subtitle}</p>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            {entry.description}
          </p>
        </div>
      </Reveal>

      {/* Spacer to balance the opposite side on desktop */}
      <div className="hidden flex-1 md:block" />
    </div>
  );
}
