"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Github, PlayCircle, ExternalLink, ChevronDown } from "lucide-react";
import type { Project } from "@/lib/data/projects";
import { cn } from "@/lib/utils";

export function ProjectCard({ project }: { project: Project }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.article
      layout
      className="glass-card overflow-hidden shadow-card"
      transition={{ layout: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } }}
    >
      <div className="grid gap-0 md:grid-cols-2">
        <div className="relative aspect-video overflow-hidden md:aspect-auto">
          {/* Placeholder image — replace with real project screenshot */}
          <Image
            src={project.image}
            alt={`${project.title} — screenshot placeholder`}
            fill
            className="object-cover transition-transform duration-500 hover:scale-105"
            sizes="(min-width: 768px) 50vw, 100vw"
          />
          <span
            className={cn(
              "absolute left-4 top-4 rounded-full border px-3 py-1 text-xs font-medium backdrop-blur-md",
              project.status === "shipped"
                ? "border-accent/40 bg-accent/10 text-accent"
                : "border-secondary/40 bg-secondary/10 text-secondary"
            )}
          >
            {project.status === "shipped" ? "Shipped" : "In Development"}
          </span>
        </div>

        <div className="flex flex-col justify-between p-6 sm:p-8">
          <div>
            <h3 className="font-heading text-2xl font-semibold text-white">
              {project.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {project.summary}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {project.tech.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-border bg-white/[0.03] px-3 py-1 font-mono text-xs text-secondary"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              onClick={() => setExpanded((prev) => !prev)}
              data-cursor-pointer
              className="btn-outline text-sm"
            >
              {expanded ? "Show Less" : "Read More"}
              <ChevronDown
                className={cn(
                  "h-4 w-4 transition-transform",
                  expanded && "rotate-180"
                )}
              />
            </button>
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                data-cursor-pointer
                aria-label={`${project.title} GitHub repository`}
                className="rounded-lg border border-border p-2.5 text-muted transition-colors hover:border-primary/50 hover:text-primary"
              >
                <Github className="h-4 w-4" />
              </a>
            )}
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noreferrer"
                data-cursor-pointer
                aria-label={`${project.title} live demo`}
                className="rounded-lg border border-border p-2.5 text-muted transition-colors hover:border-primary/50 hover:text-primary"
              >
                <ExternalLink className="h-4 w-4" />
              </a>
            )}
            {project.video && (
              <a
                href={project.video}
                target="_blank"
                rel="noreferrer"
                data-cursor-pointer
                aria-label={`${project.title} video walkthrough`}
                className="rounded-lg border border-border p-2.5 text-muted transition-colors hover:border-primary/50 hover:text-primary"
              >
                <PlayCircle className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-border"
          >
            <div className="grid gap-8 p-6 sm:p-8 md:grid-cols-2">
              <div>
                <h4 className="mb-2 font-heading text-sm font-semibold uppercase tracking-wide text-white">
                  Description
                </h4>
                <p className="text-sm leading-relaxed text-muted">
                  {project.description}
                </p>

                <h4 className="mb-2 mt-6 font-heading text-sm font-semibold uppercase tracking-wide text-white">
                  Key Features
                </h4>
                <ul className="flex flex-col gap-2">
                  {project.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-sm text-muted"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="mb-2 font-heading text-sm font-semibold uppercase tracking-wide text-white">
                  Gallery
                </h4>
                <div className="grid grid-cols-2 gap-3">
                  {project.gallery.map((image, index) => (
                    <div
                      key={image + index}
                      className="relative aspect-video overflow-hidden rounded-lg border border-border"
                    >
                      <Image
                        src={image}
                        alt={`${project.title} gallery image ${index + 1}`}
                        fill
                        className="object-cover"
                        sizes="200px"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  );
}
