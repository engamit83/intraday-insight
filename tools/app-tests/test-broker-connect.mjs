// test-broker-connect.mjs - the REAL broker-connect function + its REAL migration on a throw-away Postgres, with a pretend Zerodha.
// Run: node --experimental-strip-types --import ./tools/app-tests/pg-register.mjs tools/app-tests/test-broker-connect.mjs
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { createCipheriv, createHash, createSecretKey } from 'node:crypto'
import { sql, rows } from './pg-client.mjs'
import { loggedInToday, open } from '../../supabase/functions/broker-connect/kite.ts'
const A = '00000000-0000-4000-8000-00000000000a', W = '00000000-0000-4000-8000-00000000000b', M = '00000000-0000-4000-8000-00000000000c', S = '00000000-0000-4000-8000-00000000000d'
let n = 0; const ok = (got, want, m) => { assert.deepEqual(got, want, m); n++ }
const ENC = 'test-key', KEY = 'wifekey123456789', SEC = 'wifesecret987654'
sql(`drop schema if exists public cascade; drop schema if exists auth cascade; create schema public; create schema auth;
do $$ begin create role anon; exception when duplicate_object then null; end $$; do $$ begin create role authenticated; exception when duplicate_object then null; end $$;
do $$ begin create role service_role; exception when duplicate_object then null; end $$; grant usage on schema public, auth to anon, authenticated;
alter default privileges in schema public grant all on tables to anon, authenticated;
create table auth.users (id uuid primary key); insert into auth.users values ('${A}'), ('${W}'), ('${M}'), ('${S}');
create function auth.uid() returns uuid language sql as $$ select nullif(current_setting('test.uid', true), '')::uuid $$;
create table public.internal_job_tokens (name text primary key, token text, user_id uuid); insert into public.internal_job_tokens values ('feed', 'x', '${A}'), ('cron', 'y', null);`)
sql(fs.readFileSync(new URL('../../supabase/migrations/20270101170000_broker_accounts.sql', import.meta.url), 'utf8'))
ok(rows('select user_id, role from v0_members'), [{ user_id: A, role: 'owner' }], 'only Amit is in, as owner')
sql(`insert into v0_members (user_id, role) values ('${W}', 'member'), ('${M}', 'member')`)

let handler, kite = [], answer = () => ({ status: 200, body: { data: { access_token: 'TOKEN-1', user_id: 'AB1234' } } })
globalThis.Deno = { env: { get: (k) => (k === 'AUTH_ENCRYPTION_KEY' ? ENC : 'x') }, serve: (h) => { handler = h } }
globalThis.fetch = async (u, o) => { const f = Object.fromEntries(o.body); kite.push({ u, ...f }); const a = answer(f); return new Response(JSON.stringify(a.body), { status: a.status }) }
await import('../../supabase/functions/broker-connect/index.ts')
const call = async (who, body) => { const r = await handler(new Request('http://x/broker-connect', { method: 'POST', headers: who ? { authorization: `Bearer jwt-${who}` } : {}, body: JSON.stringify(body) })); return [r.status, await r.json()] }
const back = async (q) => { const r = await handler(new Request('http://x/broker-connect?' + new URLSearchParams(q))); return [r.status, await r.text()] }
const stateOf = (url) => new URLSearchParams(new URL(url).searchParams.get('redirect_params')).get('state')
const keys = { action: 'save', client_id: ' ab1234 ', api_key: KEY, api_secret: SEC }

ok((await call(null, { action: 'status' }))[0], 401, 'not signed in'); ok((await call(S, { action: 'status' }))[0], 403, 'a stranger who signed up')
ok((await call(S, keys))[0], 403, 'a stranger cannot save keys'); ok(await call(W, { action: 'status' }), [200, { connected: false }], 'member, nothing saved')
ok((await call(W, { action: 'start' }))[0], 409, 'login before keys')
for (const bad of [{ client_id: 'x' }, { api_key: 'has space here' }, { api_secret: '' }, { api_secret: { a: 1 } }]) ok((await call(W, { ...keys, ...bad }))[0], 400, 'bad input')
ok(await call(W, { ...keys, user_id: M }), [200, { ok: true }], 'saved, and the user named in the body is ignored')
ok(rows('select user_id, client_id from broker_accounts'), [{ user_id: W, client_id: 'AB1234' }], 'only her own row')
ok(JSON.stringify(rows('select * from broker_accounts')).includes(SEC), false, 'the secret is not readable in the database')
ok(await call(W, { action: 'status' }), [200, { connected: true, client_id: 'AB1234', key_end: '6789', logged_in_today: false, saved_at: null }], 'status never shows key or secret')

