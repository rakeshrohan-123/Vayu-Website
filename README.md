# Vayu Technologies Website

The corporate website for **Vayu Technologies Private Limited** — a technology and services company connecting business services, applied AI products and practical learning.

> Technology. People. Possibilities.

Built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Framer Motion, Lucide, PostgreSQL, Zod and `pg`.

## What is included

- 15 public pages: home, about, services hub, five service pages, products hub, three product pages, contact, privacy and terms.
- Responsive header with accessible dropdowns, a mobile accordion menu and a persistent **Let's Talk** CTA.
- Brand-driven design system: Manrope + Inter, navy/blue palette, custom SVG motifs, no stock photos.
- Enquiry form with client and server validation, loading/success/error states, accessible error summary and reference number.
- PostgreSQL storage, a Postgres-backed rate limit, honeypot, time trap, same-origin check, body limits and salted IP hashing.
- SEO: per-page metadata, canonical URLs, sitemap, robots, generated icon and Open Graph image, Organization/WebSite JSON-LD.
- Security headers and a documented CSP.
- Unit tests, route crawl, browser QA across three viewports, and a reusable project skill.
- Full documentation: research, brand, sitemap, architecture, testing and deployment.

## Stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 16 App Router (Cache Components) |
| UI | React 19 |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS 4 |
| Motion | Framer Motion (form feedback) |
| Icons | Lucide React |
| Validation | Zod 4 |
| Database | PostgreSQL with `pg` |
| Fonts | Manrope + Inter via `next/font` |
| Tests | Vitest, Playwright core + Chrome |

## Quick start

```bash
pnpm install
cp .env.example .env.local
# edit .env.local: DATABASE_URL, IP_HASH_SALT, NEXT_PUBLIC_SITE_URL

pnpm db:up        # optional local PostgreSQL (Docker, port 55432)
pnpm db:migrate
pnpm dev          # http://localhost:3000
```

Production build:

```bash
pnpm build
pnpm start
```

## Environment variables

See `.env.example`. The essentials:

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | PostgreSQL connection string (server only) |
| `DATABASE_SSL` | `true` when the database requires SSL |
| `IP_HASH_SALT` | Secret salt for hashing IPs (`openssl rand -hex 32`) |
| `NEXT_PUBLIC_SITE_URL` | Canonical site origin |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Optional real contact email |
| `NEXT_PUBLIC_CONTACT_PHONE` | Optional real contact phone |
| `NEXT_PUBLIC_CONTACT_ADDRESS` | Optional real contact address |

Contact fields are empty by default and are hidden until real values are supplied. Nothing is invented.

## Scripts

| Script | Description |
| --- | --- |
| `pnpm dev` | Development server |
| `pnpm build` | Production build |
| `pnpm start` | Serve the production build |
| `pnpm lint` | ESLint |
| `pnpm typecheck` | TypeScript, no emit |
| `pnpm test` | Vitest unit tests |
| `pnpm test:watch` | Vitest in watch mode |
| `pnpm db:up` / `pnpm db:down` | Local PostgreSQL via Docker Compose |
| `pnpm db:migrate` | Apply SQL migrations |
| `pnpm qa:routes` | Crawl sitemap routes and internal links |
| `pnpm qa:browser` | Responsive screenshots + functional browser QA |

`qa:browser` needs a running production server and Google Chrome. Set `CHROME_PATH` if it is not in `/Applications`.

## Routes

```
/                                            Home
/about                                       About
/services                                    Services hub
/services/bookkeeping-accounting-support      Business service
/services/telecalling-bpo                    Business service
/services/technology-training                Learning
/services/corporate-workshops                Learning
/services/career-mentorship                  Learning
/products                                    Products hub
/products/vayu-bfsi-agent-platform           Product
/products/vayu-voice-ai                      Product
/products/vayu-learning                      Product
/contact                                     Contact + enquiry form
/privacy                                     Privacy policy
/terms                                       Terms & conditions
/api/enquiries                               POST endpoint (not a page)
```

## Project structure

```
src/
  app/          routes, metadata files, enquiry API
  components/   brand, forms, layout, marketing, pages, ui
  config/       site metadata/contact + navigation
  content/      typed services and products
  lib/          db, enquiries, rate limit, SEO, validation, utils
db/migrations/  SQL
scripts/        migration + QA scripts
docs/           research, brand, sitemap, architecture, testing, deployment
.opencode/      reusable project skill
```

## Documentation

- [Research report](docs/research.md) with sources
- [Brand and design system](docs/brand-guidelines.md)
- [Sitemap](docs/sitemap.md)
- [Architecture](docs/architecture.md)
- [Testing and QA](docs/testing.md)
- [Deployment](docs/deployment.md)

## Reusable skill

`vayu-enterprise-website-development` lives at:

```
.opencode/skills/vayu-enterprise-website-development/
├── SKILL.md
└── references/qa-checklist.md
```

It captures the Vayu brand standards, design system, component conventions, accessibility, SEO, performance, security, testing and release checklist. To make it available across projects, copy the directory to `~/.config/opencode/skills/`.

## Content and asset notes

- No company achievements, clients, testimonials, certifications, statistics or contact details were invented.
- The logo is a provisional original implementation. Replace it with Vayu's approved identity if one exists.
- The privacy policy and terms are a careful baseline, not legal advice; have them reviewed by the responsible owner or counsel.
- Product copy describes the capabilities provided in the brief. Product-specific security, regulatory and commercial terms should be documented before customer use.

## Repository

https://github.com/rakeshrohan-123/Vayu-Website.git

## Ownership

Proprietary. © Vayu Technologies Private Limited. All rights reserved.
