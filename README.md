# Portfolio Template

A calm, config-driven React portfolio for software, data, and writing. Built to deploy on Vercel — and easy to resell as a template.

## Quick start

```bash
npm install
npm run dev
```

## Customize

Edit **`src/data/site.ts`**:

- Name, role, tagline, email, socials
- About copy
- Projects (with `software` | `data` | `writing` categories)
- Articles (Medium / Substack / WordPress links)
- Skills
- Template CTA (your Gumroad / Lemon Squeezy link)

### Add your photo

1. Put an image in `public/` (e.g. `public/portrait.jpg`)
2. Set `photo: '/portrait.jpg'` in `src/data/site.ts`

Leave `photo` empty to keep the styled placeholder.

## Deploy to Vercel

1. Push this repo to GitHub
2. Import the project in [Vercel](https://vercel.com)
3. Build command: `npm run build` · Output: `dist`

## Stack

- Vite + React + TypeScript
- CSS Modules + design tokens
- No UI kit — easy for buyers to restyle
