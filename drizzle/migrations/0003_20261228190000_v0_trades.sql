-- V0 live paper trades sent by the laptop (owner 28 Dec 18:14: "operate from phone ... checking the trades").
-- Written only by the edge function v0-trades (service role, laptop feed token). Signed-in users may read.
create table if not exists public.v0_days (
  day date primary key,
  status text,
  picks jsonb not null default '[]'::jsonb,
  net_rs numeric not null default 0,
  open_count int not null default 0,
  closed_count int not null default 0,
  updated_at timestamptz not null default now()
);
create table if not exists public.v0_trades (
  id text primary key,            -- day|symbol|entry ms
  day date not null,
  symbol text not null,
  dir text not null,
  reentry boolean not null default false,
  entry numeric, entry_time timestamptz, stop numeric, qty int,
  exit numeric, exit_time timestamptz, reason text,
  net_rs numeric, r numeric, last_price numeric, is_open boolean not null default false,
  breadth numeric,
  updated_at timestamptz not null default now()
);
create index if not exists v0_trades_day on public.v0_trades (day);
alter table public.v0_days enable row level security;
alter table public.v0_trades enable row level security;
create policy "signed-in users read v0 days" on public.v0_days for select to authenticated using (true);
create policy "signed-in users read v0 trades" on public.v0_trades for select to authenticated using (true);
