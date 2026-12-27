// s1-download.mjs - V0.4 "Strategies", S1 past check: save Zerodha 1-MINUTE candles of stock options (ACTIVE contracts only - Zerodha keeps
// nothing after expiry) + their underlying stocks, morning window 09:14-09:40 only. RECORD ONLY - no orders, no trading calls.
// Usage (on the laptop):  node s1-download.mjs [--expiry=YYYY-MM-DD] [--top=30] [--band=3]
//   --expiry  option expiry to download (default: the nearest stock-option expiry from today)
//   --top     how many stocks: the F&O stocks with the highest option volume (last session, Zerodha quote) - ranking saved to a file
//   --band    strikes each side of the day's at-the-money strike to keep (default 3)
// Login: reads KITE_API_KEY from D:\intraday\live-feed\.env and today's token from D:\intraday\live-feed\data\kite-token.json (same as V0's
// kite-day.mjs; nothing is printed or copied). Needs today's Zerodha login (kite-login.bat). V0 files are only READ, never changed.
// Output: v04\data\s1\EXPIRY\  ranking.csv, stocks\SYM-day.csv, stocks\SYM-min.csv, options\TRADINGSYMBOL.csv, manifest.json, progress.log
// Re-run safe: files already saved are skipped. Kite limits: 3 historical requests/s, 1 quote request/s, 60 days of minute data per request.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const here = path.dirname(fileURLToPath(import.meta.url))
const LIVE = process.env.V0_LIVE_FEED_DIR || 'D:\\intraday\\live-feed'
const arg = (k, d) => { const a = process.argv.find((x) => x.startsWith(`--${k}=`)); return a ? a.split('=')[1] : d }
const TOP = +arg('top', 30), BAND = +arg('band', 3)
const WIN_FROM = '09:14', WIN_TO = '09:40'
const INDEX_NAMES = new Set(['NIFTY', 'BANKNIFTY', 'FINNIFTY', 'MIDCPNIFTY', 'NIFTYNXT50', 'SENSEX', 'BANKEX'])
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const istNow = () => new Date(Date.now() + 330 * 60_000)
const ymd = (d) => d.toISOString().slice(0, 10)

// ---- pure helpers (also used by the offline self-test) ----
export const csvSplit = (l) => { const o = []; let cur = '', q = false; for (const ch of l) { if (ch === '"') q = !q; else if (ch === ',' && !q) { o.push(cur); cur = '' } else cur += ch } o.push(cur); return o }
export function parseInstruments(text) {
  const lines = text.split(/\r?\n/).filter((l) => l.trim()); const head = csvSplit(lines[0]).map((s) => s.trim()); const ix = (n) => head.indexOf(n)
  return lines.slice(1).map((l) => { const p = csvSplit(l.trim()); return {
    token: p[ix('instrument_token')], ts: (p[ix('tradingsymbol')] || '').replace(/"/g, ''), name: (p[ix('name')] || '').replace(/"/g, ''),
    expiry: p[ix('expiry')] || '', strike: +p[ix('strike')] || 0, lot: +p[ix('lot_size')] || 0, type: p[ix('instrument_type')], seg: p[ix('segment')], exch: p[ix('exchange')] } })
}
export function nearestExpiry(opts, today) { const e = [...new Set(opts.map((o) => o.expiry).filter((x) => x && x >= today))].sort(); return e[0] }
export function strikesNear(strikes, price, band) {
  const s = [...strikes].sort((a, b) => a - b); if (!s.length) return []
  let k = 0; for (let i = 1; i < s.length; i++) if (Math.abs(s[i] - price) < Math.abs(s[k] - price)) k = i
  return s.slice(Math.max(0, k - band), k + band + 1)
}
export const inWindow = (t) => { const hm = t.slice(11, 16); return hm >= WIN_FROM && hm <= WIN_TO }
export function chunks60(from, to) { const out = []; let a = new Date(from + 'T00:00:00Z'); const end = new Date(to + 'T00:00:00Z')
  while (a <= end) { const b = new Date(Math.min(a.getTime() + 59 * 86400_000, end.getTime())); out.push([ymd(a), ymd(b)]); a = new Date(b.getTime() + 86400_000) } return out }

