-- V0 paper/real preferences per user (APP-BUILD step 7a; design decided by Amit 28 Dec 18:48).
-- PAPER is the default and the only possible value for now: the check real_not_built blocks any real-money date until step 8 is built,
-- paper-tested and legally checked. Later "real" is a DATE, not a switch: it counts only on that day, so it is OFF again every morning.
create table if not exists public.v0_trading_prefs (
  user_id uuid primary key references auth.users(id) on delete cascade,
  max_loss_rs int check (max_loss_rs is null or max_loss_rs between 100 and 10000000),
  max_trades int check (max_trades is null or max_trades between 1 and 100),
  max_capital_rs int check (max_capital_rs is null or max_capital_rs between 1000 and 1000000000),
  real_on_date date,
  stopped_on date,
  updated_at timestamptz not null default now(),
  constraint real_not_built check (real_on_date is null)
);
alter table public.v0_trading_prefs enable row level security;
create policy "own prefs read" on public.v0_trading_prefs for select to authenticated using (auth.uid() = user_id);
create policy "own prefs insert" on public.v0_trading_prefs for insert to authenticated with check (auth.uid() = user_id);
create policy "own prefs update" on public.v0_trading_prefs for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
revoke all on public.v0_trading_prefs from anon;
grant select, insert, update on public.v0_trading_prefs to authenticated;
grant all on public.v0_trading_prefs to service_role;
