# Architecture

## Overview

A content-driven marketing website for Vayu Technologies, built with Next.js App Router. It presents three connected pillars (business services, technology products and learning) and includes a validated enquiry pipeline backed by PostgreSQL.

## Stack

| Layer | Choice | Version in this build |
| --- | --- | --- |
| Framework | Next.js App Router (Turbopack, Cache Components) | 16.5.3 |
| UI | React | 19.3.1 |
| Language | TypeScript (strict) | 5.9 |
| Styling | Tailwind CSS v4 with `@theme` tokens | 4.3.3 |
| Motion | Framer Motion (form feedback only) | 15.0.3 |
| Icons | Lucide React | 1.94 |
| Validation | Zod | 4.6 |
| Database | PostgreSQL via `pg` | pg 8.23 |
| Fonts | Manrope + Inter through `next/font` | – |
| Package manager | pnpm | 11.9 |

## Rendering model

- Cache Components and partial prefetching are enabled (Next.js 16 defaults in this scaffold).
- All 15 public pages are prerendered.
- `/api/enquiries` is a dynamic POST Route Handler.
- Detail pages (`/services/[slug]`, `/products/[slug]`) are generated from typed content with `generateStaticParams`; unknown slugs call `notFound()`.
- No route segment configs conflict with Cache Components (`runtime`, `dynamic`, `dynamicParams`, `revalidate` are intentionally absent).
- Clock reads during render are avoided; the footer year is a build-time constant and the form timestamp is set in an input event.

## Directory structure

```
.
├── compose.yaml                  PostgreSQL for local development
├── db/migrations/                SQL migrations
├── docs/                         Research, brand, architecture, sitemap, testing, deployment
├── scripts/
│   ├── migrate.mjs               Idempotent migration runner
│   ├── check-routes.mjs          Crawls sitemap routes and internal links
│   └── qa-browser.mjs            Playwright/Chrome visual + functional QA
├── src/
│   ├── app/
│   │   ├── layout.tsx            Fonts, metadata, header/footer, skip link
│   │   ├── page.tsx              Home
│   │   ├── about/page.tsx
│   │   ├── services/
│   │   │   ├── page.tsx          Services hub
│   │   │   └── [slug]/page.tsx   Service detail
│   │   ├── products/
│   │   │   ├── page.tsx          Products hub
│   │   │   └── [slug]/page.tsx   Product detail
│   │   ├── contact/page.tsx      Enquiry page
│   │   ├── privacy/page.tsx
│   │   ├── terms/page.tsx
│   │   ├── not-found.tsx
│   │   ├── sitemap.ts
│   │   ├── robots.ts
│   │   ├── icon.tsx
│   │   ├── opengraph-image.tsx
│   │   ├── globals.css
│   │   └── api/enquiries/route.ts
│   ├── components/
│   │   ├── brand/               Logo, wind lines, product motifs
│   │   ├── forms/               Enquiry form (client)
│   │   ├── layout/              Header (client), Footer
│   │   ├── marketing/           Cards, hero, CTA, FAQ, process, capability grid
│   │   ├── pages/               Service/product/legal templates
│   │   └── ui/                  Container, Section, ButtonLink, Eyebrow, SectionHeading, Breadcrumbs
│   ├── config/                  Site metadata/contact + navigation
│   ├── content/                 Types, services, products
│   └── lib/                     Database, enquiries, rate limit, SEO, validation, utils
├── .opencode/skills/            Reusable project skill
├── next.config.ts               Security headers, Cache Components
└── package.json
```

## Component layers

1. **`ui/`** – brand-agnostic primitives (container, section, button, eyebrow, breadcrumbs).
2. **`brand/`** – identity and motifs.
3. **`marketing/`** – composed marketing blocks used across pages.
4. **`pages/`** – templates for repeated page types (service, product, legal).
5. **`layout/`** – global shell.
6. **`app/`** – routing, metadata and page composition only.

Server Components are the default. Client Components are limited to the header (menus), the enquiry form and the small Framer Motion feedback transitions.

## Content model

`src/content/types.ts` defines `Service` and `Product`. Content files export typed arrays and lookup helpers. The same objects drive:

- hub cards,
- detail pages,
- related links,
- metadata.

To add a service: add an object to `services`, create/update navigation, and the `[slug]` route, sitemap and related links pick it up (the sitemap route list is explicit and must be updated).

## Enquiry request flow

1. The client form (`enquiry-form.tsx`) does a first-pass Zod validation and shows inline errors.
2. It POSTs JSON to `/api/enquiries`.
3. The route checks same-origin, content type and body size.
4. Zod validates again on the server.
5. Honeypot and time-trap checks run.
6. A salted SHA-256 IP hash is used as a rate-limit key.
7. PostgreSQL increments a fixed-window counter (8 attempts / 10 minutes).
8. A parameterised `INSERT` stores the enquiry and returns a reference.
9. The API returns `201 { ok: true, reference }`; the UI announces success and shows the reference.

## Database schema

