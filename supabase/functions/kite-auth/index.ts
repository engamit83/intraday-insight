// kite-auth - Zerodha (Kite Connect) login from the PHONE (owner 11 Dec 2026: "make something that allow me to do from mobile").
//
// HOW: the Kite app's Redirect URL points HERE. Amit opens the Kite login link on his phone and logs in himself
// (password / TOTP typed only by him). Zerodha then sends the phone to this function with a one-time request_token.
// We swap it (with the secret, held only in Supabase secrets) for today's access token, store it encrypted in kite_session,
// and show "Login done". The laptop feed picks it up through feed-gateway (action 'kite_token') - no laptop step needed.
//
// RECORD ONLY: the token is used to READ prices. Nothing here (or anywhere in the app) places orders.
// Secrets needed (set by Amit in Supabase): KITE_API_KEY, KITE_API_SECRET, AUTH_ENCRYPTION_KEY (already exists).
// The access token is never logged and never shown on the page.

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.49.1'
// @ts-ignore - esm.sh serves crypto-js with a default export at runtime; the
// @types/crypto-js declaration uses `export =`, so a default import type-errors.
import CryptoJS from 'https://esm.sh/crypto-js@4.1.1'

// Plain text on purpose: Supabase rewrites text/html to text/plain on the default domain (docs: Edge Functions limits), so the phone shows these lines as they are.
const page = (title: string, msg: string, status = 200) =>
  new Response(`${title}\n\n${msg}\n`, { status, headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' } })

const esc = (s: string) => s.replace(/[<>&"]/g, '')

async function sha256hex(s: string): Promise<string> {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s))
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('')
}

Deno.serve(async (req) => {
  const u = new URL(req.url)
  const KEY = Deno.env.get('KITE_API_KEY')
  const SECRET = Deno.env.get('KITE_API_SECRET')
  const ENC = Deno.env.get('AUTH_ENCRYPTION_KEY')
  const url = Deno.env.get('SUPABASE_URL')
  const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')
  if (!KEY || !SECRET || !ENC || !url || !serviceKey) return page('Not set up yet', 'KITE_API_KEY / KITE_API_SECRET are missing in the Supabase secrets.', 500)

  // App status (owner 28 Dec 17:58 'switch for connect zerodha like sharekhan'): ?status=1 -> JSON with the time of the last saved login only
  // (never the token). logged_in_today = saved after 06:00 IST today (Kite cancels every token at 06:00 IST).
  if (u.searchParams.get('status') === '1') {
    const cors = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'content-type': 'application/json', 'cache-control': 'no-store' }
    if (req.method === 'OPTIONS') return new Response(null, { headers: cors })
    const sb = createClient(url, serviceKey)
    const { data } = await sb.from('kite_session').select('saved_at').eq('id', 1).maybeSingle()
    const saved = data?.saved_at ? new Date(data.saved_at).getTime() : 0
    const nowIst = new Date(Date.now() + 330 * 60_000)
    let cut = Date.UTC(nowIst.getUTCFullYear(), nowIst.getUTCMonth(), nowIst.getUTCDate(), 6, 0) - 330 * 60_000
    if (Date.now() < cut) cut -= 86_400_000
    return new Response(JSON.stringify({ saved_at: data?.saved_at ?? null, logged_in_today: saved >= cut }), { headers: cors })
  }

  // Convenience: opening this function with ?start=1 sends the phone to Zerodha's login page (the API key never appears in chat).
  if (u.searchParams.get('start') === '1') {
    return Response.redirect(`https://kite.zerodha.com/connect/login?v=3&api_key=${encodeURIComponent(KEY)}`, 302)
  }

  const rt = u.searchParams.get('request_token')
  const status = u.searchParams.get('status')
  if (status !== 'success' || !rt || !/^[A-Za-z0-9]{8,64}$/.test(rt)) return page('Zerodha login was not completed', 'Please open the login link again and log in.', 400)

  try {
    const checksum = await sha256hex(KEY + rt + SECRET)
    const r = await fetch('https://api.kite.trade/session/token', {
      method: 'POST',
      headers: { 'X-Kite-Version': '3', 'content-type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ api_key: KEY, request_token: rt, checksum }),
    })
    const j = await r.json().catch(() => ({}))
    const token = j?.data?.access_token
    if (!r.ok || typeof token !== 'string') throw new Error(j?.message || `HTTP ${r.status}`)

    const supabase = createClient(url, serviceKey)
    const { error } = await supabase.from('kite_session').upsert({
      id: 1,
      access_token_enc: CryptoJS.AES.encrypt(token, ENC).toString(),
      user_id: j.data.user_id ?? null,
      saved_at: new Date().toISOString(),
    })
    if (error) throw new Error('could not save: ' + error.message)
    const t = new Date(Date.now() + 330 * 60_000).toISOString().slice(11, 16)
    return page('Zerodha login done ✅', `Saved at ${t} IST. The laptop feed will pick it up by itself within a minute. You can close this page.`)
  } catch (e) {
    return page('Login failed', esc(String((e as Error).message)) + ' - please try the login link again.', 502)
  }
})
