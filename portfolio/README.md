# Dinesh Gaur — Unity Game Programmer Portfolio

A premium, cinematic portfolio website built with Next.js 14 (App Router),
TypeScript, Tailwind CSS, and Framer Motion — designed to feel at home next
to AAA studio developer portfolios.

---

## Tech Stack

- **Next.js 14** (App Router) + **React 18** + **TypeScript**
- **Tailwind CSS** for styling, with a custom design-token theme
- **Framer Motion** for scroll reveals, hover interactions, and page motion
- **Lenis** for smooth inertial scrolling
- **Lucide React** for icons
- **next/font** for self-hosted Poppins / Inter / JetBrains Mono

> `gsap` and `@react-three/fiber` are included as dependencies for future
> enhancement (e.g. a 3D hero background or GSAP timeline sequences) but the
> current build ships with a lightweight, dependency-free particle/parallax
> hero for maximum performance. Swap in R3F/GSAP where noted if you want a
> heavier visual treatment.

---

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run the dev server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000).

### 3. Build for production

```bash
npm run build
npm run start
```

### 4. Lint

```bash
npm run lint
```

---

## Deploying to Vercel

1. Push this repository to GitHub (or GitLab/Bitbucket).
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. Vercel auto-detects Next.js — no config changes needed.
4. Click **Deploy**. Every push to `main` will auto-deploy.

Alternatively, via CLI:

```bash
npm i -g vercel
vercel
```

---

## Project Structure

```
app/
  layout.tsx          → Root layout: fonts, nav, footer, cursor, scroll progress
  page.tsx             → Assembles all homepage sections
  globals.css          → Design tokens, glass-card utilities, scrollbar, a11y
  loading.tsx           → Route-level loading screen
  not-found.tsx          → Custom 404 page
  icon.svg              → Favicon

components/
  layout/
    Navbar.tsx           → Floating glass nav with active-section highlighting
    Footer.tsx            → Footer with socials + back-to-top
    CustomCursor.tsx       → Magnetic glow cursor (desktop only)
    ScrollProgress.tsx     → Top scroll progress bar
    SmoothScrollProvider.tsx → Lenis smooth scroll wrapper

  sections/
    Hero.tsx, About.tsx, Skills.tsx, Projects.tsx,
    ProgrammingShowcase.tsx, Experience.tsx, GithubSection.tsx,
    Resume.tsx, Contact.tsx   → One file per page section

  ui/
    Reveal.tsx            → Reusable scroll-reveal animation wrapper
    MagneticButton.tsx      → Magnetic-hover CTA buttons
    TypingText.tsx          → Hero role typewriter effect
    AnimatedCounter.tsx      → Count-up numbers (GitHub stats)
    Modal.tsx               → Accessible modal (systems showcase)
    ProjectCard.tsx          → Expandable featured-project card
    SystemCard.tsx           → Programming-system card + modal
    TimelineItem.tsx         → Alternating experience timeline entry

hooks/
  useActiveSection.ts    → IntersectionObserver-based nav highlighting
  useMousePosition.ts     → Normalized mouse position for parallax

lib/
  utils.ts               → `cn()` class-merge helper
  data/
    site.ts               → Name, tagline, socials, resume URL, nav items
    skills.ts              → Skill categories + proficiency levels
    projects.ts             → Featured project content
    systems.ts               → Programming-systems showcase content
    experience.ts             → Timeline entries

public/
  images/                 → Placeholder SVGs (profile, projects, gallery)
  resume/                  → Placeholder resume PDF
  robots.txt
```

All page copy lives in `lib/data/*`, so you can update content without
touching component code.

---

## Placeholder Content Checklist

Everything below is a placeholder and clearly marked in code with comments.
Replace before shipping:

| What | Where |
|---|---|
| Profile photo | `public/images/placeholder-profile.svg` → your photo |
| Project screenshots | `public/images/placeholder-project-*.svg` |
| Project gallery images | `public/images/placeholder-gallery-*.svg` |
| Resume PDF | `public/resume/dinesh-gaur-resume.pdf` |
| GitHub / LinkedIn / Twitter URLs | `lib/data/site.ts` → `siteConfig.social` |
| Email address | `lib/data/site.ts` → `siteConfig.email` |
| Project GitHub/demo/video links | `lib/data/projects.ts` |
| GitHub contribution graph & repo stats | `components/sections/GithubSection.tsx` (currently seeded placeholder data — wire up the GitHub REST/GraphQL API for live data) |
| Contact form submission | `components/sections/Contact.tsx` — currently simulates a submit; connect to Formspree, Resend, or an API route before going live |
| Internship entry | `lib/data/experience.ts` → `internship-placeholder` |

---

## Accessibility & Performance Notes

- Respects `prefers-reduced-motion` (disables Lenis smoothing and shortens
  all animations globally via `globals.css`).
- Custom cursor auto-disables on touch/coarse-pointer devices.
- All interactive elements are keyboard-reachable; the systems-showcase
  modal traps focus visually and closes on `Escape`.
- Images use `next/image` for automatic optimization, lazy loading, and
  responsive `sizes`.
- Sections are code-split naturally by Next.js's App Router; no
  client-only section blocks initial paint of the hero.

---

## Customization Tips

- **Colors, fonts, shadows, and animation keyframes** are all defined once
  in `tailwind.config.ts` — change a value there and it propagates
  everywhere.
- **Reusable glass/gradient/button styles** live in `app/globals.css`
  under `@layer components` (`.glass-card`, `.btn-primary`, `.btn-outline`,
  `.section-heading`, `.gradient-text`, etc).
- To add a new project or system card, just add an entry to
  `lib/data/projects.ts` or `lib/data/systems.ts` — no component changes
  needed.
