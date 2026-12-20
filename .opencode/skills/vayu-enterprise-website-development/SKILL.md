---
name: Vayu Enterprise Website Development
description: Build, review and maintain Vayu Technologies enterprise websites with the Vayu brand system, Next.js App Router, Tailwind CSS, accessibility (WCAG 2.2 AA), SEO, performance, security and release QA. Use for Vayu corporate sites, product pages, service pages, learning pages, design-system work and pre-launch reviews.
---

# Vayu Enterprise Website Development

A practical standard for anyone designing or building a Vayu Technologies web property. It is written for an AI coding agent but should be readable by a human developer or designer.

## 1. When this skill applies

Use it for:

- new Vayu marketing sites, microsites and landing pages;
- pages for business services, technology products or learning programs;
- design-system and component work;
- accessibility, SEO, performance or security reviews of a Vayu site;
- pre-release QA.

For a specific project, read the repository's `docs/` folder first. This skill defines defaults; the project documentation records decisions.

## 2. Non-negotiables

1. **Never invent facts.** Do not fabricate achievements, clients, logos, testimonials, certifications, awards, metrics, founding dates, team biographies, addresses, phone numbers or email addresses. If a fact is missing, omit it or use a clearly documented placeholder.
2. **Use the real identity.** Full legal name: `Vayu Technologies Private Limited`. Short name: `Vayu Technologies` or `Vayu`.
3. **Use the tagline exactly:** `Technology. People. Possibilities.` Keep the periods.
4. **Represent the three pillars:** Business Services, Technology Products, Learning. They are connected, not separate brands.
5. **Use the exact product names:** `Vayu BFSI Agent Platform`, `Vayu Voice.ai` (lowercase “ai”), `Vayu Learning`.
6. **Meet WCAG 2.2 AA, not just “looks accessible”.** See section 9.
7. **Validate every input on the server.** Client validation is a convenience, never a control.
8. **Keep secrets out of client code.** Only `NEXT_PUBLIC_*` values may reach the browser, and never as secrets.

## 3. Brand foundations

### Positioning

Vayu Technologies combines operational business services, applied AI products and practical learning. The through-line is care for process and respect for the people doing the work.

### Personality

- **Clear** before clever.
- **Calm** and confident; no hype.
- **Practical**: specific verbs, real constraints.
- **Warm**, not corporate-cold.
- **Honest** about what is known and unknown.

### Voice

Write like an experienced operator explaining something important to a peer.

- Prefer short sentences and concrete nouns.
- Explain the value, then stop.
- Say “we” for Vayu, “you” for the reader.
- Use “designed to”, “supports”, “can cover” for capabilities that are not guarantees.
- Avoid: “revolutionary”, “cutting-edge”, “world-class”, “game-changing”, “unlock”, “seamless”, “10x”, “disrupt”, “next-generation” and empty superlatives.
- Do not claim social proof that does not exist.

### Visual idea

**Editorial enterprise.** Generous white space, navy typography, restrained blue accents, thin rules, flat surfaces and one dark section for contrast. The wind motif (“Vayu”) is expressed as line and movement, not literal clouds or feathers.

Avoid: generic AI gradient blobs, glassmorphism everywhere, oversized rounded cards, random 3D illustrations, stock photography of handshakes, decorative animation, fake dashboards or invented statistics.

## 4. Design system

### Colour tokens

| Token | Hex | Use |
| --- | --- | --- |
| `navy` | `#142B49` | Headings, footer, dark panels |
| `navy-deep` | `#0D1E33` | Rare deep contrast, graphic detail |
| `blue` | `#2878D0` | Brand accent, large display text, decorative lines and icons (4.48:1 on white) |
| `blue-ink` | `#1F66B4` | Small text links, eyebrows, primary buttons (5.8:1 on white) |
| `blue-soft` | `#EAF2FB` | Icon wells, quiet highlights |
| `green` | `#20A68A` | Decorative accents and dots only (3.05:1 on white) |
| `green-ink` | `#147A66` | Small icons on green-soft (4.7:1) |
| `green-soft` | `#E8F6F2` | Success and check backgrounds |
| `ink` | `#253449` | Body text (12.6:1 on white) |
| `muted` | `#5F6E82` | Secondary text (5.2:1 white, 4.8:1 mist) |
| `line` | `#E5EAF0` | Dividers and card borders only |
| `control` | `#7C8BA1` | Form control borders (3.46:1 on white) |
| `mist` | `#F4F6F9` | Alternate section background |
| `paper` | `#FFFFFF` | Primary background |

