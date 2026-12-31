// v0-trades - the laptop sends the live V0 paper trades here (owner 28 Dec 18:14: check the trades from the phone).
// Auth: header x-job-token = the 'feed' token the laptop already uses for feed-gateway (internal_job_tokens); another user's engine = 'feed-...'.
// POST { day: 'YYYY-MM-DD', status, picks: [{sym,dir,why?}], trades: [{ sym, dir, re, entry, inTs, stop, qty, exit, outTs, reason, netRs, R, lastPrice, open, breadth }] }
// Paper only: nothing here places orders. Only this function writes v0_days / v0_trades.
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'
import { corsHeaders } from '../_shared/auth.ts'

const json = (b: unknown, status = 200) => new Response(JSON.stringify(b), { status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } })
function same(a: string, b: string) { if (a.length !== b.length) return false; let d = 0; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i); return d === 0 }
const WHY = new Set(['traded', 'market', 'trap', 'circuit', 'other', 'none']) // why a picked stock was (not) traded, 31 Dec; an older laptop file sends none of these
const num = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) ? v : null)
const ts = (v: unknown) => (typeof v === 'number' && v > 1e12 ? new Date(v).toISOString() : null)

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response(null, { headers: corsHeaders })
  if (req.method !== 'POST') return json({ error: 'POST only' }, 405)
  const sb = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!)
  const provided = req.headers.get('x-job-token') ?? ''
  if (provided.length < 32) return json({ error: 'Unauthorized' }, 401)
  const { data: toks, error: tokErr } = await sb.from('internal_job_tokens').select('name, token, user_id').like('name', 'feed%')
  if (tokErr) return json({ error: 'token check failed' }, 500)
  // each user's engine has its own token, and the token alone decides whose rows are written (a user named in the body is ignored)
  const me = ((toks ?? []) as { name: string; token: string; user_id: string | null }[]).find((t) => (t.name === 'feed' || t.name.startsWith('feed-')) && same(provided, t.token))
  if (!me) return json({ error: 'Unauthorized' }, 401)
  if (!me.user_id) return json({ error: 'this token belongs to no user' }, 403)

  const b = await req.json().catch(() => ({}))
  if (typeof b.day !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(b.day)) return json({ error: 'bad day' }, 400)
  const trades = Array.isArray(b.trades) ? b.trades.slice(0, 200) : []
  const rows = trades.filter((t: any) => typeof t?.sym === 'string' && /^[A-Z0-9&\-]{1,30}$/.test(t.sym) && (t.dir === 'BUY' || t.dir === 'SELL')).map((t: any) => ({
    user_id: me.user_id, id: `${b.day}|${t.sym}|${t.inTs ?? 0}`, day: b.day, symbol: t.sym, dir: t.dir, reentry: !!t.re,
    entry: num(t.entry), entry_time: ts(t.inTs), stop: num(t.stop), qty: num(t.qty), exit: num(t.exit), exit_time: ts(t.outTs),
    reason: typeof t.reason === 'string' ? t.reason.slice(0, 40) : null, net_rs: num(t.netRs), r: num(t.R), last_price: num(t.lastPrice),
    is_open: !!t.open, breadth: num(t.breadth), updated_at: new Date().toISOString(),
  }))
  if (rows.length) { const { error } = await sb.from('v0_trades').upsert(rows, { onConflict: 'user_id,id' }); if (error) return json({ error: error.message }, 500) }
  const closed = rows.filter((r: any) => !r.is_open)
  const picks = Array.isArray(b.picks) ? b.picks.slice(0, 20).map((p: any) => ({ sym: String(p?.sym ?? '').slice(0, 30), dir: p?.dir === 'SELL' ? 'SELL' : 'BUY', ...(WHY.has(p?.why) ? { why: p.why } : {}) })) : []
  const { error } = await sb.from('v0_days').upsert({ user_id: me.user_id, day: b.day, status: typeof b.status === 'string' ? b.status.slice(0, 200) : null, picks,
    net_rs: closed.reduce((s: number, r: any) => s + (r.net_rs ?? 0), 0), open_count: rows.length - closed.length, closed_count: closed.length, updated_at: new Date().toISOString() }, { onConflict: 'user_id,day' })
  if (error) return json({ error: error.message }, 500)
  return json({ ok: true, trades: rows.length })
})
