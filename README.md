# M-FORM website

Website for M-FORM Aluminium Formwork Solutions — live at **https://mformindia.org**.

A single-page site built with React, Vite, Tailwind CSS and Framer Motion.

## Run it locally

Needs Node.js 20+ and pnpm.

```bash
pnpm install
pnpm dev        # http://localhost:5173
```

Other commands:

| Command | What it does |
|---|---|
| `pnpm build` | Production build into `dist/` |
| `pnpm preview` | Serve the production build locally |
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
│   ├── projects.ts    project list (featured + other projects)
│   ├── team.tsx       leadership + legal/consultancy team
│   ├── clients.ts     client logos and names
│   ├── services.tsx   services cards
│   └── about.tsx      "why choose us" cards
├── components/
│   ├── layout/        navbar, footer
│   ├── sections/      one file per page section (hero, about, services, …)
│   └── ui/            small shared UI pieces (toast, tooltip)
├── pages/             home page (puts the sections in order) and 404 page
├── hooks/, lib/       small helpers
├── App.tsx            routes
├── main.tsx           entry point
└── index.css          colours, fonts and global styles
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

The design (layout, colours, animations) lives in `src/components/` and `src/index.css`; content changes should not need to touch those.

## Deploy

Hosted on Vercel (project `m-form`). Vercel settings: framework **Vite**, root directory **`/`**, build command **`pnpm build`**, output directory **`dist`**. No environment variables are needed.
