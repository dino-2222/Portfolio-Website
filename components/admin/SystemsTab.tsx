"use client";

import { useState } from "react";
import { Plus, Trash2, Save } from "lucide-react";
import type { SystemEntry } from "@/lib/types";

export function SystemsTab({
  systems,
  onSave,
}: {
  systems: SystemEntry[];
  onSave: (next: SystemEntry[]) => Promise<void>;
}) {
  const [items, setItems] = useState<SystemEntry[]>(systems);

  function addSystem() {
    setItems([
      ...items,
      {
        id: `sys-${Date.now()}`,
        title: "New Gameplay System",
        tagline: "Short description of the system.",
        details: "Detailed architecture notes.",
        bullets: ["Modular ScriptableObject design"],
      },
    ]);
  }

  function removeSystem(idx: number) {
    setItems(items.filter((_, i) => i !== idx));
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-heading text-xl font-semibold text-white">
            Programming Showcase ({items.length})
          </h2>
          <p className="text-sm text-muted">
            Manage your reusable gameplay systems cards.
          </p>
        </div>
        <div className="flex gap-3">
          <button onClick={addSystem} className="btn-outline text-sm">
            <Plus className="h-4 w-4" />
            Add System
          </button>
          <button onClick={() => onSave(items)} className="btn-primary text-sm">
            <Save className="h-4 w-4" />
            Save Systems
          </button>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {items.map((sys, idx) => (
          <div key={sys.id || idx} className="glass-card space-y-3 p-5">
            <div className="flex items-center justify-between gap-3">
              <input
                type="text"
                value={sys.title}
                onChange={(e) => {
                  const next = [...items];
                  next[idx] = { ...sys, title: e.target.value };
                  setItems(next);
                }}
                className="flex-1 rounded-lg border border-border bg-white/[0.03] px-3 py-1.5 font-heading text-sm font-semibold text-white outline-none focus:border-primary/60"
              />
              <button
                onClick={() => removeSystem(idx)}
                className="rounded-lg border border-border p-1.5 text-muted hover:text-red-400"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>

            <input
              type="text"
              value={sys.tagline}
              onChange={(e) => {
                const next = [...items];
                next[idx] = { ...sys, tagline: e.target.value };
                setItems(next);
              }}
              placeholder="Tagline"
              className="w-full rounded-lg border border-border bg-white/[0.03] px-3 py-1.5 text-xs text-muted outline-none focus:border-primary/60"
            />

            <textarea
              rows={2}
              value={sys.details}
              onChange={(e) => {
                const next = [...items];
                next[idx] = { ...sys, details: e.target.value };
                setItems(next);
              }}
              placeholder="Detailed description"
              className="w-full rounded-lg border border-border bg-white/[0.03] px-3 py-1.5 text-xs text-white outline-none focus:border-primary/60"
            />

            <div>
              <label className="mb-1 block text-[11px] text-muted">
                Bullets (one per line)
              </label>
              <textarea
                rows={3}
                value={sys.bullets.join("\n")}
                onChange={(e) => {
                  const next = [...items];
                  next[idx] = {
                    ...sys,
                    bullets: e.target.value.split("\n"),
                  };
                  setItems(next);
                }}
                className="w-full rounded-lg border border-border bg-white/[0.03] px-3 py-1.5 text-xs text-white outline-none focus:border-primary/60"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
