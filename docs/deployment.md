# Deployment

## Prerequisites

- Node.js 20.9+ (this build used Node 24) and pnpm 11.
- PostgreSQL 14+ (this build used PostgreSQL 16 in Docker; psql 18 client).
- A hosting platform for Next.js (Vercel is the simplest) or a Node server.
- Access to the GitHub repository.

## Environment variables

Copy `.env.example` and fill in real values. Never commit the filled file.

| Variable | Required | Scope | Notes |
| --- | --- | --- | --- |
| `DATABASE_URL` | Yes for the form | Server | e.g. `postgresql://user:pass@host:5432/db?sslmode=require` |
| `DATABASE_SSL` | No | Server | Set `true` for managed databases that require SSL |
| `IP_HASH_SALT` | Yes in production | Server | `openssl rand -hex 32` |
| `NEXT_PUBLIC_SITE_URL` | Yes in production | Public | Real HTTPS origin, no trailing slash |
| `NEXT_PUBLIC_CONTACT_EMAIL` | No | Public | Only when a real address exists |
| `NEXT_PUBLIC_CONTACT_PHONE` | No | Public | Only when a real number exists |
| `NEXT_PUBLIC_CONTACT_ADDRESS` | No | Public | Only when a real address exists |

`NEXT_PUBLIC_*` values are embedded at build time. Changing them requires a new deployment. `DATABASE_URL` and `IP_HASH_SALT` are read at runtime and must never be exposed to the browser.

## Local development

```bash
pnpm install
cp .env.example .env.local
# edit .env.local: DATABASE_URL, IP_HASH_SALT, NEXT_PUBLIC_SITE_URL
pnpm db:up          # starts PostgreSQL on localhost:55432 via compose.yaml
pnpm db:migrate
pnpm dev            # http://localhost:3000
```

If port 55432 is taken, change the host port in `compose.yaml` and the matching value in `.env.local`.

## Database

### Provision

Use a managed PostgreSQL provider (Neon, Supabase, RDS, Azure Database, Cloud SQL, etc.) for production. Create a database and a least-privilege application user.

### Migrate

```bash
DATABASE_URL="postgresql://..." pnpm db:migrate
# or with .env.local present
pnpm db:migrate
```

The runner (`scripts/migrate.mjs`) creates `schema_migrations`, applies each SQL file once in order, and wraps each in a transaction. It is safe to rerun.

### Retention and operations

- `enquiries` contains personal data. Restrict access, define a retention period and delete or anonymise when it ends.
- `rate_limits` rows are short-lived. Schedule a daily delete of rows older than one day, or let the table grow slowly and prune periodically.
- Take regular backups and test a restore.
- Do not expose the database publicly without a firewall/SSL.

## Deploy on Vercel

1. Push the repository to GitHub.
2. In Vercel, **Add New → Project** and import the repository.
3. Framework preset: Next.js. Build command `pnpm build`; install command `pnpm install`.
4. Add the environment variables above for Production (and Preview with a non-production database if desired).
5. Provision PostgreSQL separately (Vercel Postgres/Neon or another provider) and run the migration against it.
6. Deploy.
7. Set the custom domain and confirm HTTPS.
8. Run the smoke tests below.

The API route runs on the Node.js runtime by default and needs the database connection at request time. Do not point Preview deployments at the production database.

## Self-host with Node

```bash
pnpm install --frozen-lockfile
pnpm build
NODE_ENV=production pnpm start   # listens on :3000 by default
```

Put it behind a reverse proxy (Caddy, nginx) with TLS. Forward `X-Forwarded-For`/`X-Forwarded-Host` correctly, because the form uses them for rate limiting and same-origin checks. Run the database migration before starting the new version.

A minimal container flow would use a Node 24 image, `pnpm install --frozen-lockfile`, `pnpm build`, then `pnpm start`. Static assets under `.next/static` should be served with long-lived caching by the host.

## Post-deploy smoke test

```bash
BASE_URL=https://your-domain.example pnpm qa:routes
```

Then manually:

1. Open the home page on mobile and desktop.
2. Open Services and Products dropdowns with mouse and keyboard.
3. Open the mobile menu, navigate, and confirm it closes.
4. Submit an invalid enquiry; confirm inline errors and the summary.
5. Submit a valid enquiry; confirm the success message and reference.
6. Check the database row and then the rate limit (or trust the test matrix).
7. Confirm `/privacy`, `/terms`, `/sitemap.xml`, `/robots.txt` and a bogus URL (404).
8. Check that no console errors appear.

## Rollback

- Vercel: promote the previous deployment.
- Self-host: keep the previous build artifact and restart it.
- Database: migrations are additive so far. If a future migration is destructive, take a backup before applying it and write a down migration or a documented restore procedure.

## Security checklist for go-live

- [ ] Real secrets set, `.env*` never committed.
- [ ] `NEXT_PUBLIC_SITE_URL` is the real HTTPS origin.
- [ ] `IP_HASH_SALT` is random and secret.
- [ ] Database uses SSL and a least-privilege user.
- [ ] Security headers present in the production response.
- [ ] Contact details are real or intentionally absent.
- [ ] Privacy and terms pages reviewed by the appropriate owner.
- [ ] No test enquiries or rate-limit rows in the production database.
- [ ] Backups and retention policy agreed.
