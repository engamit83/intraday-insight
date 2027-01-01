-- Each user connects his OWN Zerodha account (APP-BUILD step 5, 1 Jan 2027). Zerodha allows one client ID per Kite app, so every user needs
-- his own Kite app (a "Personal" app, orders only, is free); the price feed stays on Amit's app and its tables/functions are not touched.
-- v0_members = who may use this (a new sign-up is NOT a member; a member is added by hand after Amit says so).
-- broker_accounts = keys + today's login, encrypted, readable by the server only. Nothing uses them for orders (step 8 is not connected).
-- UNDO: drop table public.broker_accounts; drop table public.v0_members;
create table public.v0_members (
  user_id uuid primary key references auth.users(id) on delete restrict,
  role text not null check (role in ('owner', 'member')),
  created_at timestamptz not null default now()
);
alter table public.v0_members enable row level security;
revoke all on public.v0_members from anon, authenticated;
grant select on public.v0_members to authenticated;
create policy "own membership read" on public.v0_members for select to authenticated using (auth.uid() = user_id);

create table public.broker_accounts (
  user_id uuid not null references public.v0_members(user_id) on delete restrict,
  broker text not null check (broker in ('zerodha')),
  client_id text not null,
  api_key text not null,
  api_secret_enc text not null,
  access_token_enc text,
  token_saved_at timestamptz,
  login_state_hash text unique,
  login_state_until timestamptz,
  updated_at timestamptz not null default now(),
  primary key (user_id, broker)
);
alter table public.broker_accounts enable row level security; -- no policies: no browser access at all
revoke all on public.broker_accounts from anon, authenticated;
grant all on public.v0_members, public.broker_accounts to service_role;

-- the owner is the user the laptop's feed token belongs to (set on 30 Dec)
do $$ begin
  insert into public.v0_members (user_id, role) select user_id, 'owner' from public.internal_job_tokens where name = 'feed' and user_id is not null;
  if not found then raise exception 'the feed token has no owner'; end if;
end $$;
