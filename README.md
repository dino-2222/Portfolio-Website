# Dinesh Gaur — Game Developer Portfolio

A modern, responsive portfolio for **Dinesh Gaur**, a game programmer focused on gameplay systems, combat mechanics, enemy AI, and Unity / Unreal Engine development.

The site combines a polished public-facing portfolio with a built-in content management panel, making it possible to showcase projects and update portfolio data without editing source code.

**Live portfolio:** https://dinesh-gaur.vercel.app

## Highlights

- Responsive single-page portfolio built for desktop and mobile
- Animated hero, project, experience, and contact sections
- Featured game projects with technology tags and galleries
- Reusable gameplay systems showcase
- Downloadable game developer resume
- GitHub profile integration
- Contact form for recruiter and collaboration inquiries
- Protected `/admin` dashboard for content management
- Local JSON storage with optional Upstash Redis persistence for serverless deployments

## Featured Work

### Endless Cube Runner
A performance-focused Unity endless runner built around procedural obstacle generation, difficulty scaling, object pooling, and responsive input.

**Stack:** Unity, C#, Addressables, Object Pooling, Input System

### AI Enemy System
A reusable, data-driven enemy AI toolkit with behavior-tree execution and utility-based decision scoring.

**Stack:** Unity, C#, NavMesh, Behavior Trees, ScriptableObjects

### Shadow Prince
A 2.5D action-adventure game in active development, featuring shadow-based traversal, combo combat, modular enemy AI, and cinematic cameras.

**Stack:** Unity, C#, Animation Rigging, NavMesh, Cinemachine

## Gameplay Systems

- **Inventory System** — stacking, weight limits, sorting, and event-driven UI
- **Save System** — versioned JSON serialization and migration support
- **Combat System** — combo chains, cancel windows, hit-stop, and input buffering
- **Enemy AI** — patrol, chase, attack, perception, and NavMesh behaviors
- **Audio Manager** — pooled SFX, crossfading music, and mixer controls

## Technology

- **Framework:** Next.js 14, React 18
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animation:** Framer Motion
- **Smooth scrolling:** Lenis
- **Icons:** Lucide React
- **Storage:** JSON file or Upstash Redis
- **Deployment:** Vercel

## Site Sections

- Hero and introduction
- About and career objective
- Education and technical focus
- Skills grouped by category
- Featured projects and project details
- Gameplay systems showcase
- Experience timeline
- GitHub profile
- Resume download
- Contact form

## Admin Panel

Open `/admin` to manage portfolio content from the browser.

The admin dashboard supports:

- Editing site identity, biography, and contact details
- Adding, updating, and removing projects
- Managing skills and skill levels
- Editing gameplay systems
- Updating education and experience entries
- Uploading images and the resume
- Viewing contact form messages

The admin route is protected by a session-based password configured through environment variables.

## Getting Started

### Prerequisites

- Node.js 18 or newer
- npm

### Local Setup

```bash
npm install
npm run dev
```

Open:

- Portfolio: http://localhost:3000
- Admin: http://localhost:3000/admin

Create a local environment file:

```bash
cp .env.local.example .env.local
```

Set a strong password and session secret before running the site in production.

```env
ADMIN_PASSWORD=your-password
ADMIN_SESSION_SECRET=your-long-random-secret
```

## Persistent Storage

Local development stores portfolio data in `data/portfolio.json`.

For serverless deployments, configure Upstash Redis / Vercel KV:

```env
UPSTASH_REDIS_REST_URL=your-rest-url
UPSTASH_REDIS_REST_TOKEN=your-rest-token
```

Without Redis, CMS edits can work locally but may not persist across serverless deployments because their filesystem can be ephemeral or read-only.

## Deployment

### Vercel

1. Push the repository to GitHub.
2. Import the project into Vercel.
3. Add `ADMIN_PASSWORD` and `ADMIN_SESSION_SECRET` in the project environment settings.
4. Optionally add the Upstash Redis environment variables for persistent CMS data.
5. Deploy the project.

## Available Scripts

```bash
npm run dev      # Start the local development server
npm run build    # Create an optimized production build
npm run start    # Run the production server
npm run lint     # Run the Next.js lint checks
```

## Project Structure

```text
app/             Routes, pages, API endpoints, and global styles
components/      Portfolio and layout components
lib/             Data store, authentication, types, and utilities
data/            Default portfolio content
public/          Images and uploaded files
```

## Author

**Dinesh Gaur**

Game Developer — Unity / Unreal Engine — C++

- Email: dinesh22gaur@gmail.com
- GitHub: https://github.com/dino-2222
- LinkedIn: https://www.linkedin.com/in/dinesh-kumar-4424973b4

## License

This project is private unless a license is added to the repository.
