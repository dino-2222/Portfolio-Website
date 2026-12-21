# Dinesh Gaur — Game Developer Portfolio + Built-in Admin CMS

A recreation of the portfolio website with a full backend and built-in **Admin Panel** (`/admin`) so you can add/edit/delete projects, upload images/videos/résumé, update skills/systems/experience, and view contact form messages without touching code.

## Quick Start (Local)

1. Install **Node.js 18+** (if not already installed).
2. Open a terminal in this folder (`C:\Users\HP\.gemini\antigravity\scratch\dinesh-portfolio`):
   ```bash
   npm install
   npm run dev
   ```
3. Open **http://localhost:3000** for the live portfolio.
4. Open **http://localhost:3000/admin** to log into the Admin Panel.
   - Default dev password: `admin123`
   - To set your own password, copy `.env.local.example` to `.env.local` and set `ADMIN_PASSWORD` and `ADMIN_SESSION_SECRET`.

## Deploying to Vercel

1. Push this folder to a GitHub repository and import it into Vercel.
2. In **Vercel Project Settings → Environment Variables**, add:
   - `ADMIN_PASSWORD` — your strong admin password
   - `ADMIN_SESSION_SECRET` — a long random string
   - *(Recommended for persistent cloud edits on Vercel)* `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` (from a free Upstash Redis or Vercel KV database). Without Redis, edits work locally via `data/portfolio.json`, while Vercel's serverless filesystem is read-only.
