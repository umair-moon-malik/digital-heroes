# PortfolioMaker

A multi-tenant portfolio builder. Fill out a form, get a live portfolio page at `/your-name` — no signup, no password. Just a private edit link that only you have.

**Live demo:** [portfoliobuilder.umairmalik.space]

---

## How it works

1. Fill out the form at `/create` — name, bio, skills, projects, social links, pick a theme
2. Get back a public portfolio URL (`/your-slug`) and a private edit link (`/edit/your-token`)
3. Save the edit link — it's the only way to update your portfolio later, there's no login to recover it

No accounts, no auth system, no password resets. Just a token-based edit link, the same pattern things like Linktree's free tier and Carrd used before they bolted on full accounts.

## Features

- Public portfolio pages with two dark-mode themes (Minimal / Bold)
- Token-based editing — no auth, no database of user credentials to worry about
- Live slug availability check while typing
- Server-side validation on every field (length limits, URL sanitization on all link inputs)
- Reserved-slug protection so portfolios can't collide with app routes (`/create`, `/edit`, `/api`, etc.)
- Basic IP-based rate limiting on portfolio creation to stop scripted spam
- Smooth scroll/entrance animations throughout (Framer Motion)

## Tech stack

| | |
|---|---|
| Framework | Next.js 16 (App Router) |
| UI | React 19, Tailwind CSS v4 |
| Animation | Framer Motion |
| Database | MongoDB Atlas (free tier) |
| Deployment | Vercel (Hobby plan) |

## Getting started

### Prerequisites
- Node.js 18+
- A free [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register) cluster

### Setup

```bash
git clone https://github.com/umair-moon-malik/digital-heroes.git
cd digital-heroes
npm install
```

Copy the example env file and fill in your own MongoDB connection string:

```bash
cp .env.example .env.local
```

Run the dev server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

```
src/
├── app/
│   ├── page.js                    # landing page
│   ├── create/page.js             # portfolio creation form
│   ├── [slug]/page.js             # public portfolio page
│   ├── edit/[token]/page.js       # private edit page
│   └── api/
│       ├── portfolio/route.js             # POST — create portfolio
│       ├── portfolio/[slug]/route.js      # GET — public portfolio data
│       ├── portfolio/edit/[token]/route.js # GET/PUT — edit portfolio
│       └── check-slug/route.js            # GET — slug availability
├── lib/
│   ├── mongodb.js          # DB connection (singleton, serverless-safe)
│   ├── slugify.js          # name → URL-safe slug
│   ├── reserved-slugs.js   # blocklist (create, edit, api, ...)
│   ├── validate.js         # server-side field validation
│   └── rate-limit.js       # IP-based rate limiting
└── components/
    ├── ui/                 # Button, Input, TagInput
    └── portfolio/          # MinimalTheme, BoldTheme
```

## Data model

```js
{
  slug: String,        // unique, URL-safe
  editToken: String,   // UUID v4, never exposed on public routes
  name: String,
  title: String,
  bio: String,
  skills: [String],
  projects: [{ title, description, link }],
  links: { github, twitter, linkedin, website, email },
  theme: 'minimal' | 'bold',
  createdAt: Date,
  updatedAt: Date,
}
```

## Known limitations

- Rate limiting is in-memory and resets on cold starts/redeploys — fine for low-traffic/demo use, would need Vercel KV or Upstash Redis for real production traffic
- No image uploads (avatars/project screenshots) — all content is text-based for now
- Edit tokens aren't expirable or revocable once issued
