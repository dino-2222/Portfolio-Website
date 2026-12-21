"use client";

import { useState } from "react";
import { Plus, Trash2, Save } from "lucide-react";
import type { TimelineEntry, TimelineType } from "@/lib/types";

export function ExperienceTab({
  experience,
  onSave,
}: {
  experience: TimelineEntry[];
  onSave: (next: TimelineEntry[]) => Promise<void>;
}) {
  const [items, setItems] = useState<TimelineEntry[]>(experience);

  function addEntry() {
    setItems([
      ...items,
      {
        id: `exp-${Date.now()}`,
        date: "2026",
        title: "New Milestone",
        subtitle: "Studio / University / Personal",
        description: "Describe what you built or achieved.",
        type: "project",
      },
    ]);
  }

  function removeEntry(idx: number) {
    setItems(items.filter((_, i) => i !== idx));
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-heading text-xl font-semibold text-white">
            Experience &amp; Timeline ({items.length})
          </h2>
          <p className="text-sm text-muted">
            Edit education, internships, and project milestones.
          </p>
        </div>
        <div className="flex gap-3">
          <button onClick={addEntry} className="btn-outline text-sm">
            <Plus className="h-4 w-4" />
            Add Milestone
          </button>
          <button onClick={() => onSave(items)} className="btn-primary text-sm">
            <Save className="h-4 w-4" />
            Save Timeline
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {items.map((entry, idx) => (
          <div key={entry.id || idx} className="glass-card space-y-3 p-5">
            <div className="grid gap-3 sm:grid-cols-[140px_1fr_140px_auto]">
              <input
                type="text"
                value={entry.date}
                onChange={(e) => {
                  const next = [...items];
                  next[idx] = { ...entry, date: e.target.value };
                  setItems(next);
                }}
                placeholder="Date"
                className="rounded-lg border border-border bg-white/[0.03] px-3 py-1.5 font-mono text-xs text-primary outline-none focus:border-primary/60"
              />
              <input
                type="text"
                value={entry.title}
                onChange={(e) => {
                  const next = [...items];
                  next[idx] = { ...entry, title: e.target.value };
                  setItems(next);
                }}
                placeholder="Title"
                className="rounded-lg border border-border bg-white/[0.03] px-3 py-1.5 text-sm font-semibold text-white outline-none focus:border-primary/60"
              />
              <select
                value={entry.type}
                onChange={(e) => {
                  const next = [...items];
                  next[idx] = {
                    ...entry,
                    type: e.target.value as TimelineType,
                  };
                  setItems(next);
                }}
                className="rounded-lg border border-border bg-[#0F172A] px-3 py-1.5 text-xs text-white outline-none focus:border-primary/60"
              >
                <option value="education">Education</option>
                <option value="project">Project</option>
                <option value="internship">Internship</option>
                <option value="achievement">Achievement</option>
              </select>
              <button
                onClick={() => removeEntry(idx)}
                className="rounded-lg border border-border p-2 text-muted hover:text-red-400"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>

            <input
              type="text"
              value={entry.subtitle}
              onChange={(e) => {
                const next = [...items];
                next[idx] = { ...entry, subtitle: e.target.value };
                setItems(next);
              }}
              placeholder="Subtitle"
              className="w-full rounded-lg border border-border bg-white/[0.03] px-3 py-1.5 text-xs text-secondary outline-none focus:border-primary/60"
            />

            <textarea
              rows={2}
              value={entry.description}
              onChange={(e) => {
                const next = [...items];
                next[idx] = { ...entry, description: e.target.value };
                setItems(next);
              }}
              placeholder="Description"
              className="w-full rounded-lg border border-border bg-white/[0.03] px-3 py-1.5 text-xs text-muted outline-none focus:border-primary/60"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