if (process.argv.includes('--selftest')) { selftest(); process.exit(0) }

// ---- login (read only from V0's folder; never printed) ----
let KEY = process.env.KITE_API_KEY
const envFile = path.join(LIVE, '.env')
if (!KEY && fs.existsSync(envFile)) for (const line of fs.readFileSync(envFile, 'utf8').split(/\r?\n/)) { const m = line.match(/^\s*KITE_API_KEY\s*=\s*(.*?)\s*$/); if (m) KEY = m[1].replace(/^["']|["']$/g, '') }
const tokFile = path.join(LIVE, 'data', 'kite-token.json')
if (!KEY || !fs.existsSync(tokFile)) { console.log('Zerodha key or login file not found in ' + LIVE + ' - nothing done.'); process.exit(1) }
const H = { 'X-Kite-Version': '3', Authorization: `token ${KEY}:${JSON.parse(fs.readFileSync(tokFile, 'utf8')).access_token}` }

async function get(url, tries = 5) {
  for (let i = 0; i < tries; i++) {
    try {
      const r = await fetch(url, { headers: H, signal: AbortSignal.timeout(60_000) })
      if (r.status === 429) { await sleep(2000 * (i + 1)); continue }
      if (r.status === 403) throw new Error('403 - Zerodha login expired. Run kite-login.bat, then start this again.')
      if (!r.ok) throw new Error(`HTTP ${r.status}`)
      return r
    } catch (e) { if (String(e.message).startsWith('403') || i === tries - 1) throw e; await sleep(1500 * (i + 1)) }
  }
}

const today = ymd(istNow())
const base = path.join(here, '..', 'data', 's1')
fs.mkdirSync(base, { recursive: true })
let logf = path.join(base, 'progress.log')
const say = (m) => { const l = `[${istNow().toISOString().slice(0, 19).replace('T', ' ')}] ${m}`; console.log(l); fs.appendFileSync(logf, l + '\n') }

try { await get('https://api.kite.trade/user/profile') } catch (e) { say('STOP: ' + e.message); process.exit(1) }

const nfoText = await (await get('https://api.kite.trade/instruments/NFO')).text()
const nseText = await (await get('https://api.kite.trade/instruments/NSE')).text()
fs.writeFileSync(path.join(base, `instruments-NFO-${today}.csv`), nfoText)
const nse = parseInstruments(nseText).filter((x) => x.seg === 'NSE' && x.type === 'EQ')
const eqToken = new Map(nse.map((x) => [x.ts, x.token]))
const allOpts = parseInstruments(nfoText).filter((x) => x.seg === 'NFO-OPT' && (x.type === 'CE' || x.type === 'PE') && !INDEX_NAMES.has(x.name) && eqToken.has(x.name))
const EXP = arg('expiry', nearestExpiry(allOpts, today))
if (!EXP) { say('STOP: no stock-option expiry found'); process.exit(1) }
const dir = path.join(base, EXP); fs.mkdirSync(path.join(dir, 'stocks'), { recursive: true }); fs.mkdirSync(path.join(dir, 'options'), { recursive: true })
logf = path.join(dir, 'progress.log')
const opts = allOpts.filter((x) => x.expiry === EXP)
const names = [...new Set(opts.map((o) => o.name))]
say(`S1 download start: expiry ${EXP}, ${names.length} stocks with options, ${opts.length} option contracts; top ${TOP}, band +/-${BAND}`)

// 1) rank stocks by option volume of the last session (Zerodha quote, 1 request/s, 200 per request)
let ranking
const rankFile = path.join(dir, 'ranking.csv')
if (fs.existsSync(rankFile)) ranking = fs.readFileSync(rankFile, 'utf8').trim().split('\n').slice(1).map((l) => { const p = l.split(','); return { name: p[0], vol: +p[1], oi: +p[2] } }).sort((a, b) => (b.vol - a.vol) || (b.oi - a.oi))
else {
  const vol = new Map(), oi = new Map()
  for (let i = 0; i < opts.length; i += 200) {
    const part = opts.slice(i, i + 200)
    const q = await (await get('https://api.kite.trade/quote?' + part.map((o) => 'i=' + encodeURIComponent('NFO:' + o.ts)).join('&'))).json()
    for (const o of part) { const d = q.data?.['NFO:' + o.ts]; if (!d) continue; vol.set(o.name, (vol.get(o.name) || 0) + (d.volume || 0) * 1); oi.set(o.name, (oi.get(o.name) || 0) + (d.oi || 0)) }
    await sleep(1100)
  }
  ranking = names.map((n) => ({ name: n, vol: vol.get(n) || 0, oi: oi.get(n) || 0 })).sort((a, b) => (b.vol - a.vol) || (b.oi - a.oi)) // at night Zerodha quote volume is 0 -> open interest decides the order
  fs.writeFileSync(rankFile, 'name,option_volume_last_session,option_oi\n' + ranking.map((r) => `${r.name},${r.vol},${r.oi}`).join('\n') + '\n')
  say(`ranking saved (${ranking.length} stocks); top ${TOP}: ${ranking.slice(0, TOP).map((r) => r.name).join(' ')}`)
}
const chosen = ranking.slice(0, TOP).map((r) => r.name)

// 2) per stock: day candles + morning minute candles; strikes needed = ATM +/- BAND on every day's open
const FROM = ymd(new Date(new Date(EXP + 'T00:00:00Z').getTime() - 110 * 86400_000)), TO = EXP < today ? EXP : today
const manifest = { expiry: EXP, created: today, window: `${WIN_FROM}-${WIN_TO}`, band: BAND, top: TOP, stocks: {} }
let req = 0
for (const name of chosen) {
  const tok = eqToken.get(name), myOpts = opts.filter((o) => o.name === name)
  const strikes = [...new Set(myOpts.map((o) => o.strike))]
  const dayF = path.join(dir, 'stocks', `${name}-day.csv`), minF = path.join(dir, 'stocks', `${name}-min.csv`)
  try {
    if (!fs.existsSync(dayF)) {
      const j = await (await get(`https://api.kite.trade/instruments/historical/${tok}/day?from=${FROM}+00:00:00&to=${TO}+23:59:59`)).json(); req++
      fs.writeFileSync(dayF, 'date,open,high,low,close,volume\n' + (j.data?.candles ?? []).map((c) => `${c[0].slice(0, 10)},${c[1]},${c[2]},${c[3]},${c[4]},${c[5]}`).join('\n') + '\n'); await sleep(400)
    }
    if (!fs.existsSync(minF)) {
      const rows = []
      for (const [a, b] of chunks60(FROM, TO)) { const j = await (await get(`https://api.kite.trade/instruments/historical/${tok}/minute?from=${a}+09:00:00&to=${b}+15:35:00`)).json(); req++
        for (const c of j.data?.candles ?? []) if (inWindow(c[0])) rows.push(`${c[0].slice(0, 16)},${c[1]},${c[2]},${c[3]},${c[4]},${c[5]}`); await sleep(400) }
      fs.writeFileSync(minF, 'time,open,high,low,close,volume\n' + rows.join('\n') + '\n')
    }
  } catch (e) { say(`${name} stock: FAILED (${e.message})`); if (String(e.message).startsWith('403')) process.exit(1); continue }
  const days = fs.readFileSync(dayF, 'utf8').trim().split('\n').slice(1).map((l) => l.split(',')).filter((p) => p.length > 4)
  const need = new Set(); for (const p of days) for (const k of strikesNear(strikes, +p[1], BAND)) need.add(k)
  const pick = myOpts.filter((o) => need.has(o.strike))
  let saved = 0, empty = 0
  for (const o of pick) {
    const f = path.join(dir, 'options', `${o.ts}.csv`); if (fs.existsSync(f)) { saved++; continue }
    try {
      const rows = []
      for (const [a, b] of chunks60(FROM, TO)) { const j = await (await get(`https://api.kite.trade/instruments/historical/${o.token}/minute?from=${a}+09:00:00&to=${b}+15:35:00&oi=1`)).json(); req++
        for (const c of j.data?.candles ?? []) if (inWindow(c[0])) rows.push(`${c[0].slice(0, 16)},${c[1]},${c[2]},${c[3]},${c[4]},${c[5]},${c[6] ?? ''}`); await sleep(400) }
      if (!rows.length) empty++
      fs.writeFileSync(f, 'time,open,high,low,close,volume,oi\n' + rows.join('\n') + '\n'); saved++
    } catch (e) { say(`${o.ts}: FAILED (${e.message})`); if (String(e.message).startsWith('403')) process.exit(1) }
  }
  manifest.stocks[name] = { lot: myOpts[0]?.lot, days: days.length, strikes_kept: [...need].sort((a, b) => a - b), contracts: pick.length, saved, empty }
  fs.writeFileSync(path.join(dir, 'manifest.json'), JSON.stringify(manifest, null, 1))
  say(`${name}: ${days.length} days, ${pick.length} option contracts (${saved} saved, ${empty} empty), requests so far ${req}`)
}
say(`S1 DOWNLOAD DONE: expiry ${EXP}, ${chosen.length} stocks, requests ${req}. Files in ${dir}`)

function selftest() {
  const t = 'instrument_token,exchange_token,tradingsymbol,name,last_price,expiry,strike,tick_size,lot_size,instrument_type,segment,exchange\n' +
    '1,1,RELIANCE26DEC1300CE,"RELIANCE",0,2026-12-29,1300,0.05,500,CE,NFO-OPT,NFO\n2,2,RELIANCE26DEC1320PE,"RELIANCE",0,2026-12-29,1320,0.05,500,PE,NFO-OPT,NFO\n' +
    '3,3,NIFTY26DEC24000CE,"NIFTY",0,2026-12-29,24000,0.05,75,CE,NFO-OPT,NFO\n4,4,RELIANCE27JAN1300CE,"RELIANCE",0,2027-01-26,1300,0.05,500,CE,NFO-OPT,NFO\n'
  const p = parseInstruments(t), ok = (c, m) => { if (!c) { console.log('SELFTEST FAIL: ' + m); process.exit(1) } }
  ok(p.length === 4 && p[0].name === 'RELIANCE' && p[0].strike === 1300 && p[0].type === 'CE' && p[0].seg === 'NFO-OPT', 'parse')
  ok(nearestExpiry(p.filter((x) => x.name === 'RELIANCE'), '2026-12-28') === '2026-12-29', 'expiry')
  ok(nearestExpiry(p, '2026-12-30') === '2027-01-26', 'expiry after')
  ok(JSON.stringify(strikesNear([1280, 1300, 1320, 1340, 1360, 1380], 1331, 1)) === '[1320,1340,1360]', 'strikes')
  ok(JSON.stringify(strikesNear([1280, 1300], 1500, 3)) === '[1280,1300]', 'strikes edge')
  ok(inWindow('2026-12-24T09:14:00+0530') && inWindow('2026-12-24T09:40:00+0530') && !inWindow('2026-12-24T09:41:00+0530') && !inWindow('2026-12-24T09:13:00+0530'), 'window')
  const ch = chunks60('2026-09-10', '2026-12-28'); ok(ch.length === 2 && ch[0][0] === '2026-09-10' && ch[0][1] === '2026-11-08' && ch[1][0] === '2026-11-09' && ch[1][1] === '2026-12-28', 'chunks ' + JSON.stringify(ch))
  console.log('SELFTEST OK')
}
