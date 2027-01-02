// V0.2 D3 (registered d768d34, 2 Jan 2027): one-time download of 1-minute candles for the H12-type events on stocks NOT in the research bundle (point-in-time re-score).
// RESEARCH DATA ONLY - no trading, no orders. Reads V0's Kite key + today's login IN THIS PROGRAM ONLY (same pattern as V0.4 s1-live.mjs); they are never printed or written.
// Input : data\pit-request.csv (sym,day,...)   Output: data\pit\pit-minutes.csv (sym,day,time,open,high,low,close,volume), data\pit\pit-progress.log, data\pit\pit-done.json
// Started by v02-live.mjs at the end of a live day (from 16:15 IST, after V0's own 15:35 candle pull), or by hand: node v02-pit-download.mjs
// Resumable: events already in pit-minutes.csv (or marked empty in pit-empty.txt) are skipped. >= 0.7 s between requests.
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url'

const HERE = path.dirname(fileURLToPath(import.meta.url))
const FEED = process.env.V0_FEED_DIR || 'D:\\intraday\\live-feed'
const OUT = path.join(HERE, 'data'), PIT = path.join(OUT, 'pit')
const REQ = path.join(OUT, 'pit-request.csv'), MIN = path.join(PIT, 'pit-minutes.csv'), EMPTY = path.join(PIT, 'pit-empty.txt')
const DONE = path.join(PIT, 'pit-done.json'), PLOG = path.join(PIT, 'pit-progress.log')
const GAP_MS = Number(process.env.V02_PIT_GAP_MS || 700)
const istNow = () => new Date(Date.now() + 330 * 60000).toISOString()
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const hide = (s) => String(s).replace(/access_token=[^&\s]+/g, 'access_token=***').replace(/token [^\s:]+:[^\s]+/g, 'token ***')

export function pitPending() { return fs.existsSync(REQ) && !fs.existsSync(DONE) }

