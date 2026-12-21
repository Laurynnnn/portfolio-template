# Kantono Lauryn Laeticia — Portfolio

Personal portfolio for Kantono Lauryn Laeticia, Software Engineer working across health data, analytics and product development.

## Quick start

```bash
npm install
npm run dev
```

## Update content

Most copy lives in `src/data/`:

- `profile.ts` — name, introduction, contact links, about copy
- `experience.ts` — roles and responsibilities
- `projects.ts` — selected work
- `skills.ts` — skill groups
- `education.ts` — university and professional development
- `leadership.ts` — Rotaract and community work

### Photo

The portrait is `public/portrait.jpg`. Update `photo` in `src/data/profile.ts` if the filename changes.

### CV

When a CV file is available, place it in `public/` and set `cv` in `src/data/profile.ts`, for example `'/Lauryn-Kantono-CV.pdf'`.

## Deploy to Vercel

1. Push this repo to GitHub
2. Import the project in [Vercel](https://vercel.com)
3. Build command: `npm run build` · Output: `dist`

## Stack

- Vite + React + TypeScript
- CSS Modules + design tokens