Rules:

- `#2878D0` is **not** sufficient for normal-size text on white. Use `blue-ink` for text and primary button fills. Keep `blue` for large display text (≥24px regular or ≥18.66px bold), icons and decoration.
- Do not use `green` for small text.
- Never use `line` as the only boundary of a form control; use `control`.
- Suggested balance: white 65–75%, mist 10–15%, navy 10–15%, blue ≤5%, green ≤2%.

### Typography

- Headings: **Manrope** (600–800).
- Body: **Inter** (400–600).
- Load through `next/font/google` with `display: swap`, CSS variables and Latin subset. Do not add a third family without a reason.

Approximate scale (responsive):

| Role | Size | Notes |
| --- | --- | --- |
| Display | 56–76px | Hero only, tight tracking (−0.03 to −0.04em), line-height ~1.02–1.08 |
| H1 | 40–58px | One per page |
| H2 | 30–44px | Section headings |
| H3 | 20–26px | Card and block titles |
| Body large | 18px / 1.75 | Page lede |
| Body | 16px / 1.7 | Default |
| Small | 14px / 1.6 | Card copy, helper text |
| Eyebrow | 11–12px | Uppercase, 0.18–0.22em tracking, semibold |

Keep body line length around 65–75 characters. Use `text-wrap: balance` for headings and `pretty` for paragraphs.

### Layout

- Max content width: 1216px (`max-w-[76rem]`).
- Page padding: 20px mobile, 24px small, 32px large.
- 12-column mental model; common splits 7/5, 8/4, 2/3 + 1/3.
- 8px spacing base. Section padding 64px mobile / 96px desktop.
- Grid gaps 20–24px for cards, 40–64px for editorial splits.
- Breakpoints: mobile < 640, tablet 640–1023, desktop ≥ 1024, wide ≥ 1280.
- Content must reflow at 320px and 400% zoom without loss.

### Surfaces

- Borders: 1px `line`.
- Radius: 6px for buttons/inputs, 8–12px for cards, 12px for the CTA panel. Avoid pills except tags and small badges.
- Shadow: one soft token (`shadow-card`) for floating panels and forms. Most cards rely on borders, not shadows.
- No dark mode unless explicitly requested. The brand is light-first.

### Motion

- 150–300ms for UI, 400–600ms for deliberate entrance.
- Animate `transform` and `opacity`; avoid layout properties.
- Respect `prefers-reduced-motion` through CSS and `useReducedMotion`.
- Never hide primary content behind scroll-triggered animation. If JS fails, content must still be visible.
- Use Framer Motion for interactive flows (form feedback, menus), not as decoration on every section.

### Iconography and motifs

- Lucide icons, stroke 1.5–1.75, sizes 16/20/24.
- Decorative icons: `aria-hidden="true"`. Meaningful icon-only controls: accessible label.
- Wind lines, agent networks, voice waveforms and learning paths are drawn as simple SVG motifs. They should explain structure, not pretend to be a screenshot.
- No emoji in production UI.

## 5. Information architecture

Primary navigation:

- Home
- About
- Services → Bookkeeping & Accounting Support, Telecalling & BPO, Technology Training, Corporate Workshops, Career Mentorship
- Products → Vayu BFSI Agent Platform, Vayu Voice.ai, Vayu Learning
- Contact
- Persistent CTA: **Let's Talk**

Required routes:

```
/
/about
/services
/services/bookkeeping-accounting-support
/services/telecalling-bpo
/services/technology-training
/services/corporate-workshops
/services/career-mentorship
/products
/products/vayu-bfsi-agent-platform
/products/vayu-voice-ai
/products/vayu-learning
/contact
/privacy
/terms
```

Page patterns:

- **Home**: hero, pillars, products, learning, how we work, CTA.
- **Hub**: hero, grouped cards, engagement notes, CTA.
- **Detail**: breadcrumbs, hero with CTA, overview, capabilities, deliverables/models, audiences, process, FAQ, related, CTA.
- **Contact**: intro and expectations, accessible form, short FAQ.
- **Legal**: dated policy with section navigation and readable measure.
- **404**: branded, helpful links.

Every page: exactly one `h1`, a descriptive title and meta description, breadcrumbs on inner pages, a route to Contact.

## 6. Component standards

