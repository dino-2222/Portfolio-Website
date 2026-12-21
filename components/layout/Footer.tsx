"use client";

import Link from "next/link";
import { Github, Linkedin, Twitter, ArrowUp, Gamepad2, Lock } from "lucide-react";
import { motion } from "framer-motion";
import { navItems } from "./Navbar";
import type { SiteConfig } from "@/lib/types";

export function Footer({ site }: { site: SiteConfig }) {
  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const socialLinks = [
    { icon: Github, href: site.social.github, label: "GitHub" },
    { icon: Linkedin, href: site.social.linkedin, label: "LinkedIn" },
    { icon: Twitter, href: site.social.twitter, label: "Twitter / X" },
  ].filter((s) => s.href && s.href !== "#");

  return (
    <footer className="relative border-t border-border bg-surface/40 px-4 py-14">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 text-center">
        <a
          href="#hero"
          className="flex items-center gap-2 font-heading text-lg font-semibold text-white"
        >
          <Gamepad2 className="h-5 w-5 text-primary" />
          {site.name}
        </a>

        <p className="max-w-md text-sm text-muted">{site.tagline}</p>

        <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted">
          {navItems.map((item) => (
            <li key={item.href}>
              <a href={item.href} className="transition-colors hover:text-white">
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          {socialLinks.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              data-cursor-pointer
              className="rounded-full border border-border bg-white/[0.03] p-3 text-muted transition-all hover:border-primary/50 hover:text-primary"
            >
              <Icon className="h-4 w-4" />
            </a>
          ))}
        </div>

        <div className="flex w-full flex-col items-center gap-4 border-t border-border pt-6 text-xs text-muted sm:flex-row sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <span>Built with Next.js, TypeScript &amp; Framer Motion.</span>
            <Link
              href="/admin"
              className="inline-flex items-center gap-1 rounded-md border border-border px-2 py-1 text-muted transition-colors hover:border-primary/50 hover:text-white"
            >
              <Lock className="h-3 w-3" />
              Admin
            </Link>
          </div>
        </div>
      </div>

      <motion.button
        onClick={scrollToTop}
        whileHover={{ y: -3 }}
        whileTap={{ scale: 0.9 }}
        aria-label="Back to top"
        data-cursor-pointer
        className="absolute -top-6 right-6 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-[#0B0F19] shadow-glow"
      >
        <ArrowUp className="h-5 w-5" />
      </motion.button>
    </footer>
  );
}
