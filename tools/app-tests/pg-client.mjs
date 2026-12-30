// pg-client.mjs - TEST ONLY: the few supabase-js calls v0-trades uses, run against a scratch Postgres through psql.
import { execFileSync } from 'node:child_process'
const psql = (q) => { try { return execFileSync('psql', ['-qAtX', '-v', 'ON_ERROR_STOP=1', '-1', '-f', '-'], { input: q, encoding: 'utf8', stdio: ['pipe', 'pipe', 'pipe'] }) } catch (e) { throw new Error(String(e.stderr || e)) } }
export const sql = (q) => void psql(q)
export const rows = (q, before = '') => JSON.parse(psql(`${before} select coalesce(json_agg(x), '[]') from (${q}) x;`).trim())
const lit = (v) => v === null || v === undefined ? 'null' : typeof v === 'object' ? `'${JSON.stringify(v).replace(/'/g, "''")}'` : `'${String(v).replace(/'/g, "''")}'`
const answer = (f) => { try { return { data: f(), error: null } } catch (e) { return { data: null, error: { message: e.message } } } }
export const createClient = () => ({ from: (t) => ({
  select: (cols) => ({ like: async (c, v) => answer(() => rows(`select ${cols} from public.${t} where ${c} like ${lit(v)}`)) }),
  upsert: async (r, { onConflict }) => answer(() => { const list = [r].flat(), k = Object.keys(list[0])
    sql(`insert into public.${t} (${k}) values ${list.map((o) => `(${k.map((c) => lit(o[c]))})`)} on conflict (${onConflict}) do update set ${k.map((c) => `${c} = excluded.${c}`)}`); return null }),
}) })