- **Header**: sticky, 80px, logo link, desktop disclosure dropdowns, pinned CTA, mobile accordion. Dropdown trigger is a `button` with `aria-expanded` and `aria-controls`; Escape closes and returns focus; outside click closes; keyboard access is equal to pointer access. Never hover-only.
- **Logo lockup**: V mark + `VAYU` wordmark + `TECHNOLOGIES` descriptor. Light variant on navy.
- **PageHero**: breadcrumbs, eyebrow, h1, lede, actions, optional aside.
- **SectionHeading**: eyebrow, h2, optional description, left or centre alignment.
- **Cards**: flat, border-first, title, short description, one clear link. Do not nest interactive elements.
- **Product card**: motif, category, product name, summary, link. Dark variant on navy.
- **CTA band**: navy panel, short headline, one primary and one secondary action.
- **FAQ**: native `details`/`summary`, plus icon rotates, answer stays in the reading order.
- **Process**: ordered list with numbers and explanatory copy, not a carousel.
- **Form**: visible label for every field, required markers plus explanation, autocomplete, inline error tied with `aria-describedby`, `aria-invalid`, error summary with anchor links, focus moved to the summary or success message, persistent loading/success/error states, honeypot, no inaccessible CAPTCHA.

## 7. Technical baseline

Preferred stack:

- Next.js App Router + React + TypeScript (strict)
- Tailwind CSS v4 with `@theme` tokens
- Framer Motion only where it adds value
- Lucide React
- PostgreSQL (`pg` or a query builder)
- Zod validation
- Server Actions or secure Route Handlers

Project structure:

```
src/
  app/                 routes, API, metadata files
  components/
    brand/             logo, motifs
    forms/             client forms
    layout/            header, footer
    marketing/         reusable page sections
    pages/             detail templates
    ui/                primitives
  config/              site + navigation
  content/             typed content model and copy
  lib/                 db, seo, validation, rate limiting, utils
db/migrations/         SQL migrations
scripts/               migrate + QA scripts
docs/                  project documentation
.opencode/skills/      project skills
```

Conventions:

- Server Components by default. Add `"use client"` only at the smallest interactive boundary.
- Typed content objects drive hub and detail pages; detail routes use `generateStaticParams` and `notFound()` for unknown slugs.
- Metadata is exported from Server Components via the shared `createMetadata` helper.
- Database access lives in a `server-only` data access layer. Never import it into a client component.
- Environment variables are read on the server. `NEXT_PUBLIC_*` only for non-secret values.

If Cache Components is enabled: do not use incompatible route configs (`runtime`, `dynamic`, `dynamicParams`, `revalidate`, `fetchCache`). Do not read `new Date()` or `Date.now()` during prerender; move clock reads into event handlers, effects or build-time constants.

## 8. Coding standards

- TypeScript strict. No `any`, no unchecked casts, no non-null assertions without a comment explaining the invariant.
- Named exports for components; pages and layouts may be default exports.
- Files kebab-case; components PascalCase; hooks `use-*`.
- Use the `@/` alias.
- Keep components small and composable. Prefer configuration props over near-duplicate components.
- Tailwind: use design tokens (`bg-navy`, `text-muted`) rather than arbitrary hex values. Use the `cn` helper for conditional classes. Do not put conflicting display utilities in one class list (`hidden` plus `inline-flex`); wrap the element instead.
- Comments explain **why**, not what.
- Delete dead code and unused dependencies.
- Errors: user-facing messages stay generic; server logs contain no PII, secrets or full request bodies.
- SQL: always parameterised. Never interpolate user input.

## 9. Accessibility standard (WCAG 2.2 AA)

Required in every build:

- One `main` landmark, `header`, `nav` with labels, `footer`; skip link first in tab order.
- Logical heading order; one `h1`.
- Visible focus indicator on every interactive element, with sufficient contrast and not obscured by sticky UI.
- Everything operable by keyboard: dropdowns, mobile menu, accordions, form, dialogs.
- No keyboard traps. Escape closes overlays and restores focus.
- Target size at least 24×24 CSS px (aim for 44×44).
- Text contrast ≥ 4.5:1; large text ≥ 3:1; UI components and meaningful graphics ≥ 3:1.
- Do not rely on colour alone for meaning.
- Forms: labels, instructions, error identification in text, suggestions, `aria-describedby`, no redundant entry.
- Links describe their destination; icon-only buttons have a name.
- Content reflows at 320px and at 400% zoom; no horizontal scrolling for normal content.
- Motion respects `prefers-reduced-motion`; nothing flashes more than three times.
- `lang` set on the document; meaningful page titles.
- Status messages (`role="status"` / `aria-live`) for form success and errors.
- No autoplay audio/video.

Verify with keyboard-only use, Lighthouse/axe, and (for releases) a screen reader spot check.

## 10. SEO standard

