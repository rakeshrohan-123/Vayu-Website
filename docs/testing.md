# Testing and QA

## Strategy

Four layers, from cheapest to most realistic:

1. **Static checks** – TypeScript, ESLint.
2. **Unit tests** – shared validation logic with Vitest.
3. **Production build** – proves every route compiles and prerenders.
4. **Running-system checks** – route crawl, API tests, database verification, and Playwright/Chrome QA across viewports and user flows.

## Commands

```bash
pnpm typecheck
pnpm lint
pnpm test
pnpm build
pnpm db:migrate          # requires DATABASE_URL
pnpm start              # serve the production build
pnpm qa:routes          # crawl sitemap routes and internal links
pnpm qa:browser         # responsive screenshots + functional flows (Chrome required)
```

`qa:browser` uses the locally installed Google Chrome through `playwright-core`. Set `CHROME_PATH` if Chrome lives elsewhere. Screenshots are written to `qa/screenshots/` and are not committed.

## Results in this build

| Check | Result |
| --- | --- |
| `pnpm typecheck` | Pass |
| `pnpm lint` | Pass (0 errors, 0 warnings) |
| `pnpm test` | 9/9 unit tests pass |
| `pnpm build` | Pass; all 15 public routes prerender (25 route entries including metadata routes and dynamic templates) |
| Route crawl (`qa:routes`) | 15 pages checked; all routes and internal links resolve; title, description and one `h1` on each |
| Browser QA (`qa:browser`) | 24 page captures (8 routes × 3 viewports); no horizontal overflow; no console errors |
| Desktop dropdown navigation | Pass |
| Mobile menu navigation | Pass |
| Form client validation | Pass |
| Form server submission + success state | Pass |
| 404 status and content | Pass |

### Responsive coverage

Viewports: **375×812**, **768×1024**, **1440×900**.

Routes captured: home, about, services hub, service detail, products hub, product detail, contact, privacy. Every capture was checked for:

- horizontal overflow (`scrollWidth > clientWidth`),
- exactly one `h1`,
- title and meta description presence.

Sampled screenshots were reviewed visually. One real bug was found this way: the header CTA used conflicting `hidden`/`inline-flex` utilities and appeared on mobile. It was fixed by wrapping the CTA in a `hidden sm:block` container. A full-page capture also showed scroll-reveal content hidden; the reveal wrappers were removed from primary content so nothing depends on animation to become visible.

### API test matrix

Tested against the production server with `curl`:

| Case | Expected | Observed |
| --- | --- | --- |
| Valid enquiry | 201 + reference, row stored | 201, `VY-8A14E8BE`, row present |
| Invalid fields (short name/message, bad email, no consent) | 422 + field errors | 422 with four field messages |
| Honeypot filled | 202, nothing stored | 202, no row |
| Cross-origin `Origin` header | 403 | 403 |
| `text/plain` content type | 415 | 415 |
| 20 KB body | 413 | 413 |
| Malformed JSON | 400 | 400 |
| Same hashed IP, 9 attempts | 8 accepted, then 429 | `201 ×8`, then 429 |

The stored row was verified directly in PostgreSQL, and all QA rows and rate-limit counters were deleted afterwards.

### Accessibility and SEO audit

Lighthouse (in-app Chromium, home page): **Accessibility 100, Best Practices 100, SEO 100**, with no failed audits. An earlier run flagged `label-content-name-mismatch` on the header logo link; the redundant `aria-label` was removed so the accessible name now comes from the visible VAYU TECHNOLOGIES wordmark.

Automated audits do not replace manual testing. The implementation includes:

- skip link and landmarks,
- one `h1` and logical headings,
- keyboard-operable dropdowns and mobile navigation with Escape handling,
- visible focus styles,
- labelled form controls with `aria-invalid`, `aria-describedby` and an error summary,
- status and alert regions for form feedback,
- reduced-motion support,
- contrast-checked colour tokens.

## Known gaps

- No screen-reader session (VoiceOver/NVDA) has been performed.
- Browser QA runs in Chrome only; Safari and Firefox were not automated.
- Lighthouse covered the home page, not every route.
- No load or penetration testing.
- No automated axe suite in CI; `qa:browser` and Lighthouse are the current automated gates.

These should be closed before a high-stakes launch, alongside a legal review of the privacy and terms pages.

## Reproducing the QA

```bash
# 1. Install and configure
pnpm install
cp .env.example .env.local        # set DATABASE_URL and IP_HASH_SALT
pnpm db:up                       # optional local PostgreSQL
pnpm db:migrate

# 2. Static and unit checks
pnpm typecheck && pnpm lint && pnpm test

# 3. Production build and server
pnpm build
pnpm start

# 4. In another terminal
pnpm qa:routes
pnpm qa:browser
```
