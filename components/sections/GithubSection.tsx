"use client";

import { useEffect, useMemo, useState } from "react";
import { Star, GitFork, Github } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import type { SiteConfig } from "@/lib/types";

type ContributionDay = {
  date: string;
  count: number;
  level: number;
};

type GithubData = {
  live: boolean;
  username: string;
  contributions?: ContributionDay[];
  totalContributions?: number;
  repos: {
    name: string;
    description: string;
    stars: number;
    forks: number;
    language: string;
    url: string;
  }[];
  languages: { name: string; percentage: number; color: string }[];
  stats: { label: string; value: number }[];
};

export function GithubSection({ site }: { site: SiteConfig }) {
  const [gh, setGh] = useState<GithubData | null>(null);

  useEffect(() => {
    fetch("/api/github")
      .then((res) => res.json())
      .then((data: GithubData) => setGh(data))
      .catch(() => {});
  }, []);

  const weeks = 52;
  const days = 7;

  const contributionGrid = useMemo(() => {
    const items = gh?.contributions ?? [];
    if (items.length === 0) {
      return Array.from({ length: weeks }, () =>
        Array.from({ length: days }, () => ({
          date: "",
          count: 0,
          level: 0,
        }))
      );
    }

    const recent = items.slice(-(weeks * days));
    const grid: ContributionDay[][] = [];
    for (let i = 0; i < recent.length; i += days) {
      grid.push(recent.slice(i, i + days));
    }
    return grid;
  }, [gh?.contributions]);

  function levelToClass(level: number) {
    if (level >= 4) return "bg-primary";
    if (level === 3) return "bg-primary/70";
    if (level === 2) return "bg-primary/40";
    if (level === 1) return "bg-primary/20";
    return "bg-white/5";
  }

  const repos = gh?.repos ?? [];
  const languages = gh?.languages ?? [];
  const stats = gh?.stats ?? [];

  return (
    <section id="github" className="relative px-4 py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <span className="section-eyebrow">GitHub</span>
          <h2 className="section-heading mb-4 max-w-2xl">
            Code I ship, in public.
          </h2>
          <p className="mb-14 max-w-xl text-muted">
            {gh?.live
              ? `Live repository and language stats synced from @${gh.username}.`
              : "Recent repositories and language breakdown."}
          </p>
        </Reveal>

        <Reveal direction="up">
          <div className="glass-card overflow-x-auto p-6 shadow-card sm:p-8">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h3 className="font-heading text-lg font-semibold text-white">
                  Contribution Activity
                </h3>
                {typeof gh?.totalContributions === "number" && (
                  <p className="text-xs text-muted">
                    {gh.totalContributions} contributions in the last year
                  </p>
                )}
              </div>
              <a
                href={site.social.github || "https://github.com"}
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
                  {week.map((day, dayIndex) => (
                    <div
                      key={day.date || dayIndex}
                      title={
                        day.date
                          ? `${day.count} contribution${day.count === 1 ? "" : "s"} on ${day.date}`
                          : undefined
                      }
                      className={`h-2.5 w-2.5 rounded-sm ${levelToClass(day.level)}`}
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
                <a
                  href={repo.url}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor-pointer
                  className="glass-card flex h-full flex-col justify-between p-6 shadow-card transition-colors hover:border-primary/40"
                >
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
                </a>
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