- Per-page title (50–60 chars target) and meta description (140–160 chars target).
- One descriptive `h1` that matches the page topic; consistent heading hierarchy.
- Canonical URL for every indexable page via `metadataBase` + `alternates.canonical`.
- Open Graph and Twitter card metadata, plus a generated OG image.
- `sitemap.xml` and `robots.txt` generated from the route list; sitemap excludes API routes.
- Friendly 404 with HTTP 404 status.
- Descriptive internal links and anchor text; no orphan pages.
- Images: meaningful `alt`, decorative images empty alt or `aria-hidden`.
- JSON-LD only for verified facts. Organization/WebSite are safe; do not add reviews, ratings, addresses or awards that do not exist.
- Avoid keyword stuffing. Write for people first.

## 11. Performance standard

- Static rendering for marketing pages; dynamic only where needed.
- Server Components by default and small client bundles.
- `next/font` self-hosting; no external font requests.
- SVG motifs instead of large images; if photos are added, use `next/image`, correct sizes and modern formats.
- No heavy carousel, 3D or animation library on the critical path.
- Keep third-party scripts to zero unless approved.
- Core Web Vitals targets at p75: LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1.
- Lighthouse on representative pages: aim for 95+ on Performance, Accessibility, Best Practices and SEO, with no layout-shift or contrast regressions.
- Test the production build, not only dev.

## 12. Security standard

- OWASP Top 10 as baseline.
- Validate and bound all input server-side (Zod). Enforce content type, body size and allowed fields.
- Parameterised SQL only. Least-privilege database credentials.
- Rate-limit writable endpoints. Add a honeypot and origin check for public forms.
- Hash IP addresses with a secret salt if they must be processed; do not store raw IPs.
- No secrets in the client bundle, repository or logs. `.env*` is git-ignored; `.env.example` documents names only.
- Generic error responses; detailed logs server-side.
- Security headers: CSP, `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`/frame-ancestors, `Permissions-Policy`, HSTS in production.
- HTTPS in production. Keep dependencies updated and review the lockfile.
- Separate legal pages are not a substitute for counsel; flag them for review.

## 13. Testing and quality

Minimum before calling a site done:

```bash
pnpm typecheck
pnpm lint
pnpm test
pnpm build
pnpm db:migrate         # with a configured database
pnpm qa:routes         # against the production server
pnpm qa:browser        # against the production server, Chrome installed
```

`qa:routes` crawls every sitemap route and internal link, checking status and metadata. `qa:browser` captures 375 / 768 / 1440 screenshots, checks horizontal overflow, h1 counts, dropdown/mobile navigation, form validation/submission and 404 handling.

Also review:

- every route with the production server running;
- mobile, tablet and desktop screenshots;
- keyboard tab order and Escape behaviour;
- reduced-motion mode;
- form validation, success and error states, and the database row;
- console errors (zero expected);
- broken links;
- heading structure, titles and descriptions;
- Lighthouse accessibility/SEO/best-practices;
- the actual content for invented facts.

Use `references/qa-checklist.md` as the release gate.

## 14. Definition of done

- All required routes exist and return 200; 404 returns 404.
- Content is complete, accurate and free of invented claims.
- The brand system is applied consistently.
- WCAG 2.2 AA checks pass; keyboard use works end to end.
- Typecheck, lint, tests and production build pass.
- The enquiry form validates, stores and reports success; abuse protections are active.
- Metadata, sitemap, robots and OG images are present.
- No secrets, no console errors, no broken links, no layout overflow at 375/768/1440.
- README, `.env.example` and operational docs are accurate.
- Deployment notes cover database migrations, environment variables and rollback.

## 15. References

Official standards and documentation:

- WCAG 2.2: https://www.w3.org/TR/WCAG22/
- WCAG Quick Reference: https://www.w3.org/WAI/WCAG22/quickref/
- OWASP Top 10: https://owasp.org/Top10/
- Google Search Essentials: https://developers.google.com/search/docs/essentials
- Web Vitals: https://web.dev/articles/vitals
- Next.js documentation: https://nextjs.org/docs
- Tailwind CSS documentation: https://tailwindcss.com/docs
- React documentation: https://react.dev
- Zod: https://zod.dev
- Lucide: https://lucide.dev

Project references:

- `docs/research.md` – research findings and sources
- `docs/brand-guidelines.md` – applied brand system
- `docs/architecture.md` – implementation and data model
- `docs/sitemap.md` – route and navigation map
- `docs/testing.md` – QA evidence
- `docs/deployment.md` – environments and release steps
