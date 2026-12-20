# Sitemap

## Primary tree

```
Home /
├── About /about
├── Services /services
│   ├── Bookkeeping & Accounting Support /services/bookkeeping-accounting-support
│   ├── Telecalling & BPO /services/telecalling-bpo
│   ├── Technology Training /services/technology-training
│   ├── Corporate Workshops /services/corporate-workshops
│   └── Career Mentorship /services/career-mentorship
├── Products /products
│   ├── Vayu BFSI Agent Platform /products/vayu-bfsi-agent-platform
│   ├── Vayu Voice.ai /products/vayu-voice-ai
│   └── Vayu Learning /products/vayu-learning
├── Contact /contact
├── Privacy policy /privacy
└── Terms & conditions /terms
```

`/api/enquiries` is an internal POST endpoint, not a page, and is excluded from navigation and the XML sitemap.

## Route table

| Route | Type | In main nav | Purpose | Primary CTA |
| --- | --- | --- | --- | --- |
| `/` | Home | Yes | Positioning, three pillars, products, learning, working approach | Explore services / Talk to us |
| `/about` | Company | Yes | Who Vayu is, principles, structure, audiences | Start a conversation |
| `/services` | Hub | Yes | Business services and learning overview | Discuss a requirement |
| `/services/bookkeeping-accounting-support` | Service detail | Via Services | Finance operations support | Discuss this service |
| `/services/telecalling-bpo` | Service detail | Via Services | Calling and back-office operations | Discuss this service |
| `/services/technology-training` | Service detail | Via Services | Technology training tracks | Discuss this service |
| `/services/corporate-workshops` | Service detail | Via Services | Team workshops | Discuss this service |
| `/services/career-mentorship` | Service detail | Via Services | Structured mentorship | Discuss this service |
| `/products` | Product hub | Yes | Product family overview | Discuss a product |
| `/products/vayu-bfsi-agent-platform` | Product detail | Via Products | Multi-agent AI for BFSI | Talk to us |
| `/products/vayu-voice-ai` | Product detail | Via Products | AI voice agents and telephony | Talk to us |
| `/products/vayu-learning` | Product detail | Via Products | Learning environment | Talk to us |
| `/contact` | Contact | Yes | Enquiry form, expectations, short FAQ | Send enquiry |
| `/privacy` | Legal | Footer | Website privacy policy | Contact |
| `/terms` | Legal | Footer | Website terms | Contact |
| `/api/enquiries` | API | No | Validates, rate-limits and stores enquiries | – |

## Header navigation

- Home
- About
- Services (dropdown: the five service pages, plus “View all services”)
- Products (dropdown: the three product pages, plus “View all products”)
- Contact
- Persistent CTA: **Let's Talk** → `/contact`

## Footer navigation

| Column | Links |
| --- | --- |
| Services | Bookkeeping & Accounting, Telecalling & BPO, Technology Training, Corporate Workshops, Career Mentorship |
| Products | Vayu BFSI Agent Platform, Vayu Voice.ai, Vayu Learning |
| Company | About us, Contact, Privacy policy, Terms & conditions |

## Internal linking model

- Home links to the pillar hubs, all products, the learning pages and the CTA.
- Service detail pages link to two related services and back to the Services hub.
- Product detail pages link to two related products and back to the Products hub.
- Every page reaches Contact through the header CTA and the closing CTA band.
- Legal pages link back to Contact for data or terms questions.
- No page is orphaned.

## XML sitemap and robots

- `src/app/sitemap.ts` lists all 15 public routes with priority and change frequency.
- `src/app/robots.ts` allows crawling, disallows `/api/`, and points to the sitemap.
- The canonical origin comes from `NEXT_PUBLIC_SITE_URL` (defaults to `http://localhost:3000` in development).
