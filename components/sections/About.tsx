"use client";

import Image from "next/image";
import { GraduationCap, Target, Sparkles } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import type { AboutConfig } from "@/lib/types";

export function About({
  about,
  siteName,
}: {
  about: AboutConfig;
  siteName: string;
}) {
  return (
    <section id="about" className="relative px-4 py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <span className="section-eyebrow">About</span>
          <h2 className="section-heading mb-14 max-w-2xl">
            The developer behind the code.
          </h2>
        </Reveal>

        <div className="grid gap-12 lg:grid-cols-[320px_1fr]">
          <Reveal direction="left" className="mx-auto lg:mx-0">
            <div className="glass-card group relative aspect-square w-full max-w-xs overflow-hidden p-2 shadow-card">
              <div className="relative h-full w-full overflow-hidden rounded-xl bg-gradient-to-br from-primary/20 to-accent/10">
                <Image
                  src={about.profileImage || "/images/placeholder-profile.svg"}
                  alt={siteName}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="320px"
                />
              </div>
            </div>
          </Reveal>

          <div className="flex flex-col gap-10">
            <Reveal direction="up" delay={0.05}>
              <p className="max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
                {about.bio}
              </p>
            </Reveal>

            <Reveal direction="up" delay={0.1}>
              <div className="glass-card flex flex-col gap-4 p-6 shadow-card sm:flex-row sm:items-start sm:gap-6">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
                  <GraduationCap className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-heading text-lg font-semibold text-white">
                    {about.educationTitle}
                  </h3>
                  <p className="mt-1 text-sm text-secondary">
                    {about.educationSubtitle}
                  </p>
                  <p className="mt-2 text-sm text-muted">
                    {about.educationDescription}
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal direction="up" delay={0.15}>
              <div className="glass-card flex flex-col gap-4 p-6 shadow-card sm:flex-row sm:items-start sm:gap-6">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent">
                  <Target className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-heading text-lg font-semibold text-white">
                    {about.careerTitle}
                  </h3>
                  <p className="mt-2 text-sm text-muted">
                    {about.careerDescription}
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal direction="up" delay={0.2}>
              <div>
                <div className="mb-4 flex items-center gap-2 text-sm font-medium text-white">
                  <Sparkles className="h-4 w-4 text-primary" />
                  Current focus
                </div>
                <div className="flex flex-wrap gap-2">
                  {about.focusAreas.map((area) => (
                    <span
                      key={area}
                      className="rounded-full border border-border bg-white/[0.03] px-4 py-1.5 text-sm text-secondary transition-colors hover:border-primary/50 hover:text-white"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
