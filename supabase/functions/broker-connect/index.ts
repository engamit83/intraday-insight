// broker-connect - each member connects his OWN Zerodha account (APP-BUILD step 5). Separate from kite-auth, which is Amit's price-feed login.
// POST with the user's own app sign-in:
//   { action: 'status' }                                   -> { connected, client_id, key_end, logged_in_today, saved_at }
//   { action: 'save', client_id, api_key, api_secret }     -> keys of the user's own Kite app (secret stored encrypted, never sent back)
//   { action: 'start' }                                    -> { url } Zerodha's own login page; the password is typed only there
//   { action: 'remove' }                                   -> deletes the user's own keys + login
// GET ?status=success&request_token=..&state=..            -> Zerodha sends the phone back here after the login (the Kite app's Redirect URL)
// NO ORDERS: this only stores the login. Nothing reads it yet.
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'
import { corsHeaders, verifyAuth } from '../_shared/auth.ts'
import { loggedInToday, loginUrl, open, seal, sha256hex } from './kite.ts'

const json = (b: unknown, status = 200) => new Response(JSON.stringify(b), { status, headers: { ...corsHeaders, 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } })
const page = (t: string, status = 200) => new Response(t + '\n', { status, headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' } })
const B = 'zerodha'
const str = (v: unknown) => (typeof v === 'string' ? v.trim() : '')

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response(null, { headers: corsHeaders })
  const ENC = Deno.env.get('AUTH_ENCRYPTION_KEY')
  if (!ENC) return json({ error: 'server not set up' }, 500)
  const sb = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!)
  const now = Date.now()

  if (req.method === 'GET') {
    const q = new URL(req.url).searchParams, rt = q.get('request_token') ?? '', state = q.get('state') ?? ''
    if (q.get('status') !== 'success' || !/^[A-Za-z0-9]{8,64}$/.test(rt) || !/^[a-f0-9]{64}$/.test(state)) return page('Zerodha login was not completed. Open the app and press Log in again.', 400)
    // one login page = one use: the state is cleared in the same step that finds it
    const { data: a, error } = await sb.from('broker_accounts').update({ login_state_hash: null, login_state_until: null }).eq('login_state_hash', await sha256hex(state))
      .gt('login_state_until', new Date(now).toISOString()).select('user_id, client_id, api_key, api_secret_enc').maybeSingle()
    if (error) return page('Something went wrong. Please try again.', 500)
    if (!a) return page('This login page is too old or was already used. Open the app and press Log in again.', 400)
    try {
      const secret = await open(a.api_secret_enc, ENC, `${a.user_id}|${B}|secret`)
      const r = await fetch('https://api.kite.trade/session/token', { method: 'POST', headers: { 'X-Kite-Version': '3', 'content-type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({ api_key: a.api_key, request_token: rt, checksum: await sha256hex(a.api_key + rt + secret) }) })
      const d = (await r.json().catch(() => null))?.data
      if (!r.ok || typeof d?.access_token !== 'string') return page('Zerodha did not accept the login. Check the API key and secret in the app, then log in again.', 502)
      if (d.user_id !== a.client_id) return page(`This login belongs to another Zerodha client ID than the one saved in the app (${a.client_id}). Nothing was saved.`, 403)
      // api_key too: keys changed while the login page was open -> this login is for the old app and is not saved
      const { data: w, error: e2 } = await sb.from('broker_accounts').update({ access_token_enc: await seal(d.access_token, ENC, `${a.user_id}|${B}|token`), token_saved_at: new Date(now).toISOString() })
        .eq('user_id', a.user_id).eq('broker', B).eq('api_key', a.api_key).select('user_id').maybeSingle()
      if (e2 || !w) return page('The login could not be saved. Open the app and press Log in again.', 500)
      return page('Zerodha login done. You can close this page and go back to the app.\nTrades stay paper trades.')
    } catch { return page('The login could not be finished. Open the app and press Log in again.', 502) }
  }

  if (req.method !== 'POST') return json({ error: 'POST only' }, 405)
  const me = await verifyAuth(req)
  if (!me.authenticated || !me.userId) return json({ error: 'Please sign in' }, 401)
  const { data: m, error: mErr } = await sb.from('v0_members').select('role').eq('user_id', me.userId).maybeSingle()
  if (mErr) return json({ error: 'could not check your account' }, 500)
  if (!m) return json({ error: 'This is not open for your account yet' }, 403)
  const b = await req.json().catch(() => ({}))
  const mine = () => sb.from('broker_accounts').select('client_id, api_key, token_saved_at').eq('user_id', me.userId).eq('broker', B).maybeSingle()

  if (b.action === 'status') {
    const { data: a, error } = await mine()
    if (error) return json({ error: 'could not read' }, 500)
    return json(a ? { connected: true, client_id: a.client_id, key_end: a.api_key.slice(-4), logged_in_today: loggedInToday(a.token_saved_at, now), saved_at: a.token_saved_at } : { connected: false })
  }
  if (b.action === 'save') {
    const client = str(b.client_id).toUpperCase(), key = str(b.api_key), secret = str(b.api_secret)
    if (!/^[A-Z0-9]{4,12}$/.test(client)) return json({ error: 'The client ID looks wrong' }, 400)
    if (!/^[A-Za-z0-9]{8,64}$/.test(key)) return json({ error: 'The API key looks wrong' }, 400)
    if (!/^[A-Za-z0-9]{8,64}$/.test(secret)) return json({ error: 'The API secret looks wrong' }, 400)
    const { error } = await sb.from('broker_accounts').upsert({ user_id: me.userId, broker: B, client_id: client, api_key: key, api_secret_enc: await seal(secret, ENC, `${me.userId}|${B}|secret`),
      access_token_enc: null, token_saved_at: null, login_state_hash: null, login_state_until: null, updated_at: new Date(now).toISOString() }, { onConflict: 'user_id,broker' })
    return error ? json({ error: 'could not save' }, 500) : json({ ok: true })
  }
  if (b.action === 'start') {
    const state = [...crypto.getRandomValues(new Uint8Array(32))].map((x) => x.toString(16).padStart(2, '0')).join('')
    const { data: a, error } = await sb.from('broker_accounts').update({ login_state_hash: await sha256hex(state), login_state_until: new Date(now + 10 * 60_000).toISOString() })
      .eq('user_id', me.userId).eq('broker', B).select('api_key').maybeSingle()
    if (error) return json({ error: 'could not start the login' }, 500)
    return a ? json({ url: loginUrl(a.api_key, state) }) : json({ error: 'Save your Kite keys first' }, 409)
  }
  if (b.action === 'remove') {
    const { error } = await sb.from('broker_accounts').delete().eq('user_id', me.userId).eq('broker', B)
    return error ? json({ error: 'could not remove' }, 500) : json({ ok: true })
  }
  return json({ error: 'unknown action' }, 400)
})
