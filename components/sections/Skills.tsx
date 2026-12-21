"use client";

import { motion } from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";
import type { SkillCategory } from "@/lib/types";

export function Skills({ skills }: { skills: SkillCategory[] }) {
  return (
    <section id="skills" className="relative px-4 py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <span className="section-eyebrow">Skills</span>
          <h2 className="section-heading mb-4 max-w-2xl">
            Tools I use to build gameplay.
          </h2>
          <p className="mb-14 max-w-xl text-muted">
            A snapshot of the languages, engine systems, and tools I reach
            for daily — hover a card to see proficiency.
          </p>
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-3">
          {skills.map((category, categoryIndex) => (
            <Reveal
              key={category.id || category.title}
              direction="up"
              delay={categoryIndex * 0.1}
            >
              <div className="glass-card h-full p-6 shadow-card sm:p-8">
                <h3 className="font-heading text-xl font-semibold text-white">
                  {category.title}
                </h3>
                <p className="mt-2 text-sm text-muted">
                  {category.description}
                </p>

                <div className="mt-6 flex flex-col gap-5">
                  {category.skills.map((skill, index) => (
                    <SkillBar
                      key={skill.name + index}
                      name={skill.name}
                      level={skill.level}
                      delay={index * 0.05}
                    />
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function SkillBar({
  name,
  level,
  delay,
}: {
  name: string;
  level: number;
  delay: number;
}) {
  return (
    <div className="group">
      <div className="mb-2 flex items-center justify-between text-sm">
        <span className="font-medium text-white transition-colors group-hover:text-primary">
          {name}
        </span>
        <span className="font-mono text-xs text-muted">{level}%</span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/5">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 1, delay, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </div>
  );
}
