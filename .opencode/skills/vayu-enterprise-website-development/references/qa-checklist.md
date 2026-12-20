# Vayu website release checklist

Copy this into the pull request or release note and tick each item.

## Content

- [ ] Company, product and service names match the approved list.
- [ ] Tagline is exactly “Technology. People. Possibilities.”
- [ ] No invented clients, logos, testimonials, statistics, awards, certifications, addresses or contact details.
- [ ] Capability claims are accurate and use “designed to / supports / can” where appropriate.
- [ ] Legal pages have an update date and have been reviewed by the appropriate owner.
- [ ] Contact channels are configured or intentionally absent.

## Design

- [ ] One visual idea per page; no generic gradient/template feel.
- [ ] Palette tokens used; contrast checked.
- [ ] Typography hierarchy is consistent; no orphan headings.
- [ ] Cards are flat and restrained; no excessive rounding or shadows.
- [ ] Mobile, tablet and wide layouts reviewed at 375 / 768 / 1024 / 1440.
- [ ] No horizontal overflow at 320px or with 400% zoom.
- [ ] Motion is subtle and disabled for reduced motion.

## Accessibility (WCAG 2.2 AA)

- [ ] Skip link, landmarks and one `main` per page.
- [ ] One `h1`; heading order is logical.
- [ ] Full keyboard path through header, dropdowns, mobile menu, forms and footer.
- [ ] Escape closes overlays and focus returns.
- [ ] Focus is visible and not hidden by sticky elements.
- [ ] Text contrast ≥ 4.5:1; large text and controls ≥ 3:1.
- [ ] Labels, instructions, errors and suggestions are programmatically associated.
- [ ] Success and error messages announced.
- [ ] Link text and button names are meaningful.
- [ ] No colour-only meaning.

## SEO

- [ ] Unique title and meta description per page.
- [ ] Canonical URL correct for the deployed origin.
- [ ] Open Graph/Twitter metadata and OG image resolve.
- [ ] Sitemap includes every public route and no API routes.
- [ ] Robots policy is correct.
- [ ] JSON-LD contains only verified facts.
- [ ] Internal links resolve; no orphan pages.
- [ ] 404 returns HTTP 404.

## Performance

- [ ] Production build tested.
- [ ] LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1 target at p75.
- [ ] No unnecessary client components or third-party scripts.
- [ ] Fonts self-hosted through `next/font`.
- [ ] Images optimised or replaced with SVG motifs.
- [ ] Lighthouse has no significant regressions.

## Security

- [ ] No secrets in the repository or client bundle.
- [ ] `.env.example` documents every required variable without values.
- [ ] All input validated server-side.
- [ ] SQL parameterised.
- [ ] Rate limiting, honeypot and origin check active on the public form.
- [ ] IP addresses hashed; no PII in logs.
- [ ] Security headers present.
- [ ] Error responses do not leak internals.
- [ ] Dependencies reviewed and updated.

## Functional

- [ ] Every route 200; deliberate 404 works.
- [ ] Desktop dropdown navigation works with mouse and keyboard.
- [ ] Mobile menu works and closes after navigation.
- [ ] Form client validation shows inline errors and summary.
- [ ] Server validation rejects bad payloads.
- [ ] Valid submission stores a row and shows the reference.
- [ ] Rate limiting returns 429 after the threshold.
- [ ] Honeypot submissions are not stored.
- [ ] Zero console errors.
- [ ] No broken internal or external links.

## Operations

- [ ] `README.md` matches the code.
- [ ] `.env.example` matches the code.
- [ ] Database migration is applied and repeatable.
- [ ] Backup and retention expectations documented.
- [ ] Deployment, rollback and post-deploy smoke test documented.
