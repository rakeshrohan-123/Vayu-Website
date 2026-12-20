-- Vayu Technologies: enquiry storage and rate limiting
-- Run through `pnpm db:migrate` (scripts/migrate.mjs).

create table if not exists enquiries (
  id uuid primary key default gen_random_uuid(),
  reference text not null unique
    default ('VY-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 8))),
  name text not null check (char_length(name) between 2 and 120),
  email text not null check (char_length(email) <= 254),
  company text,
  phone text,
  interest text not null,
  message text not null check (char_length(message) between 20 and 4000),
  consent boolean not null default false,
  status text not null default 'new'
    check (status in ('new', 'in_review', 'responded', 'closed', 'spam')),
  source text not null default 'website',
  ip_hash text,
  user_agent text,
  created_at timestamptz not null default now()
);

create index if not exists enquiries_created_at_idx
  on enquiries (created_at desc);

create index if not exists enquiries_email_idx
  on enquiries (lower(email));

create table if not exists rate_limits (
  key text not null,
  window_start timestamptz not null,
  count integer not null default 0,
  primary key (key, window_start)
);

create index if not exists rate_limits_window_idx
  on rate_limits (window_start);

comment on table enquiries is
  'Website enquiries. Contains personal data; restrict access and define a retention period.';
comment on column enquiries.ip_hash is
  'Salted SHA-256 of the client IP. The raw IP is never stored.';
comment on table rate_limits is
  'Short-lived fixed-window counters for abuse protection. Safe to prune older than one day.';
