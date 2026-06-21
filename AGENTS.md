<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

---

# PortfolioMaker — Agent & Developer Guide

## Project Purpose

PortfolioMaker is a multi-tenant portfolio-builder web app. A visitor fills a form, and the app generates a live public portfolio at `/[slug]`. No login or signup — instead, a token-based edit-link pattern is used. The app is deployed on Vercel (free tier) with MongoDB Atlas (free tier).

---

## Architecture Summary

### Routes

**Pages (App Router):**
- `/` — Landing page with hero, explainer, CTA, and mandatory attribution footer
- `/create` — Multi-step form to create a new portfolio
- `/[slug]` — Public portfolio page, rendered from DB by slug
- `/edit/[token]` — Private edit form, only reachable with a valid edit token
- `/edit/[token]/success` — Confirmation page after saving edits

**API Route Handlers (`src/app/api/`):**
- `POST /api/portfolio` — Create portfolio: validate → generate slug/token → insert to MongoDB → return both URLs
- `GET /api/portfolio/[slug]` — Fetch public portfolio data (no editToken exposed)
- `GET /api/portfolio/edit/[token]` — Fetch full portfolio for editing
- `PUT /api/portfolio/edit/[token]` — Save edits (validates + sanitizes all fields)
- `GET /api/check-slug?slug=xyz` — Check if a slug is available (checks reserved list + DB)

### Flow
1. User fills `/create` → `POST /api/portfolio`
2. Server generates URL-safe slug (from name, with random suffix if taken) + UUID v4 edit token
3. Both saved to MongoDB
4. Response returns `{ slug, editToken, portfolioUrl, editUrl }`
5. UI shows success modal with both URLs — edit URL shown once with copy-to-clipboard; user warned it won't appear again

---

## Tech Stack

| Tool | Why |
|---|---|
| Next.js 16 (App Router, JS) | File-system routing, React Server Components, Route Handlers |
| Tailwind CSS v4 | Utility-first, CSS custom props via `@theme`, v4 `@import "tailwindcss"` syntax |
| Framer Motion | Subtle entrance animations (`fadeInUp`, staggered children, `whileInView`) |
| `mongodb` driver (not Mongoose) | Lighter weight, no ODM overhead, works on Vercel serverless |
| `uuid` | UUID v4 for edit tokens |
| No auth/sessions | Token-based edit pattern — simpler, no DB schema for users needed |

**Key Next.js 16 gotchas:**
- `params` and `searchParams` are **Promises** in dynamic routes and page components — always `await params` before destructuring
- Route Handlers live in `route.js` files; cannot coexist at the same segment as `page.js`
- Use `Response.json(data)` not `NextResponse.json(data)` in Route Handlers (Web standard API)
- `headers()` from `next/headers` is async — `await headers()`

---

## MongoDB Schema

Collection: `portfolios`

```js
{
  _id: ObjectId,
  slug: String,           // unique, URL-safe, checked against reserved blocklist
  editToken: String,      // UUID v4, unique — never exposed on public endpoints
  name: String,           // max 100 chars
  title: String,          // tagline / job title — max 120 chars
  bio: String,            // max 500 chars
  skills: [String],       // max 20 items, each max 50 chars
  projects: [             // max 10 items
    {
      title: String,      // max 100 chars
      description: String, // max 300 chars
      link: String,       // must match /^https?:\/\//i or stored as ""
    }
  ],
  links: {
    github: String,       // validated URL or ""
    twitter: String,
    linkedin: String,
    website: String,
    email: String,        // email, not URL-validated same way
  },
  theme: 'minimal' | 'bold',
  createdAt: Date,
  updatedAt: Date,
}
```

Indexes: unique on `slug`, unique on `editToken`.

---

## Coding Conventions

- **Language:** JavaScript (JS) with JSDoc annotations — no TypeScript
- **File naming:** `kebab-case` for directories and files; PascalCase for React components (`MinimalTheme.jsx`)
- **Path alias:** `@/` maps to `src/` (configured in `jsconfig.json`)
- **Client components:** Must have `'use client'` directive at top — only add it when needed (interactivity, hooks)
- **Server components:** Default — no directive needed. Prefer for data fetching
- **API responses:** Always return `Response.json(...)` with appropriate status codes
- **Error handling:** API routes return `{ error: string }` with appropriate HTTP status; pages show user-friendly error states
- **Styling:** Tailwind utility classes only — no inline styles, no CSS modules. Use `globals.css` for design tokens via `@theme`

---

## Security Rules (must be enforced server-side)

### Reserved Slug Blocklist
The following slugs must never be assigned (checked in both `POST /api/portfolio` AND `GET /api/check-slug`):
`create`, `edit`, `api`, `_next`, `favicon.ico`, `robots.txt`, `sitemap.xml`, `static`, `public`, `admin`, `login`, `signup`, `dashboard`, `assets`

Client-side debounce is not sufficient — the API must enforce this directly.

### URL Sanitization (XSS Prevention)
All link fields (project links, social links) must match `/^https?:\/\//i` before saving. Invalid values are stored as `""`. This prevents `javascript:alert(1)` stored XSS on `/[slug]` portfolio pages.

### Field Length Limits (server-side gate)
Client-side validation is decoration only. Server validates:
- name ≤ 100, title ≤ 120, bio ≤ 500
- skill: each ≤ 50 chars, array ≤ 20 items
- project title ≤ 100, description ≤ 300, link ≤ 500
- projects array ≤ 10 items

### Rate Limiting
`POST /api/portfolio` is protected by an in-memory IP-based rate limiter (5 creations/IP/hour, sliding window). **Known limitation:** in-memory state resets on cold starts and doesn't share across Vercel function instances. For production hardening, replace with Vercel KV or Upstash Redis. This currently stops obvious script-spam but is not bulletproof under distributed load.

---

## Mandatory Attribution (DO NOT REMOVE OR ALTER)

The following must remain on the landing page (`/`) footer at all times:
- A button labeled **exactly** `Built for Digital Heroes` linking to `https://digitalheroesco.com`
- Name: `Umair Malik`
- Email: `umairmalik0@proton.me`

A smaller `Built for Digital Heroes` button must also appear in the footer of every `/[slug]` portfolio page.

These requirements must not be removed or altered without explicit written instruction from the project owner.

---

## Explicitly Out of Scope (Do Not Add)

- ❌ Authentication or login/signup system
- ❌ Payment or billing of any kind
- ❌ Drag-and-drop portfolio builder
- ❌ Image upload (no file storage configured)
- ❌ Email sending (no email service configured)

This is an intentional MVP scope. Resist the urge to add complexity.

---

## Environment Variables

```
MONGODB_URI=         # MongoDB Atlas connection string
NEXT_PUBLIC_SITE_URL= # Full base URL e.g. https://yourapp.vercel.app
```

See `.env.example` for the full list. Never commit `.env.local`.
