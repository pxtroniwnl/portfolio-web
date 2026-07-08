# pxtroniwnl.github.io — Portfolio

Personal portfolio of **Alejandro Patrón** — AI startups on top of solid data engineering. Dark liquid-glass design, bilingual (EN/ES), built with Next.js and deployed as a static site to GitHub Pages.

**Live:** [pxtroniwnl.github.io](https://pxtroniwnl.github.io)

## Stack

- Next.js (App Router, TypeScript, static export)
- Tailwind CSS v4
- Fonts: Bricolage Grotesque · Figtree · IBM Plex Mono (self-hosted via `next/font`)
- No backend, no analytics, no tracking — plain static HTML/CSS/JS output

## Develop

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static export to ./out
```

## Content

All copy lives in `src/content/en.ts` and `src/content/es.ts` (typed by `src/content/types.ts`). URLs and the tech-stack list are shared in `src/content/links.ts`. The EN/ES toggle persists in `localStorage`.

## Deploy

Pushes to `main` trigger `.github/workflows/deploy.yml`, which builds the static export and publishes it to GitHub Pages.

One-time setup:

1. Create the repo **`pxtroniwnl/pxtroniwnl.github.io`** on GitHub.
2. In the repo: **Settings → Pages → Source → GitHub Actions**.
3. Push this project to `main`.
