// pg-client.mjs - TEST ONLY: the few supabase-js calls v0-trades uses, run against a scratch Postgres through psql.
import { execFileSync } from 'node:child_process'
const psql = (q) => { try { return execFileSync('psql', ['-qAtX', '-v', 'ON_ERROR_STOP=1', '-1', '-f', '-'], { input: q, encoding: 'utf8', stdio: ['pipe', 'pipe', 'pipe'] }) } catch (e) { throw new Error(String(e.stderr || e)) } }
export const sql = (q) => void psql(q)
export const rows = (q, before = '') => JSON.parse(psql(`${before} select coalesce(json_agg(x), '[]') from (${q}) x;`).trim())
const lit = (v) => v === null || v === undefined ? 'null' : typeof v === 'object' ? `'${JSON.stringify(v).replace(/'/g, "''")}'` : `'${String(v).replace(/'/g, "''")}'`
const answer = (f) => { try { return { data: f(), error: null } } catch (e) { return { data: null, error: { message: e.message } } } }
const clause = (w) => w.length ? ` where ${w.map(([c, op, v]) => `${c} ${op} ${lit(v)}`).join(' and ')}` : ''
// update / delete / select with filters, run when awaited, as supabase-js does
const chain = (t, verb, vals) => { const w = []; let cols = verb === 'select' ? vals : null
  const run = () => answer(() => verb === 'select' ? rows(`select ${cols} from public.${t}${clause(w)}`)
    : JSON.parse(psql(`with x as (${verb === 'delete' ? `delete from public.${t}` : `update public.${t} set ${Object.entries(vals).map(([c, v]) => `${c} = ${lit(v)}`)}`}${clause(w)} returning ${cols ?? '1'}) select coalesce(json_agg(x), '[]') from x;`).trim()))
  const q = { select: (c) => { cols = c; return q }, then: (a, b) => Promise.resolve(run()).then(a, b),
    maybeSingle: async () => { const r = run(); return r.error ? r : r.data.length > 1 ? { data: null, error: { message: 'more than one row' } } : { data: r.data[0] ?? null, error: null } } }
  for (const [n, op] of [['eq', '='], ['gt', '>'], ['like', 'like']]) q[n] = (c, v) => { w.push([c, op, v]); return q }
  return q }
export const createClient = () => ({
  auth: { getUser: async (tok) => /^jwt-/.test(tok) ? { data: { user: { id: tok.slice(4) } }, error: null } : { data: { user: null }, error: { message: 'bad token' } } },
  from: (t) => ({ insert: async () => ({ data: null, error: null }), select: (c) => chain(t, 'select', c), update: (v) => chain(t, 'update', v), delete: () => chain(t, 'delete'),
  upsert: async (r, { onConflict }) => answer(() => { const list = [r].flat(), k = Object.keys(list[0])
    sql(`insert into public.${t} (${k}) values ${list.map((o) => `(${k.map((c) => lit(o[c]))})`)} on conflict (${onConflict}) do update set ${k.map((c) => `${c} = excluded.${c}`)}`); return null }),
}) })
