"use client";

import { useState } from "react";
import { Code2, ArrowUpRight } from "lucide-react";
import type { SystemEntry } from "@/lib/types";
import { Modal } from "@/components/ui/Modal";

export function SystemCard({ system }: { system: SystemEntry }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        data-cursor-pointer
        className="glass-card group flex h-full w-full flex-col justify-between p-6 text-left shadow-card transition-all hover:border-primary/40"
      >
        <div>
          <div className="mb-4 flex items-center justify-between">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/15 text-primary">
              <Code2 className="h-5 w-5" />
            </div>
            <ArrowUpRight className="h-4 w-4 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
          </div>
          <h3 className="font-heading text-lg font-semibold text-white">
            {system.title}
          </h3>
          <p className="mt-2 text-sm text-muted">{system.tagline}</p>
        </div>
        <span className="mt-5 font-mono text-xs text-accent">
          View architecture &rarr;
        </span>
      </button>

      <Modal open={open} onClose={() => setOpen(false)} title={system.title}>
        <p className="text-sm leading-relaxed text-muted">{system.details}</p>
        <h4 className="mb-3 mt-6 font-heading text-xs font-semibold uppercase tracking-wider text-white">
          Key Highlights
        </h4>
        <ul className="flex flex-col gap-2">
          {system.bullets.map((b) => (
            <li key={b} className="flex items-start gap-2 text-sm text-muted">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
              {b}
            </li>
          ))}
        </ul>
      </Modal>
    </>
  );
}
