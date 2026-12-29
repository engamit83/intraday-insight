-- V0 paper trades: each user sees only his own (Amit 13 Dec). Before this, anyone who signed up could read every V0 day and trade.
-- No row is deleted or changed except the new user_id column. The only account today is Amit's, so all existing rows and every new
-- row the laptop sends (through v0-trades, which does not name a user yet) belong to him: he is written in as the column default.
-- When a second person's engine exists, v0-trades must send the user_id and the keys must include it (step 5).
-- UNDO: restore the two "signed-in users read ..." policies with using (true).
do $$
declare owner_id uuid; n int;
begin
  select count(*) into n from auth.users;
  if n <> 1 then raise exception 'expected exactly 1 user, found %: choose the owner by hand', n; end if;
  select id into owner_id from auth.users;
  execute format('alter table public.v0_days   add column if not exists user_id uuid not null default %L references auth.users(id) on delete restrict', owner_id);
  execute format('alter table public.v0_trades add column if not exists user_id uuid not null default %L references auth.users(id) on delete restrict', owner_id);
end $$;
drop policy if exists "signed-in users read v0 days" on public.v0_days;
drop policy if exists "signed-in users read v0 trades" on public.v0_trades;
create policy "own v0 days read" on public.v0_days for select to authenticated using (auth.uid() = user_id);
create policy "own v0 trades read" on public.v0_trades for select to authenticated using (auth.uid() = user_id);
