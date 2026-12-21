"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Mail, Github, Linkedin, MapPin, Send, CheckCircle2 } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import type { SiteConfig } from "@/lib/types";

type Status = "idle" | "submitting" | "success" | "error";

export function Contact({ site }: { site: SiteConfig }) {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const contactDetails = [
    { icon: Mail, label: site.email, href: `mailto:${site.email}` },
    { icon: Github, label: "GitHub", href: site.social.github },
    { icon: Linkedin, label: "LinkedIn", href: site.social.linkedin },
    { icon: MapPin, label: site.location, href: undefined },
  ].filter((d) => d.label && d.href !== "#");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setErrorMsg("");

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = {
      name: String(formData.get("name") || ""),
      email: String(formData.get("email") || ""),
      message: String(formData.get("message") || ""),
    };

    try {
      const res = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const json = (await res.json()) as { error?: string };
        throw new Error(json.error || "Failed to send message");
      }
      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
      setErrorMsg(
        err instanceof Error ? err.message : "Could not send message."
      );
    }
  }

  return (
    <section id="contact" className="relative px-4 py-28">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <span className="section-eyebrow">Contact</span>
          <h2 className="section-heading mb-4 max-w-2xl">
            Let&apos;s build something great.
          </h2>
          <p className="mb-14 max-w-xl text-muted">
            Open to internships, junior gameplay-programming roles, and
            collaborations. Reach out below.
          </p>
        </Reveal>

        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <Reveal direction="left" className="flex flex-col gap-4">
            {contactDetails.map(({ icon: Icon, label, href }) => {
              const content = (
                <div className="glass-card flex items-center gap-4 p-5 shadow-card transition-colors hover:border-primary/40">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="text-sm text-white">{label}</span>
                </div>
              );
              return href ? (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noreferrer" : undefined}
                  data-cursor-pointer
                >
                  {content}
                </a>
              ) : (
                <div key={label}>{content}</div>
              );
            })}
          </Reveal>

          <Reveal direction="right">
            <form onSubmit={handleSubmit} className="glass-card p-6 shadow-card sm:p-8">
              <div className="flex flex-col gap-5">
                <div>
                  <label htmlFor="name" className="mb-2 block text-sm font-medium text-white">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    placeholder="Your name"
                    className="w-full rounded-xl border border-border bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-muted/60 outline-none transition-colors focus:border-primary/60"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-medium text-white">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-border bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-muted/60 outline-none transition-colors focus:border-primary/60"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="mb-2 block text-sm font-medium text-white">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    placeholder="Tell me about the opportunity or project..."
                    className="w-full resize-none rounded-xl border border-border bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-muted/60 outline-none transition-colors focus:border-primary/60"
                  />
                </div>

                {status === "error" && (
                  <p className="text-xs text-red-400">{errorMsg}</p>
                )}

                <motion.button
                  type="submit"
                  disabled={status === "submitting"}
                  whileTap={{ scale: 0.97 }}
                  data-cursor-pointer
                  className="btn-primary mt-2 w-full disabled:opacity-70"
                >
                  {status === "success" ? (
                    <>
                      <CheckCircle2 className="h-4 w-4" />
                      Message Sent — Saved to Inbox
                    </>
                  ) : status === "submitting" ? (
                    "Sending..."
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Send Message
                    </>
                  )}
                </motion.button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
