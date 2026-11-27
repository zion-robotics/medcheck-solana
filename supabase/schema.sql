create extension if not exists pgcrypto;

create table if not exists scans (
  id uuid primary key default gen_random_uuid(),
  code_hash text not null,
  status text not null,
  product text,
  lang text not null,
  created_at timestamptz not null default now()
);
create table if not exists alerts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  url text not null unique,
  source text not null default 'firecrawl',
  scraped_at timestamptz not null default now()
);
create table if not exists reports (
  id uuid primary key default gen_random_uuid(),
  product text not null,
  description text,
  location text,
  created_at timestamptz not null default now()
);
alter table scans enable row level security;
alter table alerts enable row level security;
alter table reports enable row level security;

-- Demo data so the flagged verdict works before the first scrape
insert into alerts (title, url, source) values
 ('DEMO: Falsified Paracetamol 500mg alert', 'https://example.com/demo-alert-1', 'seed'),
 ('DEMO: Counterfeit Amoxicillin 250mg alert', 'https://example.com/demo-alert-2', 'seed')
on conflict (url) do nothing;
