"use client";

import { useMemo } from "react";
import { Star, GitFork, Github } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { siteConfig } from "@/lib/data/site";

// Placeholder repository data — replace with real repos or a live GitHub API call.
const repos = [
  {
    name: "endless-cube-runner",
    description: "Procedural endless runner built in Unity with object pooling.",
    stars: 12,
    forks: 3,
    language: "C#",
  },
  {
    name: "ai-enemy-system",
    description: "Reusable behavior-tree + utility AI framework for Unity.",
    stars: 24,
    forks: 6,
    language: "C#",
  },
  {
    name: "shadow-prince",
    description: "2.5D action-adventure prototype — in active development.",
    stars: 8,
    forks: 1,
    language: "C#",
  },
];

const languages = [
  { name: "C#", percentage: 68, color: "#4F9DFF" },
  { name: "C++", percentage: 20, color: "#38BDF8" },
  { name: "ShaderLab", percentage: 7, color: "#70B8FF" },
  { name: "Other", percentage: 5, color: "#94A3B8" },
];

const stats = [
  { label: "Public Repositories", value: 18 },
  { label: "Total Commits", value: 640 },
  { label: "Contributions This Year", value: 412 },
];

/**
 * Deterministic pseudo-random generator so the placeholder contribution
 * graph looks consistent across renders (avoids hydration mismatch).
 */
function seededRandom(seed: number) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

export function GithubSection() {
  const weeks = 52;
  const days = 7;

  const contributionGrid = useMemo(() => {
    return Array.from({ length: weeks }, (_, weekIndex) =>
      Array.from({ length: days }, (_, dayIndex) => {
        const intensity = seededRandom(weekIndex * 7 + dayIndex + 1);
        return intensity;
      })
    );
  }, []);

  function intensityToClass(intensity: number) {
    if (intensity > 0.85) return "bg-primary";
    if (intensity > 0.65) return "bg-primary/70";
    if (intensity > 0.45) return "bg-primary/40";
    if (intensity > 0.25) return "bg-primary/20";
    return "bg-white/5";
  }

  return (
    <section id="github" className="relative px-4 py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <span className="section-eyebrow">GitHub</span>
          <h2 className="section-heading mb-4 max-w-2xl">
            Code I ship, in public.
          </h2>
          <p className="mb-14 max-w-xl text-muted">
            Placeholder stats below — connect a live GitHub API call to
            populate this section with real contribution data.
          </p>
        </Reveal>

        <Reveal direction="up">
          <div className="glass-card overflow-x-auto p-6 shadow-card sm:p-8">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-heading text-lg font-semibold text-white">
                Contribution Activity
              </h3>
              <a
                href={siteConfig.social.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-sm text-primary hover:underline"
              >
                <Github className="h-4 w-4" />
                View profile
              </a>
            </div>
            <div className="flex gap-1">
              {contributionGrid.map((week, weekIndex) => (
                <div key={weekIndex} className="flex flex-col gap-1">
                  {week.map((intensity, dayIndex) => (
                    <div
                      key={dayIndex}
                      className={`h-2.5 w-2.5 rounded-sm ${intensityToClass(intensity)}`}
                      title="Placeholder contribution data"
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_320px]">
          <div className="grid gap-5 sm:grid-cols-2">
            {repos.map((repo, index) => (
              <Reveal key={repo.name} direction="up" delay={index * 0.08}>
                <div className="glass-card flex h-full flex-col justify-between p-6 shadow-card">
                  <div>
                    <div className="flex items-center gap-2 font-mono text-sm text-white">
                      <Github className="h-4 w-4 text-primary" />
                      {repo.name}
                    </div>
                    <p className="mt-3 text-sm text-muted">{repo.description}</p>
                  </div>
                  <div className="mt-5 flex items-center gap-4 text-xs text-muted">
                    <span className="flex items-center gap-1">
                      <Star className="h-3.5 w-3.5" /> {repo.stars}
                    </span>
                    <span className="flex items-center gap-1">
                      <GitFork className="h-3.5 w-3.5" /> {repo.forks}
                    </span>
                    <span className="ml-auto rounded-full border border-border px-2 py-0.5">
                      {repo.language}
                    </span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="flex flex-col gap-5">
            <Reveal direction="left">
              <div className="glass-card p-6 shadow-card">
                <h3 className="mb-4 font-heading text-lg font-semibold text-white">
                  Languages
                </h3>
                <div className="flex flex-col gap-3">
                  {languages.map((lang) => (
                    <div key={lang.name}>
                      <div className="mb-1 flex justify-between text-xs text-muted">
                        <span>{lang.name}</span>
                        <span>{lang.percentage}%</span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/5">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${lang.percentage}%`,
                            backgroundColor: lang.color,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal direction="left" delay={0.1}>
              <div className="glass-card grid grid-cols-1 gap-4 p-6 shadow-card">
                {stats.map((stat) => (
                  <div key={stat.label}>
                    <AnimatedCounter
                      value={stat.value}
                      className="font-heading text-2xl font-semibold text-white"
                    />
                    <p className="text-xs text-muted">{stat.label}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
