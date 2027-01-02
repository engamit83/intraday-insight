// v0-watch - phone alerts for V0 (APP-BUILD step 6, 28 Dec). Replaces the "feed is OFF" alert that stopped when the old paper-trader job was switched off.
// Cron every 5 minutes on weekdays (header x-job-token = internal_job_tokens 'cron'). Reads only; places no trades and changes no trade data.
//   08:30-09:14  Zerodha not logged in today            -> login reminder with the link (at most every 20 min)
//   09:25-15:25  no update from the laptop for 6+ min    -> "feed is OFF" (at most every 30 min); once it returns -> "feed is back" (29 Dec); both name the open trades (2 Jan)
//   15:40-16:00  once: the day's result
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'
import { notify } from '../_shared/notify.ts'
import { decide } from './rules.ts'

const json = (b: unknown, status = 200) => new Response(JSON.stringify(b), { status, headers: { 'Content-Type': 'application/json' } })
function same(a: string, b: string) { if (a.length !== b.length) return false; let d = 0; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i); return d === 0 }

Deno.serve(async (req) => {
  if (req.method !== 'POST') return json({ error: 'POST only' }, 405)
  const url = Deno.env.get('SUPABASE_URL')!
  const sb = createClient(url, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!)
  const provided = req.headers.get('x-job-token') ?? ''
  if (provided.length < 32) return json({ error: 'Unauthorized' }, 401)
  const { data: row } = await sb.from('internal_job_tokens').select('token').eq('name', 'cron').maybeSingle()
  const expected = (row as { token?: string } | null)?.token
  if (typeof expected !== 'string' || !same(provided, expected)) return json({ error: 'Unauthorized' }, 401)

  const now = Date.now()
  const day = new Date(now + 330 * 60_000).toISOString().slice(0, 10)
  const lastSent = (key: string) => sb.from('system_logs').select('created_at').eq('source', 'notify').eq('message', `${key}-${day}`).order('created_at', { ascending: false }).limit(1).maybeSingle()
  // alerts go to one phone (Amit's), so they are about his engine only: the user of the 'feed' token
  const { data: own, error: ownErr } = await sb.from('internal_job_tokens').select('user_id').eq('name', 'feed').maybeSingle()
  const owner = (own as { user_id?: string } | null)?.user_id
  if (ownErr || !owner) return json({ error: 'owner unknown' }, 500)
  const [k, d, off, back, op] = await Promise.all([
    sb.from('kite_session').select('saved_at').eq('id', 1).maybeSingle(),
    sb.from('v0_days').select('updated_at, net_rs, open_count, closed_count, picks').eq('user_id', owner).eq('day', day).maybeSingle(),
    lastSent('feed-off'), lastSent('feed-back'),
    sb.from('v0_trades').select('symbol').eq('user_id', owner).eq('day', day).eq('is_open', true),
  ])
  const at = (r: { data: { created_at: string } | null }) => (r.data ? Date.parse(r.data.created_at) : null)
  if (k.error || d.error) return json({ error: 'read failed' }, 500) // unknown is not the same as "off": no false alert
  const a = decide({ now, savedAt: k.data?.saved_at ? Date.parse(k.data.saved_at) : null, dayRow: d.data ?? null, loginUrl: `${url}/functions/v1/kite-auth?start=1`, offAt: at(off), backAt: at(back),
    open: op.error ? null : (op.data ?? []).map((t: { symbol: string }) => t.symbol) })
  const sent = a ? await notify(sb, a.text, { key: a.key, everyMin: a.everyMin }) : false
  return json({ ok: true, alert: a?.key ?? null, sent })
})
