"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Layers } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import type { SystemEntry } from "@/lib/data/systems";

export function SystemCard({ system }: { system: SystemEntry }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <motion.button
        onClick={() => setIsOpen(true)}
        data-cursor-pointer
        whileHover={{ y: -4 }}
        className="glass-card group flex h-full flex-col items-start p-6 text-left shadow-card"
      >
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/15 text-primary transition-colors group-hover:bg-primary group-hover:text-[#0B0F19]">
          <Layers className="h-5 w-5" />
        </div>
        <h3 className="mt-4 font-heading text-lg font-semibold text-white">
          {system.title}
        </h3>
        <p className="mt-2 text-sm text-muted">{system.tagline}</p>
        <span className="mt-4 font-mono text-xs text-accent">
          View details →
        </span>
      </motion.button>

      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title={system.title}>
        <p className="text-sm leading-relaxed text-muted">{system.details}</p>
        <ul className="mt-5 flex flex-col gap-2">
          {system.bullets.map((bullet) => (
            <li key={bullet} className="flex items-start gap-2 text-sm text-white">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
              {bullet}
            </li>
          ))}
        </ul>
      </Modal>
    </>
  );
}