`db/migrations/001_create_enquiries.sql`

**`enquiries`**

| Column | Type | Notes |
| --- | --- | --- |
| `id` | uuid PK | `gen_random_uuid()` |
| `reference` | text unique | `VY-XXXXXXXX` |
| `name` | text | 2–120 chars |
| `email` | text | ≤254 chars |
| `company` | text nullable | |
| `phone` | text nullable | |
| `interest` | text | chosen area |
| `message` | text | 20–4000 chars |
| `consent` | boolean | true for stored enquiries |
| `status` | text | new / in_review / responded / closed / spam |
| `source` | text | default `website` |
| `ip_hash` | text | salted hash; never the raw IP |
| `user_agent` | text | truncated to 500 chars |
| `created_at` | timestamptz | default now |

Indexes: `created_at desc`, `lower(email)`.

**`rate_limits`**

| Column | Type | Notes |
| --- | --- | --- |
| `key` | text | hashed IP |
| `window_start` | timestamptz | fixed 10-minute window |
| `count` | integer | attempts in the window |

Primary key `(key, window_start)`; index on `window_start` for pruning.

**`schema_migrations`** is created by the migration runner and records applied files.

## API contract

`POST /api/enquiries`

Request (`application/json`):

```json
{
  "name": "Asha Rao",
  "email": "asha@example.com",
  "company": "Example Foods",
  "phone": "+91 98765 43210",
  "interest": "Technology training",
  "message": "I would like to understand the full-stack program.",
  "consent": true,
  "website": "",
  "startedAt": 1766239200000
}
```

Responses:

| Status | Meaning | Body |
| --- | --- | --- |
| 201 | Stored | `{ ok: true, reference: "VY-XXXXXXXX" }` |
| 202 | Honeypot acknowledged, not stored | `{ ok: true }` |
| 400 | Malformed JSON / unreadable body | `{ ok: false, message }` |
| 403 | Cross-origin request | `{ ok: false, message }` |
| 413 | Body over 16 KB | `{ ok: false, message }` |
| 415 | Not JSON | `{ ok: false, message }` |
| 422 | Validation error or submitted too quickly | `{ ok: false, message, fieldErrors? }` |
| 429 | Rate limited | `{ ok: false, message }` + `Retry-After` |
| 500 | Storage failure | `{ ok: false, message }` |

All responses use `Cache-Control: no-store`.

## Security controls

- Server-side Zod validation with bounded lengths.
- Parameterised SQL only.
- Same-origin check on `Origin` vs `Host` (requests without `Origin`, such as curl, are still validated).
- JSON content type and 16 KB body cap.
- Postgres-backed rate limiting, so it holds across instances.
- Honeypot and minimum-fill-time trap.
- IPs are hashed with `IP_HASH_SALT`; raw IPs are not stored.
- Generic client error messages; server logs contain only the error message, never the payload.
- `server-only` guards on database modules.
- CSP, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, HSTS in production.
- Secrets only in server environment variables; `.env*` is git-ignored.

## SEO implementation

- Root metadata: `metadataBase`, title template, description, Open Graph and Twitter defaults.
- `createMetadata()` for per-page title, description, canonical, OG/Twitter.
- `sitemap.ts`, `robots.ts`, `icon.tsx`, `opengraph-image.tsx`.
- One `h1` per page, semantic sections, descriptive links.
- JSON-LD on the home page limited to Organization and WebSite with verified facts.

## Environment variables

| Name | Required | Exposure | Purpose |
| --- | --- | --- | --- |
| `DATABASE_URL` | Yes (for the form) | Server | PostgreSQL connection |
| `DATABASE_SSL` | No | Server | `true` for SSL-required databases |
| `IP_HASH_SALT` | Yes in production | Server | Salt for IP hashing |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Public | Canonical origin |
| `NEXT_PUBLIC_CONTACT_EMAIL` | No | Public | Published only when real |
| `NEXT_PUBLIC_CONTACT_PHONE` | No | Public | Published only when real |
| `NEXT_PUBLIC_CONTACT_ADDRESS` | No | Public | Published only when real |

## Extension guide

- **New service/product:** add a content object, update navigation, add the route to `sitemap.ts`, add related links.
- **Email notification:** add a server-side provider call after the insert, behind an env flag; never block the success response on a slow provider without a queue.
- **Admin view:** build a separate authenticated area with a proper auth provider, role checks and audit logging. Do not expose the enquiries table through a public route.
- **Localisation:** move copy into locale dictionaries and add a locale segment; keep one canonical per locale.

## Known trade-offs

- CSP allows inline scripts/styles because Next.js injects inline bootstrap/style content without a nonce. A nonce-based CSP would require a proxy and dynamic rendering; revisit if the threat model changes.
- No email notification is sent on enquiry; the database is the system of record.
- No admin UI is included.
- Contact details are unset until real values are supplied.
- Legal text is a baseline and needs review by counsel.
- Rate-limit rows need periodic pruning (for example a daily job deleting rows older than one day).
