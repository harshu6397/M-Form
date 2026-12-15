# M-FORM website

Website for M-FORM Aluminium Formwork Solutions — live at **https://mformindia.org**.

A single-page site built with Next.js (App Router), React, Tailwind CSS and Framer Motion. The page is pre-rendered to static HTML at build time, so the content is in the HTML for search engines.

## Run it locally

Needs Node.js 20+ and pnpm.

```bash
pnpm install
pnpm dev        # http://localhost:3000
```

Other commands:

| Command | What it does |
|---|---|
| `pnpm build` | Production build into `.next/` |
| `pnpm start` | Serve the production build locally |
| `pnpm typecheck` | Check the TypeScript code |

## Folder structure

```text
src/
├── assets/            images, grouped by where they appear
│   ├── brand/         logo
│   ├── hero/          top banner background
│   ├── about/         About section background
│   ├── services/      one photo per service
│   ├── clients/       client logos
│   ├── team/          leadership photos (firstname-lastname)
│   └── projects/      one folder per project, main photo is cover.jpg
├── data/              ALL website text and lists — edit these to change content
│   ├── company.ts     email, phone, address, working hours
│   ├── site.ts        page title, description and URL used for Google and link previews
│   ├── projects.ts    project list (featured + other projects)
│   ├── team.tsx       leadership + legal/consultancy team
│   ├── clients.ts     client logos and names
│   ├── services.tsx   services cards
│   └── about.tsx      "why choose us" cards
├── components/
│   ├── layout/        navbar, footer
│   ├── sections/      one file per page section (hero, about, services, …)
│   └── ui/            small shared UI pieces (toast, tooltip)
├── app/
│   ├── layout.tsx     <head> (title, SEO tags, fonts) around every page
│   ├── page.tsx       home page — puts the sections in order
│   ├── not-found.tsx  404 page
│   ├── providers.tsx  browser-side wrappers (toasts, tooltips)
│   ├── opengraph-image.tsx  preview image shown when the link is shared
│   ├── robots.ts, sitemap.ts, manifest.ts  generated /robots.txt, /sitemap.xml, /manifest.webmanifest
│   └── globals.css    colours, fonts and global styles
└── hooks/, lib/       small helpers
public/                favicon, robots.txt (copied as-is)
docs/                  notes (which photo belongs to which project)
```

## Common changes

**Change the phone number, email or address** — edit `src/data/company.ts`.

**Add a project**
1. Create `src/assets/projects/<project-name>/` and put the main photo in it as `cover.jpg`.
2. In `src/data/projects.ts`, import the photo and add an entry to `featuredProjects` (large card) or `moreProjects` (small card).

**Add or change a team member**
1. Put the photo in `src/assets/team/` as `firstname-lastname.jpg`.
2. Import it in `src/data/team.tsx` and add/edit the entry in `directors`.

**Add a client logo** — put the logo in `src/assets/clients/` and add it to `logoClients` in `src/data/clients.ts`.

The design (layout, colours, animations) lives in `src/components/` and `src/app/globals.css`; content changes should not need to touch those.

Components that use state, effects or animations start with `"use client"` (they still render to HTML on the server, then become interactive in the browser).

## SEO

- Page title, description and site URL: `src/data/site.ts`.
- `src/app/layout.tsx` sets the canonical URL, Open Graph / Twitter tags and language (`en-IN`). Fonts are self-hosted with `next/font`.
- `src/app/page.tsx` adds structured data (schema.org Organization + WebSite) from `src/data/company.ts`, so Google knows the company name, address, phone, email and services.
- `/sitemap.xml` and `/robots.txt` are generated; add new pages to `src/app/sitemap.ts`.
- After deploying, submit `https://mformindia.org/sitemap.xml` in Google Search Console.

## Deploy

Hosted on Vercel (project `m-form`), connected to GitHub: every push to `main` deploys to https://mformindia.org and every pull request gets a preview link. Build settings are in `vercel.json` (framework Next.js, `pnpm build`). No environment variables are needed.

Vercel installs with pnpm 10 while newer machines may have pnpm 11: keep pnpm settings in `pnpm-workspace.yaml`, not `.npmrc` (pnpm 11 ignores `.npmrc`, which makes the lockfile disagree with Vercel).
