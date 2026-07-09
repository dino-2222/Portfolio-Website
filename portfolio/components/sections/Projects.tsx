"use client";

import { useMemo, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { projects } from "@/lib/data/projects";
import { cn } from "@/lib/utils";

const filters = [
  { label: "All", value: "all" },
  { label: "Shipped", value: "shipped" },
  { label: "In Development", value: "in-development" },
] as const;

export function Projects() {
  const [activeFilter, setActiveFilter] =
    useState<(typeof filters)[number]["value"]>("all");

  const filteredProjects = useMemo(() => {
    if (activeFilter === "all") return projects;
    return projects.filter((project) => project.status === activeFilter);
  }, [activeFilter]);

  return (
    <section id="projects" className="relative px-4 py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <span className="section-eyebrow">Featured Projects</span>
          <h2 className="section-heading mb-4 max-w-2xl">
            Games I&apos;ve built end to end.
          </h2>
          <p className="mb-10 max-w-xl text-muted">
            Each project below covers full ownership — from systems design to
            implementation and polish.
          </p>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="mb-12 flex flex-wrap gap-3">
            {filters.map((filter) => (
              <button
                key={filter.value}
                onClick={() => setActiveFilter(filter.value)}
                data-cursor-pointer
                className={cn(
                  "rounded-xl border px-4 py-2 text-sm font-medium transition-colors",
                  activeFilter === filter.value
                    ? "border-primary/50 bg-primary/15 text-white"
                    : "border-border bg-white/[0.03] text-muted hover:text-white"
                )}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="flex flex-col gap-8">
          {filteredProjects.map((project, index) => (
            <Reveal key={project.id} direction="up" delay={index * 0.08}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
