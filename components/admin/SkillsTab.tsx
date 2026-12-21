"use client";

import { useState } from "react";
import { Plus, Trash2, Save } from "lucide-react";
import type { SkillCategory } from "@/lib/types";

export function SkillsTab({
  skills,
  onSave,
}: {
  skills: SkillCategory[];
  onSave: (next: SkillCategory[]) => Promise<void>;
}) {
  const [cats, setCats] = useState<SkillCategory[]>(skills);

  function addCategory() {
    setCats([
      ...cats,
      {
        id: `cat-${Date.now()}`,
        title: "New Category",
        description: "Category description",
        skills: [{ name: "New Skill", level: 80 }],
      },
    ]);
  }

  function removeCategory(idx: number) {
    setCats(cats.filter((_, i) => i !== idx));
  }

  function addSkill(catIdx: number) {
    const next = [...cats];
    next[catIdx] = {
      ...next[catIdx],
      skills: [...next[catIdx].skills, { name: "New Skill", level: 75 }],
    };
    setCats(next);
  }

  function removeSkill(catIdx: number, skillIdx: number) {
    const next = [...cats];
    next[catIdx] = {
      ...next[catIdx],
      skills: next[catIdx].skills.filter((_, i) => i !== skillIdx),
    };
    setCats(next);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-heading text-xl font-semibold text-white">
            Skills &amp; Proficiency
          </h2>
          <p className="text-sm text-muted">
            Manage your skill categories and percentage bars.
          </p>
        </div>
        <div className="flex gap-3">
          <button onClick={addCategory} className="btn-outline text-sm">
            <Plus className="h-4 w-4" />
            Add Category
          </button>
          <button onClick={() => onSave(cats)} className="btn-primary text-sm">
            <Save className="h-4 w-4" />
            Save Skills
          </button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {cats.map((cat, catIdx) => (
          <div key={cat.id || catIdx} className="glass-card space-y-4 p-6">
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1 space-y-2">
                <input
                  type="text"
                  value={cat.title}
                  onChange={(e) => {
                    const next = [...cats];
                    next[catIdx] = { ...cat, title: e.target.value };
                    setCats(next);
                  }}
                  className="w-full rounded-lg border border-border bg-white/[0.03] px-3 py-1.5 font-heading text-base font-semibold text-white outline-none focus:border-primary/60"
                />
                <input
                  type="text"
                  value={cat.description}
                  onChange={(e) => {
                    const next = [...cats];
                    next[catIdx] = { ...cat, description: e.target.value };
                    setCats(next);
                  }}
                  className="w-full rounded-lg border border-border bg-white/[0.03] px-3 py-1.5 text-xs text-muted outline-none focus:border-primary/60"
                />
              </div>
              <button
                onClick={() => removeCategory(catIdx)}
                className="rounded-lg border border-border p-2 text-muted hover:text-red-400"
                title="Delete category"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-3 border-t border-border pt-4">
              {cat.skills.map((skill, sIdx) => (
                <div key={sIdx} className="flex items-center gap-3">
                  <input
                    type="text"
                    value={skill.name}
                    onChange={(e) => {
                      const next = [...cats];
                      const updatedSkills = [...cat.skills];
                      updatedSkills[sIdx] = { ...skill, name: e.target.value };
                      next[catIdx] = { ...cat, skills: updatedSkills };
                      setCats(next);
                    }}
                    className="w-36 rounded-lg border border-border bg-white/[0.03] px-2.5 py-1.5 text-xs text-white outline-none focus:border-primary/60"
                  />
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={skill.level}
                    onChange={(e) => {
                      const next = [...cats];
                      const updatedSkills = [...cat.skills];
                      updatedSkills[sIdx] = {
                        ...skill,
                        level: Number(e.target.value),
                      };
                      next[catIdx] = { ...cat, skills: updatedSkills };
                      setCats(next);
                    }}
                    className="flex-1 accent-primary"
                  />
                  <span className="w-10 text-right font-mono text-xs text-muted">
                    {skill.level}%
                  </span>
                  <button
                    onClick={() => removeSkill(catIdx, sIdx)}
                    className="text-muted hover:text-red-400"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
              <button
                onClick={() => addSkill(catIdx)}
                className="inline-flex items-center gap-1 text-xs text-primary hover:underline"
              >
                <Plus className="h-3.5 w-3.5" />
                Add skill
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
