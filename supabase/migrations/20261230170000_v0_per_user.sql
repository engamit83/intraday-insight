-- V0 per-user step (APP-BUILD step 5, prepared 30 Dec): each user's laptop/engine writes only his own V0 days and trades,
-- and the OLD engine's tables are readable by their owner only (the last security warning of 29 Dec). No row is deleted.
-- Today there is one account (Amit). The 'feed' job token gets his user_id; a later user gets his own row named 'feed-<something>'.
-- The user_id defaults of 29 Dec stay for now, so the previous v0-trades version also keeps working after this migration.
-- UNDO: alter table v0_days drop constraint v0_days_pkey, add primary key (day);  same for v0_trades (id);  drop the user_id column of
--       internal_job_tokens;  recreate the three old select policies (signals: auth.uid() is not null; trading_rules: is_active and
--       auth.uid() is not null; learning_adjustments: true).
do $$
declare owner_id uuid; n int;
begin
  select count(*) into n from auth.users;
  if n <> 1 then raise exception 'expected exactly 1 user, found %: choose the owner by hand', n; end if;
  select id into owner_id from auth.users;
  alter table public.internal_job_tokens add column if not exists user_id uuid references auth.users(id) on delete restrict;
  update public.internal_job_tokens set user_id = owner_id where name = 'feed';
  if not found then raise exception 'job token feed not found'; end if;
  execute 'drop policy if exists "Authenticated users can view signals" on public.signals';
  execute 'drop policy if exists "Authenticated users can view active rules" on public.trading_rules';
  execute 'drop policy if exists "Learning adjustments are viewable by everyone" on public.learning_adjustments';
  execute format('create policy "owner reads old signals" on public.signals for select to authenticated using (auth.uid() = %L::uuid)', owner_id);
  execute format('create policy "owner reads old rules" on public.trading_rules for select to authenticated using (auth.uid() = %L::uuid)', owner_id);
  execute format('create policy "owner reads old adjustments" on public.learning_adjustments for select to authenticated using (auth.uid() = %L::uuid)', owner_id);
end $$;
alter table public.v0_days drop constraint v0_days_pkey, add primary key (user_id, day);
alter table public.v0_trades drop constraint v0_trades_pkey, add primary key (user_id, id);
