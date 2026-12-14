-- 12 Dec 2026 (owner 11 Dec: Zerodha login from the phone). One row = today's Kite (Zerodha) access token, saved by the kite-auth
-- function after Amit logs in on his phone. Only the server (service role) can read or write it; the laptop gets it through feed-gateway.
create table if not exists public.kite_session (
  id int primary key default 1 check (id = 1),
  access_token_enc text not null,
  user_id text,
  saved_at timestamptz not null default now()
);
alter table public.kite_session enable row level security;
-- no policies: no browser/anon access at all