function loginToday() {   // today's login only (saved after 06:00 IST), read by this program only
  try { const j = JSON.parse(fs.readFileSync(path.join(FEED, 'data', 'kite-token.json'), 'utf8')); const six = Date.parse(`${istNow().slice(0, 10)}T06:00:00+05:30`)
    return j.access_token && Date.parse(j.saved) >= six ? j.access_token : null } catch { return null }
}
function apiKey() {
  let KEY = process.env.KITE_API_KEY; const envF = path.join(FEED, '.env')
  if (!KEY && fs.existsSync(envF)) for (const line of fs.readFileSync(envF, 'utf8').split(/\r?\n/)) { const m = line.match(/^\s*KITE_API_KEY\s*=\s*(.*?)\s*$/); if (m) KEY = m[1].replace(/^["']|["']$/g, '') }
  return KEY
}
function csvSplit(l) { const o = []; let cur = '', q = false; for (const ch of l) { if (ch === '"') q = !q; else if (ch === ',' && !q) { o.push(cur); cur = '' } else cur += ch } o.push(cur); return o }
function instruments() {   // latest kite-instruments-DATE.csv written by V0 (read only): NSE EQ tradingsymbol -> instrument_token
  const d = path.join(FEED, 'data'), f = fs.readdirSync(d).filter((x) => /^kite-instruments-\d{4}-\d{2}-\d{2}\.csv$/.test(x)).sort().pop(); const m = new Map()
  if (!f) return m
  const L = fs.readFileSync(path.join(d, f), 'utf8').split(/\r?\n/), h = L[0].split(','), it = h.indexOf('instrument_token'), ts = h.indexOf('tradingsymbol'), ty = h.indexOf('instrument_type'), sg = h.indexOf('segment')
  for (const ln of L.slice(1)) { const c = csvSplit(ln); if (c.length < h.length) continue; if (c[sg] === 'NSE' && c[ty] === 'EQ') m.set(c[ts], c[it]) }
  return m
}

export async function runPit(log = console.log, fetchImpl = globalThis.fetch) {
  fs.mkdirSync(PIT, { recursive: true })
  const plog = (s) => { const l = `[${istNow().slice(0, 19).replace('T', ' ')}] ${s}`; fs.appendFileSync(PLOG, l + '\n'); log('pit: ' + s) }
  if (!pitPending()) return plog('nothing to do (no request or already done)')
  const TOK = process.env.V02_PIT_FAKE ? 'fake' : loginToday(), KEY = process.env.V02_PIT_FAKE ? 'fake' : apiKey()
  if (!TOK || !KEY) return plog('no Zerodha login from today (or no key) - skipped, will try again at the end of the next live day')
  const H = { 'X-Kite-Version': '3', Authorization: `token ${KEY}:${TOK}` }
  const req = fs.readFileSync(REQ, 'utf8').trim().split(/\r?\n/).slice(1).map((l) => l.split(',')).map((c) => ({ sym: c[0], day: c[1] }))
  const have = new Set()
  if (fs.existsSync(MIN)) for (const l of fs.readFileSync(MIN, 'utf8').split(/\r?\n/)) { const c = l.split(','); if (c[1]) have.add(c[0] + '|' + c[1]) }
  else fs.writeFileSync(MIN, 'sym,day,time,open,high,low,close,volume\n')
  if (fs.existsSync(EMPTY)) for (const l of fs.readFileSync(EMPTY, 'utf8').split(/\r?\n/)) if (l) have.add(l.split(',').slice(0, 2).join('|'))
  const ins = instruments(); let ok = 0, empty = 0, fail = 0, noTok = 0, n = 0
  const todo = req.filter((r) => !have.has(r.sym + '|' + r.day))
  plog(`start: ${req.length} events, ${req.length - todo.length} already done, ${todo.length} to fetch, ${ins.size} NSE EQ instruments`)
  for (const r of todo) {
    n++
    const tok = ins.get(r.sym) || ins.get(r.sym + '-BE')
    if (!tok) { noTok++; fs.appendFileSync(EMPTY, `${r.sym},${r.day},no-instrument\n`); continue }
    let res = null
    for (let i = 0; i < 4 && !res; i++) {
      try {
        const rr = await fetchImpl(`https://api.kite.trade/instruments/historical/${tok}/minute?from=${r.day}+09:15:00&to=${r.day}+15:30:00`, { headers: H, signal: AbortSignal.timeout(60_000) })
        if (rr.status === 403) { plog('login refused (403) - stopped, will resume at the end of the next live day'); return }
        if (rr.status === 429) { await sleep(5000 * (i + 1)); continue }
        if (rr.ok) res = await rr.json(); else await sleep(1500 * (i + 1))
      } catch (e) { await sleep(1500 * (i + 1)) }
    }
    const cs = res?.data?.candles
    if (!cs) fail++
    else if (!cs.length) { empty++; fs.appendFileSync(EMPTY, `${r.sym},${r.day},no-candles\n`) }
    else { ok++; fs.appendFileSync(MIN, cs.map((c) => `${r.sym},${r.day},${String(c[0]).slice(0, 19).replace('T', ' ')},${c[1]},${c[2]},${c[3]},${c[4]},${c[5]}`).join('\n') + '\n') }
    if (n % 100 === 0) plog(`${n}/${todo.length} (saved ${ok}, empty ${empty}, failed ${fail}, no instrument ${noTok})`)
    await sleep(GAP_MS)
  }
  plog(`finished: saved ${ok}, empty ${empty}, failed ${fail}, no instrument ${noTok}`)
  if (!fail) fs.writeFileSync(DONE, JSON.stringify({ at: istNow(), requested: req.length, saved: ok, empty, noInstrument: noTok }))
  else plog(`${fail} failed - pit-done.json NOT written, they are retried at the end of the next live day`)
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) runPit().catch((e) => console.log('pit ERROR ' + hide(e.message)))
