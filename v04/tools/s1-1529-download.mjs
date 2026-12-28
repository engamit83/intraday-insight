// v04/tools/s1-1529-download.mjs - V0.4: each stock's LAST one-minute candle of every day (15:29, or 15:14 before 7 Dec 2026) for every day (needed for the S1 FINAL P4 no-trade filter:
// today's open inside yesterday's 15:29 candle = no trade). READ ONLY from Zerodha, no orders. Keys/token read by this program only, never printed.
// Usage: node s1-1529-download.mjs [--expiry=2026-12-29] [--from=2026-11-15] [--to=2026-12-28]
// Writes v04\data\s1\EXPIRY\stocks\SYM-1529.csv (date,open,high,low,close,volume) + progress line in progress-1529.log. Safe to re-run (skips done files).
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const here = path.dirname(fileURLToPath(import.meta.url))
const arg = (n, d) => { const a = process.argv.find((x) => x.startsWith(`--${n}=`)); return a ? a.split('=')[1] : d }
const V0 = process.env.V0_LIVE_FEED_DIR || 'D:\\intraday\\live-feed'
const EXP = arg('expiry', '2026-12-29'), FROM = arg('from', '2026-11-15'), TO = arg('to', '2026-12-28')
const DIR = path.join(here, '..', 'data', 's1', EXP), SD = path.join(DIR, 'stocks'), LOG = path.join(DIR, 'progress-1529.log')
const say = (m) => { const l = `[${new Date(Date.now() + 330 * 60_000).toISOString().slice(0, 19).replace('T', ' ')}] ${m}`; console.log(l); fs.appendFileSync(LOG, l + '\n') }
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

const envF = path.join(V0, '.env')
if (fs.existsSync(envF)) for (const line of fs.readFileSync(envF, 'utf8').split(/\r?\n/)) { const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/); if (m && !line.trim().startsWith('#') && !(m[1] in process.env)) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '') }
const KEY = process.env.KITE_API_KEY
let TOKEN = null; try { TOKEN = JSON.parse(fs.readFileSync(path.join(V0, 'data', 'kite-token.json'), 'utf8')).access_token } catch { /* none */ }
if (!KEY || !TOKEN) { console.log('No Zerodha key/login on this laptop - run kite-login.bat first.'); process.exit(1) }
const H = { 'X-Kite-Version': '3', Authorization: `token ${KEY}:${TOKEN}` }
let lastErr = ''
const get = async (url) => { for (let i = 0; i < 4; i++) { const r = await fetch(url, { headers: H, signal: AbortSignal.timeout(60_000) }).catch((e) => { lastErr = String(e.message); return null })
  if (r && !r.ok) lastErr = `HTTP ${r.status} ${(await r.text().catch(() => '')).slice(0, 120)}`
  if (r?.status === 403) { say('403 - Zerodha login expired. Run kite-login.bat, then start this again.'); process.exit(1) } if (r?.ok) return r.json(); await sleep(1500 * (i + 1)) } return null }

const man = JSON.parse(fs.readFileSync(path.join(DIR, 'manifest.json'), 'utf8'))
const nse = await (await fetch('https://api.kite.trade/instruments/NSE', { headers: H })).text()
const tok = new Map(); for (const l of nse.split('\n').slice(1)) { const p = l.split(','); if (p[9] === 'EQ' && p[11] === 'NSE') tok.set(p[2], p[0]) }
say(`15:29 candles ${FROM}..${TO} for ${Object.keys(man.stocks).length} stocks`)
let done = 0, skipped = 0
const TODAY = new Date(Date.now() + 330 * 60_000).toISOString().slice(0, 10)
const addDays = (d, n) => new Date(Date.parse(d) + n * 86400_000).toISOString().slice(0, 10)
for (const name of Object.keys(man.stocks)) {
  const f = path.join(SD, `${name}-1529.csv`)
  if (fs.existsSync(f)) { const txt = fs.readFileSync(f, 'utf8'); const first = txt.split('\n')[1]?.slice(0, 10) || '9999'; if (txt.startsWith('date,open,high,low,close,volume,time') && first <= addDays(FROM, 7)) { skipped++; continue } } // complete already
  const t = tok.get(name); if (!t) { say(`${name}: no NSE token`); continue }
  const rows = []
  for (let a = FROM; a <= TO; a = addDays(a, 10)) { // Zerodha cuts long minute requests short -> 10-day pieces
    const b = addDays(a, 9) < TO ? addDays(a, 9) : TO
    const j = await get(`https://api.kite.trade/instruments/historical/${t}/minute?from=${a}+09:15:00&to=${b}+15:30:00`)
    const n = (j?.data?.candles ?? []).length; if (Object.keys(man.stocks).indexOf(name) < 3) if (false) { const cc = j?.data?.candles ?? []; const hm = new Map(); for (const c of cc) { const k = c[0].slice(11, 16); hm.set(k, (hm.get(k) || 0) + 1) } say(`${name} ${a}..${b}: ${j ? n + ' candles, first ' + cc[0]?.[0] + ' last ' + cc.at(-1)?.[0] + ' | 15:29 x' + (hm.get('15:29') || 0) + ' | sample times ' + [...hm.keys()].slice(0, 4).join(' ') + ' .. ' + [...hm.keys()].slice(-3).join(' ') : 'FAILED ' + lastErr}`) }
    // LAST candle of each day (S1 FINAL: 'yesterday's last candle') - before 7 Dec 2026 Zerodha's last minute is 15:14, later 15:29
    const last = new Map(); for (const c of j?.data?.candles ?? []) last.set(c[0].slice(0, 10), c)
    for (const [d, c] of last) if (d !== TODAY) rows.push(`${d},${c[1]},${c[2]},${c[3]},${c[4]},${c[5]},${c[0].slice(11, 16)}`)
    await sleep(380)
  }
  fs.writeFileSync(f, 'date,open,high,low,close,volume,time\n' + [...new Set(rows)].sort().join('\n') + '\n'); done++
  if (done % 25 === 0) say(`${done} stocks done`)
}
say(`15:29 DOWNLOAD DONE: ${done} new, ${skipped} already there`)
