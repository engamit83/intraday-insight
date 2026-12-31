// v0-trades-upload.mjs - sends the LIVE V0 paper trades to the app so Amit can check them on the phone (owner 28 Dec 18:14).
// READ ONLY on the live side: it only reads <live>\data\sip-state-DAY.json (written by the live engine) and posts a copy to the
// app's v0-trades function with the laptop's existing feed token (from <live>\.env, read by this program, never printed).
// It never changes the engine, the feed or any trading file. Runs from shadow-live-start.bat (task V0-ShadowLive, 09:05), stops at 15:45.
// Undo: remove its line from shadow-live-start.bat (or delete this file).
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url'
const HERE = path.dirname(fileURLToPath(import.meta.url))
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d }
const LIVE = arg('--live', 'D:\\intraday\\live-feed')
const nowIst = () => new Date(Date.now() + 5.5 * 3600e3)
const DAY = arg('--day', nowIst().toISOString().slice(0, 10))
const ONCE = process.argv.includes('--once')
const env = {}
try { for (const line of fs.readFileSync(path.join(LIVE, '.env'), 'utf8').split(/\r?\n/)) { const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/); if (m && !line.trim().startsWith('#')) env[m[1]] = m[2].replace(/^["']|["']$/g, '') } } catch {}
const TOKEN = env.FEED_TOKEN, GW = env.GATEWAY_URL
const URL_ = GW ? GW.replace(/feed-gateway\/?$/, 'v0-trades') : null
const log = (s) => { try { fs.appendFileSync(path.join(HERE, `v0-upload-${DAY}.log`), `[${nowIst().toISOString().slice(11, 19)}] ${s}\r\n`) } catch {} }
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const secIst = () => { const d = nowIst(); return d.getUTCHours() * 3600 + d.getUTCMinutes() * 60 }

// 31 Dec (Amit 09:27: the Trades screen looked broken because it was empty): why each of today's stocks was not traded.
// Only words the live engine already wrote in sip-state (skipWhy, breadthSkip). 'none' = the engine noted no reason: still waiting, or no break by 10:15 (the screen decides by the clock).
export function whyOf(p, tradedSyms) {
  if (tradedSyms.has(p.sym)) return 'traded'
  if (p.breadthSkip) return 'market'
  const w = Object.keys(p.skipWhy ?? {})
  return w.some((x) => x.startsWith('trap filter')) ? 'trap' : w.some((x) => x.startsWith('circuit')) ? 'circuit' : w.length ? 'other' : 'none'
}
export function buildPayload(day, st) {
  const by = new Map()
  for (const t of st.closed ?? []) by.set(`${t.sym}|${t.inTs}`, { ...t, open: false })
  for (const t of st.trades ?? []) { const k = `${t.sym}|${t.inTs}`; const o = by.get(k); if (o) o.re = !!t.re; else if (t.inTs) by.set(k, { ...t, open: t.exit == null, re: !!t.re }) }
  const trades = [...by.values()].map((t) => ({ sym: t.sym, dir: t.dir, re: !!t.re, entry: t.entry, inTs: t.inTs, stop: t.stop, qty: t.qty, exit: t.exit ?? null, outTs: t.outTs ?? null,
    reason: t.reason ?? null, netRs: t.netRs ?? null, R: t.R ?? null, lastPrice: t.lastPrice ?? null, open: !!t.open, breadth: t.breadth ?? null }))
  return { day, status: typeof st.status === 'string' ? st.status : null, picks: (st.picks ?? []).map((p) => ({ sym: p.sym, dir: p.dir, why: whyOf(p, new Set(trades.map((t) => t.sym))) })), trades }
}

async function main() {
  if (!TOKEN || !URL_) { log('no FEED_TOKEN / GATEWAY_URL in .env - nothing sent'); return }
  const F = path.join(LIVE, 'data', `sip-state-${DAY}.json`)
  let last = 0
  for (;;) {
    try {
      const m = fs.existsSync(F) ? fs.statSync(F).mtimeMs : 0
      // feed light in the app (28 Dec): also post once a minute while the live ticks file is still growing (< 2 min old),
      // so the app's 'Feed live' = the laptop feed is really receiving prices; feed stopped -> no posts -> app shows 'Feed OFF'
      const T = path.join(LIVE, 'data', `ticks-${DAY}.csv`)
      const tickFresh = fs.existsSync(T) && Date.now() - fs.statSync(T).mtimeMs < 120_000
      if (m && (m !== last || tickFresh)) {
        const body = buildPayload(DAY, JSON.parse(fs.readFileSync(F, 'utf8')))
        const r = await fetch(URL_, { method: 'POST', headers: { 'content-type': 'application/json', 'x-job-token': TOKEN }, body: JSON.stringify(body) })
        const j = await r.json().catch(() => ({}))
        if (r.ok) { last = m; log(`sent ${body.trades.length} trades (${body.picks.length} picks)`) } else log(`app said ${r.status} ${j.error ?? ''}`)
      }
    } catch (e) { log('error ' + String(e.message).slice(0, 120)) }
    if (ONCE || secIst() > 15 * 3600 + 45 * 60) break
    await sleep(60_000)
  }
}
if (!process.argv.includes('--lib')) main()
