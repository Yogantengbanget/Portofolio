# Yoga Valentino Samputra - Personal Portfolio

Personal developer portfolio showcasing Software Engineering, Android/Mobile Systems (Jetpack Compose & Supabase), Data Pipelines, and AI/Database certifications. Built with **Next.js 15 (App Router, Static Export)**, **TypeScript**, **Tailwind CSS v4**, and **Framer Motion**.

## Quick Start

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

```bash
# Build static production output (out/)
npm run build

# Run contrast, anchor, and copy self-checks
npm test
```

## Updating Portfolio Content

All copy, links, credentials, coursework, timeline entries, and projects live in two typed data modules so content updates require zero UI edits:

- `data/profile.ts`: Profile headline, bio, education/GPA, coursework, skills, LinkedIn/GitHub/CV links, credentials, and work/leadership timeline.
- `data/projects.ts`: Featured projects (`SENORITA`, `IF433_Lab_Works`, `Library-DB`, and CIMB Niaga 2nd Place pitch) with problem, approach, result, tech stack, and repository links.
