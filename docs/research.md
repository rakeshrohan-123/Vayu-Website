# Research report

## Purpose

Before building the Vayu Technologies website, I reviewed current enterprise web design guidance and the official documentation behind the chosen stack. The goal was not to copy a style, but to identify what consistently helps enterprise visitors understand a company, trust it and take a next step.

This was a desk review: public articles and official documentation. It did not include interviews with Vayu customers, analytics, or usability testing with real visitors.

## What was reviewed

**Enterprise and B2B design**

- Consulting and professional-services website examples and critiques.
- B2B landing-page and enterprise design trend guidance for 2026.
- Material on design systems, accessibility, performance-first design and editorial typography.

**Engineering standards**

- Next.js App Router documentation: project structure, metadata and OG images, route handlers, data security.
- Tailwind CSS utility and theming documentation.
- W3C WCAG 2.2 and the WCAG quick reference.
- OWASP Top 10.
- Google Search Essentials.
- web.dev Core Web Vitals.
- OpenCode skills documentation.

## Findings

### 1. Enterprise navigation rewards restraint

The strongest consulting and enterprise sites reviewed keep the top-level menu short, use plain labels and keep a contact action visible. Slalom's navigation, for example, pairs six plain labels with a persistent “Let's talk” button. Dropdowns exist for depth, but the top level stays readable.

**Applied:** five top-level items (Home, About, Services, Products, Contact) plus a persistent **Let's Talk** CTA. Services and Products use accessible disclosure dropdowns rather than hover-only menus.

### 2. Editorial typography and white space signal confidence

2026 enterprise guidance repeatedly favours purposeful white space, a strong type hierarchy and fewer decorative effects. Editorial layouts read as more credible than generic hero-plus-stock-photo templates. Oversized headings, narrow reading measures and thin rules do more work than gradients and 3D decoration.

**Applied:** Manrope display type, Inter body copy, a 1216px content measure, generous section rhythm, hairline rules and flat bordered cards. One dark section provides contrast; there are no gradient blobs or stock photos.

### 3. Trust comes from specificity, not decoration

The design research consistently ties conversion to clarity: what the company does, who it is for and what happens next. Social proof helps only when it is real. Vayu has not supplied clients, logos, testimonials or metrics, so none were invented.

**Applied:** copy is capability-led and concrete; CTAs point to a real enquiry form; no fake statistics, testimonials or certification badges appear anywhere.

### 4. Accessibility belongs in the design system

WCAG 2.2 AA is the practical baseline: contrast, keyboard access, focus visibility, target size, error identification and consistent help. Retrofitting these after visual design is expensive. The guidance favours tokens and components that are accessible by default.

**Applied:** semantic landmarks, skip link, keyboard-operable dropdowns and mobile navigation, native `details` FAQs, inline form errors, focus management, reduced-motion support and a contrast-checked palette. Several suggested colours were adjusted for AA (see the brand guidelines).

### 5. Performance is a design constraint

Core Web Vitals thresholds are LCP ≤ 2.5s, INP ≤ 200ms and CLS ≤ 0.1 at the 75th percentile. Heavy hero media, animation and third-party scripts are the usual causes of failure.

**Applied:** static marketing pages, Server Components by default, self-hosted Google fonts through `next/font`, SVG motifs instead of photography, a tiny client surface (header, form, motion in form feedback) and no third-party scripts.

### 6. App Router conventions support a content-driven site

Next.js documentation recommends Server Components by default, colocated route files, the Metadata API for SEO and a Data Access Layer for sensitive work. Route Handlers are appropriate for a public form endpoint. With Cache Components enabled, route segment configs that conflict with it must be avoided, and clock reads during prerender must move to event handlers or build-time constants.

**Applied:** typed content objects drive hub and detail pages; `generateStaticParams` produces each detail route; the enquiry endpoint is a POST Route Handler; metadata, sitemap, robots, icon and OG image use file conventions.

### 7. Public forms need layered protection

OWASP guidance and Next.js data-security documentation point to server-side validation, parameterised queries, least privilege, origin checks, rate limiting and avoiding leaks in errors and logs.

**Applied:** Zod validation on both sides, parameterised SQL, a Postgres-backed fixed-window rate limit, a honeypot, a time trap, same-origin checking, content-type and body-size limits, salted IP hashing and generic error messages.

### 8. Search fundamentals still matter more than tricks

Google Search Essentials emphasises helpful people-first content, crawlable links, descriptive titles and headings, and no spam tactics.

**Applied:** unique titles and descriptions, one `h1` per page, canonical URLs, internal linking, sitemap, robots, semantic HTML and JSON-LD limited to verified facts (Organization and WebSite only).

## Decisions for Vayu

| Finding | Decision |
| --- | --- |
| Short navigation with a pinned CTA | 5 nav items + Let's Talk |
| Editorial enterprise aesthetic | Navy type, white space, thin rules, flat cards, one dark section |
| Specificity over social proof | Capability-led copy; no invented proof |
| Accessibility as a system property | WCAG 2.2 AA tokens and component patterns |
| Performance-first | Static rendering, minimal client JS, no media-heavy hero |
| Content-driven architecture | Typed content model + static detail routes |
| Defensive public form | Validation, rate limit, honeypot, origin check, hashed IPs |
| Search fundamentals | Per-page metadata, sitemap, robots, structured data |

## Open questions / limits

- Vayu's official logo, contact details, registered address and client proof were not supplied. The current mark is an original implementation; contact fields are environment-driven and empty by default.
- No usability testing with Vayu's actual customers has been done.
- Legal pages are a careful baseline, not legal advice.
- AI products will need their own product terms, security documentation and regulatory review before commercial use.

## Sources

Design and enterprise patterns:

- Routeless, “Best Consulting Websites” (2026): https://www.routeless.io/blog/best-consulting-websites
- Apexure, “B2B Landing Page Examples”: https://www.apexure.com/blog/b2b-landing-page-examples
- Ideate Creative, “Web Design Trends for B2B Websites in 2026”: https://ideate-it.com/blog/web-design
- Shadow Digital, “Enterprise Website Design Guide 2026”: https://www.shadowdigital.cc/resources/enterprise-website-design-guide
- Vezadigital, “Enterprise Website Design Trends 2026”: https://www.vezadigital.com/post/enterprise-website-design-trends-2026
- PxlPeak, “Web Design Trends 2026”: https://pxlpeak.com/blog/web-design/web-design-trends-2026-hot

Engineering standards:

- Next.js project structure: https://nextjs.org/docs/app/getting-started/project-structure
- Next.js metadata and OG images: https://nextjs.org/docs/app/getting-started/metadata-and-og-images
- Next.js data security: https://nextjs.org/docs/app/guides/data-security
- Tailwind CSS: https://tailwindcss.com/docs/styling-with-utility-classes
- WCAG 2.2: https://www.w3.org/TR/WCAG22/
- WCAG quick reference: https://www.w3.org/WAI/WCAG22/quickref/
- OWASP Top 10: https://owasp.org/Top10/
- Google Search Essentials: https://developers.google.com/search/docs/essentials
- Web Vitals: https://web.dev/articles/vitals
- OpenCode skills: https://opencode.ai/docs/skills/