let [, { url }] = await call(W, { action: 'start' }); const q = (u, x = {}) => ({ status: 'success', request_token: 'reqtoken12345', state: stateOf(u), ...x })
ok(new URL(url).origin + new URL(url).searchParams.get('api_key'), 'https://kite.zerodha.com' + KEY, "Zerodha's own page, her own app")
ok((await back(q(url, { state: 'f'.repeat(64) })))[0], 400, 'unknown state'); ok((await back({ status: 'success', request_token: 'reqtoken12345' }))[0], 400, 'no state'); ok(kite.length, 0, 'Zerodha not asked')
ok((await back(q(url)))[0], 200, 'login done'); ok([kite[0].u, kite[0].checksum], ['https://api.kite.trade/session/token', createHash('sha256').update(KEY + 'reqtoken12345' + SEC).digest('hex')], 'right checksum')
ok((await call(W, { action: 'status' }))[1].logged_in_today, true, 'logged in')
const enc = rows('select access_token_enc t from broker_accounts')[0].t; ok(await open(enc, ENC, `${W}|zerodha|token`), 'TOKEN-1', 'token can be opened by the server'); await assert.rejects(open(enc, ENC, `${M}|zerodha|token`)); n++
ok((await back(q(url)))[0], 400, 'the same login link twice'); ok(kite.length, 1, 'asked once')
;[, { url }] = await call(W, { action: 'start' }); sql(`update broker_accounts set login_state_until = now() - interval '1 second'`); ok((await back(q(url)))[0], 400, 'link older than 10 minutes')
;[, { url }] = await call(W, { action: 'start' }); answer = () => ({ status: 200, body: { data: { access_token: 'TOKEN-2', user_id: 'ZZ9999' } } }); ok((await back(q(url)))[0], 403, 'another Zerodha account')
ok(await open(rows('select access_token_enc t from broker_accounts')[0].t, ENC, `${W}|zerodha|token`), 'TOKEN-1', 'old login kept')
;[, { url }] = await call(W, { action: 'start' }); answer = () => ({ status: 403, body: { message: 'Invalid checksum' } }); ok((await back(q(url)))[0], 502, 'Zerodha refuses')
;[, { url }] = await call(W, { action: 'start' }); answer = () => { sql(`update broker_accounts set api_key = 'newkey1234567'`); return { status: 200, body: { data: { access_token: 'TOKEN-3', user_id: 'AB1234' } } } }
ok((await back(q(url)))[0], 500, 'keys changed during the login: not saved')
ok(await call(M, { action: 'remove' }), [200, { ok: true }], 'another member removes his (nothing)'); ok(rows('select count(*)::int c from broker_accounts')[0].c, 1, 'her row stays')
await call(W, keys); ok((await call(W, { action: 'status' }))[1].logged_in_today, false, 'new keys = log in again')
ok(await call(W, { action: 'remove' }), [200, { ok: true }], 'removes her own'); ok(rows('select count(*)::int c from broker_accounts')[0].c, 0, 'gone')
const see = (role, uid, t) => { try { return rows(`select count(*)::int c from ${t}`, `set role ${role}; set test.uid = '${uid}';`)[0].c } catch { return 'refused' } }
ok([see('authenticated', W, 'v0_members'), see('authenticated', S, 'v0_members'), see('anon', '', 'v0_members')], [1, 0, 'refused'], 'who sees members')
ok([see('authenticated', W, 'broker_accounts'), see('anon', '', 'broker_accounts')], ['refused', 'refused'], 'nobody reads the keys table from a browser')
assert.throws(() => sql(`set role authenticated; set test.uid = '${S}'; insert into v0_members values ('${S}', 'owner')`), /permission denied/); n++
// Sharekhan login (the spare price line): only the owner may start or finish one
sql(`create table user_settings (user_id uuid primary key, sharekhan_access_token text, sharekhan_refresh_token text, sharekhan_token_generated_at timestamptz, sharekhan_token_expiry timestamptz, updated_at timestamptz)`)
const SK = '0123456789abcdef0123456789abcdef', key = createSecretKey(Buffer.from(SK)), gcm = createCipheriv('aes-256-gcm', key, Buffer.alloc(16))
const rt = Buffer.concat([gcm.update('REQ1|CUST9'), gcm.final(), gcm.getAuthTag()]).toString('base64')
globalThis.Deno.env.get = (k) => (k === 'SHAREKHAN_API_SECRET' ? SK : 'x'); let asked = 0
globalThis.fetch = async () => { asked++; return new Response(JSON.stringify({ status: 200, data: { token: 'SKTOKEN' } })) }
await import('../../supabase/functions/sharekhan-auth/index.ts')
ok([(await call(S, {}))[0], (await call(W, {}))[0], (await call(null, {}))[0], (await call(A, {}))[0]], [403, 403, 401, 200], 'who gets the Sharekhan login page')
for (const who of [S, W]) ok(await call(who, { action: 'complete_login', requestToken: rt }), [403, { error: 'Only the owner can connect Sharekhan.' }], 'nobody else can replace the feed login')
ok([asked, rows('select * from user_settings').length], [0, 0], 'nothing asked, nothing saved')
ok(await call(A, { action: 'complete_login', requestToken: rt }), [200, { success: true }], 'the owner can still log in'); ok(rows('select user_id, sharekhan_access_token t from user_settings'), [{ user_id: A, t: 'sealed:7' }], 'saved for him')
ok([(await call(A, { action: 'health' }))[1].status, (await call(S, { action: 'health' }))[1].status], ['AUTH_OK', 'AUTH_MISSING'], 'status as before')
const t = (s) => Date.parse(s + '+05:30'), iso = (s) => new Date(t(s)).toISOString()
ok([loggedInToday(iso('2027-01-01T05:59:00'), t('2027-01-01T09:00:00')), loggedInToday(iso('2027-01-01T06:01:00'), t('2027-01-01T09:00:00')), loggedInToday(iso('2026-12-31T08:00:00'), t('2027-01-01T05:00:00')), loggedInToday(null, 0)], [false, true, true, false], 'the 06:00 rule')
console.log(`broker connect ${n}/${n} OK`)
