"use client";

import { Download, FileText } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { siteConfig } from "@/lib/data/site";

export function Resume() {
  return (
    <section id="resume" className="relative px-4 py-28">
      <div className="mx-auto max-w-4xl">
        <Reveal>
          <span className="section-eyebrow">Resume</span>
          <h2 className="section-heading mb-14 max-w-2xl">
            The one-page version.
          </h2>
        </Reveal>

        <Reveal direction="up">
          <div className="glass-card flex flex-col items-center gap-6 p-10 text-center shadow-glow sm:flex-row sm:text-left">
            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-primary/15 text-primary">
              <FileText className="h-9 w-9" />
            </div>
            <div className="flex-1">
              <h3 className="font-heading text-xl font-semibold text-white">
                {siteConfig.name} — Résumé
              </h3>
              <p className="mt-2 text-sm text-muted">
                A concise overview of my education, skills, and shipped
                projects. Placeholder file — replace{" "}
                <code className="rounded bg-white/5 px-1.5 py-0.5 font-mono text-xs text-accent">
                  /public/resume/dinesh-gaur-resume.pdf
                </code>{" "}
                with your real PDF.
              </p>
            </div>
            <MagneticButton
              href={siteConfig.resumeUrl}
              className="btn-primary shrink-0"
            >
              <Download className="h-4 w-4" />
              Download PDF
            </MagneticButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
