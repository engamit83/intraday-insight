// test-v0-per-user.mjs - runs the REAL migrations (28 Dec tables, 29 Dec owner-only, 30 Dec per-user) in a throw-away Postgres and the REAL
// v0-trades function on top of it. Checks: Amit's rows survive, old + new function version both work after the migration, each token writes
// only its own user's rows, each user reads only his own rows, nobody else reads the old engine's tables.
// Needs a scratch Postgres: PGHOST/PGUSER/PGDATABASE. Run: node --experimental-strip-types --import ./tools/app-tests/pg-register.mjs tools/app-tests/test-v0-per-user.mjs
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { sql, rows } from './pg-client.mjs'
const A = '00000000-0000-0000-0000-00000000000a', B = '00000000-0000-0000-0000-00000000000b'
const mig = (f) => fs.readFileSync(new URL(`../../supabase/migrations/${f}`, import.meta.url), 'utf8')
let n = 0; const ok = (got, want, m) => { assert.deepEqual(got, want, m); n++ }
sql(`drop schema if exists public cascade; drop schema if exists auth cascade; create schema public; create schema auth;
do $$ begin create role anon; exception when duplicate_object then null; end $$; do $$ begin create role authenticated; exception when duplicate_object then null; end $$;
do $$ begin create role service_role; exception when duplicate_object then null; end $$;
grant usage on schema public, auth to anon, authenticated;
create table auth.users (id uuid primary key); insert into auth.users values ('${A}');
create function auth.uid() returns uuid language sql as $$ select nullif(current_setting('test.uid', true), '')::uuid $$;
create table public.internal_job_tokens (name text primary key, token text not null, created_at timestamptz not null default now());
insert into public.internal_job_tokens values ('cron', '${'c'.repeat(40)}'), ('feed', '${'a'.repeat(40)}');
create table public.signals (id int, is_active boolean); create table public.trading_rules (id int, is_active boolean); create table public.learning_adjustments (id int);
insert into signals values (1, true); insert into trading_rules values (1, true); insert into learning_adjustments values (1);
alter table signals enable row level security; alter table trading_rules enable row level security; alter table learning_adjustments enable row level security;
create policy "Authenticated users can view signals" on signals for select using (auth.uid() is not null);
create policy "Authenticated users can view active rules" on trading_rules for select using (is_active = true and auth.uid() is not null);
create policy "Learning adjustments are viewable by everyone" on learning_adjustments for select using (true);`)
sql(mig('20261228190000_v0_trades.sql'))
sql(`insert into v0_days (day, net_rs, closed_count) values ('2026-12-23', -837, 7); insert into v0_trades (id, day, symbol, dir) values ('2026-12-23|TCS|1', '2026-12-23', 'TCS', 'BUY')`)
sql(mig('20261229170000_v0_owner_only.sql'))
sql(mig('20261230170000_v0_per_user.sql'))
sql('grant select on all tables in schema public to anon, authenticated')
ok(rows('select net_rs::int n, user_id from v0_days'), [{ n: -837, user_id: A }], 'old day kept, owner Amit')
ok(rows('select count(*)::int n from v0_trades')[0].n, 1, 'old trade kept')
// the function version of 29 Dec names no user: its upsert (primary key + column default) must still land on Amit's row
sql(`insert into v0_days (day, net_rs) values ('2026-12-23', -838) on conflict (user_id, day) do update set net_rs = excluded.net_rs`)
ok(rows('select net_rs::int n from v0_days'), [{ n: -838 }], 'old function version still updates in place')

let handler; globalThis.Deno = { env: { get: () => 'x' }, serve: (h) => { handler = h } }
await import('../../supabase/functions/v0-trades/index.ts')
const post = async (token, body) => { const r = await handler(new Request('http://x', { method: 'POST', headers: { 'x-job-token': token }, body: JSON.stringify(body) })); return [r.status, await r.json()] }
const tr = (over = {}) => ({ sym: 'M&M', dir: 'BUY', entry: 100, inTs: 1798600000000, qty: 10, exit: 101, outTs: 1798601000000, reason: "it's a stop", netRs: 9, R: 0.1, open: false, ...over })
const dayA = { day: '2026-12-30', status: 'picked', picks: [{ sym: 'M&M', dir: 'BUY' }], trades: [tr()] }
ok(await post('a'.repeat(40), dayA), [200, { ok: true, trades: 1 }], 'Amit posts')
ok((await post('a'.repeat(40), { ...dayA, trades: [tr({ netRs: 12 })] }))[0], 200, 'Amit posts again')
ok(rows(`select net_rs::int n from v0_trades where day = '2026-12-30'`), [{ n: 12 }], 'second post updates, no copy')
ok((await post('a'.repeat(40), { day: '2026-12-31', picks: [{ sym: 'IDEA', dir: 'BUY', why: 'trap' }, { sym: 'TCS', dir: 'SELL', why: '<b>x' }, { sym: 'ITC', dir: 'SELL' }] }))[0], 200, 'reasons')
ok(rows(`select picks from v0_days where day = '2026-12-31'`)[0].picks, [{ sym: 'IDEA', dir: 'BUY', why: 'trap' }, { sym: 'TCS', dir: 'SELL' }, { sym: 'ITC', dir: 'SELL' }], 'known reasons kept, anything else dropped')
sql(`delete from v0_days where day = '2026-12-31'`)
ok((await post('z'.repeat(40), dayA))[0], 401, 'unknown token'); ok((await post('c'.repeat(40), dayA))[0], 401, 'cron token cannot post trades'); ok((await post('', dayA))[0], 401, 'no token')
sql(`insert into auth.users values ('${B}'); insert into internal_job_tokens (name, token, user_id) values ('feed-b', '${'b'.repeat(40)}', '${B}'), ('feed-none', '${'n'.repeat(40)}', null), ('feedback', '${'f'.repeat(40)}', '${B}')`)
ok((await post('n'.repeat(40), dayA))[0], 403, 'token without a user'); ok((await post('f'.repeat(40), dayA))[0], 401, 'other token names do not count')
ok((await post('b'.repeat(40), { ...dayA, user_id: A, trades: [tr({ netRs: -50 })] }))[0], 200, 'second user posts the same stock, same second, and names Amit in the body')
ok(rows(`select user_id, net_rs::int n from v0_trades where day = '2026-12-30' order by user_id`), [{ user_id: A, n: 12 }, { user_id: B, n: -50 }], 'both kept, each under his own user')
ok(rows(`select user_id, net_rs::int n from v0_days where day = '2026-12-30' order by user_id`), [{ user_id: A, n: 12 }, { user_id: B, n: -50 }], 'days too')
const seen = (role, uid, t) => rows(`select count(*)::int n from ${t}`, `set role ${role}; set test.uid = '${uid}';`)[0].n
ok([seen('authenticated', A, 'v0_days'), seen('authenticated', B, 'v0_days'), seen('anon', '', 'v0_days')], [2, 1, 0], 'who sees days')
ok([seen('authenticated', A, 'v0_trades'), seen('authenticated', B, 'v0_trades'), seen('anon', '', 'v0_trades')], [2, 1, 0], 'who sees trades')
for (const t of ['signals', 'trading_rules', 'learning_adjustments']) ok([seen('authenticated', A, t), seen('authenticated', B, t), seen('anon', '', t)], [1, 0, 0], `who sees ${t}`)
assert.throws(() => sql(mig('20261230170000_v0_per_user.sql')), /expected exactly 1 user/); n++
console.log(`v0 per user ${n}/${n} OK`)
