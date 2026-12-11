// events.mjs - B1 (R-015): pre-open EVENT LIST for the Alpha #1 shadow. PAPER/RESEARCH ONLY - no orders, no live rule.
// Run ~08:35 IST on trading days (and again 09:05 as a retry). Fetches from NSE (same cookie + retry method as news-live.mjs, which works daily):
//   - board meetings (purpose contains 'Result') from 10 days back to today
//   - corporate announcements from the previous trading day to today (all subjects)
// Classifies with classify.mjs (identical to the research) and writes data\events-DAY.json:
//   { day, fetched_at, status:'OK'|'PARTIAL'|'FAILED'|'FALLBACK' (API failed, accepted fallback list used - R-017B), counts, tier1:[{sym, why:[...]}], tier2:[{sym, why:[...]}], errors:[...] }
// On FAILED/PARTIAL it sends one ntfy alert (same channel as the smart warning). Usage: node events.mjs [YYYY-MM-DD]
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { eventsByDay, isoOf } from './classify.mjs'
const here = path.dirname(fileURLToPath(import.meta.url))
const V0 = process.env.V0_DIR ?? path.join(here, '..', '..', '..', '..', 'live-feed')   // V0 app (READ ONLY: ticks, kite day candles, .env, holidays)
const OUT = process.env.OUT_DIR ?? path.join(here, '..')                                  // V0.1 app folder (all writes)
const envFile = path.join(V0, '.env')
if (fs.existsSync(envFile)) for (const line of fs.readFileSync(envFile, 'utf8').split(/\r?\n/)) {
  const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/)
  if (m && !line.trim().startsWith('#') && !(m[1] in process.env)) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '')
}
const ist = () => new Date(Date.now() + 330 * 60_000)
const DAY = process.argv[2] ?? ist().toISOString().slice(0, 10)
const dataDir = path.join(OUT, 'data'), logDir = path.join(OUT, 'logs')
fs.mkdirSync(logDir, { recursive: true }); fs.mkdirSync(dataDir, { recursive: true })
const say = (s) => { const l = `[${ist().toISOString().slice(11, 19)}] ${s}`; console.log(l); try { fs.appendFileSync(path.join(logDir, `events-${DAY}.log`), l + '\n') } catch {} }
const holidays = new Set(JSON.parse(fs.readFileSync([path.join(V0, 'nse-holidays.json'), path.join(V0, 'data', 'nse-holidays.json')].find((f) => fs.existsSync(f)), 'utf8')))
const addDays = (d, n) => new Date(Date.parse(d + 'T00:00:00Z') + n * 86400_000).toISOString().slice(0, 10)
const isTrading = (d) => { const w = new Date(d + 'T00:00:00Z').getUTCDay(); return w !== 0 && w !== 6 && !holidays.has(d) }
const tradingDays = []; for (let d = addDays(DAY, -40); d <= addDays(DAY, 10); d = addDays(d, 1)) if (isTrading(d)) tradingDays.push(d)
const prevDay = [...tradingDays].reverse().find((d) => d < DAY)
const dmy = (d) => d.split('-').reverse().join('-')
const UA = { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130 Safari/537.36', 'Accept-Language': 'en-US,en;q=0.9', Accept: '*/*' }
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const fetchFn = globalThis.__eventsFetch ?? fetch
let cookie = ''
async function refresh() { try { const r = await fetchFn('https://www.nseindia.com/', { headers: UA, signal: AbortSignal.timeout(30_000) }); cookie = (r.headers.getSetCookie?.() ?? []).map((c) => c.split(';')[0]).join('; ') } catch (e) { say(`! cookie refresh failed: ${e.message}`) } }
async function api(url) {
  for (let a = 1; a <= 4; a++) {
    if (!cookie) await refresh()
    try {
      const r = await fetchFn(url, { headers: { ...UA, Cookie: cookie, Referer: 'https://www.nseindia.com/' }, signal: AbortSignal.timeout(45_000) })
      if (r.status === 401 || r.status === 403) { cookie = ''; await sleep(3000 * a); continue }
      if (!r.ok) throw new Error(`HTTP ${r.status}`)
      const j = JSON.parse(await r.text()); return Array.isArray(j) ? j : (j.data ?? j.rows ?? [])
    } catch (e) { if (a === 4) throw e; cookie = ''; await sleep(3000 * a) }
  }
  throw new Error('no access')
}
async function ntfy(text) {
  try {
    if (!process.env.GATEWAY_URL) return
    const r = await fetch(process.env.GATEWAY_URL, { method: 'POST', headers: { 'content-type': 'application/json', 'x-job-token': process.env.FEED_TOKEN }, body: JSON.stringify({ action: 'open_trades' }), signal: AbortSignal.timeout(20_000) })
    const topic = (await r.json()).ntfyTopic; if (!topic) return
    await fetch(`https://ntfy.sh/${encodeURIComponent(topic)}`, { method: 'POST', body: text, headers: { Title: 'TRD App' }, signal: AbortSignal.timeout(8000) })
  } catch {}
}
const N = 'https://www.nseindia.com/api'
const errors = [], items = []
try {
  const b = await api(`${N}/corporate-board-meetings?index=equities&from_date=${dmy(addDays(DAY, -10))}&to_date=${dmy(DAY)}`)
  for (const o of b) items.push({ kind: 'board', sym: o.bm_symbol ?? o.symbol, date: isoOf(o.bm_date), time: '', text: String(o.bm_purpose ?? o.purpose ?? '') })
  say(`board meetings: ${b.length}`)
} catch (e) { errors.push(`board meetings: ${e.message}`) }
await sleep(1500)
try {
  const a = await api(`${N}/corporate-announcements?index=equities&from_date=${dmy(prevDay)}&to_date=${dmy(DAY)}`)
  for (const o of a) { const dt = String(o.an_dt ?? o.sort_date ?? ''); items.push({ kind: 'announcement', sym: o.symbol, date: isoOf(dt.slice(0, 11)) ?? dt.slice(0, 10), time: dt.slice(12, 20), text: String(o.desc ?? o.subject ?? '') }) }
  say(`announcements: ${a.length}`)
} catch (e) { errors.push(`announcements: ${e.message}`) }
const ev = eventsByDay(items, tradingDays).get(DAY) ?? new Map()
const pack = (tier) => [...ev].filter(([, f]) => f[tier]).map(([sym, f]) => ({ sym, why: Object.keys(f).filter((k) => f[k] === true && k !== 'tier1' && k !== 'tier2') }))
const status = errors.length === 0 ? 'OK' : errors.length === 2 ? 'FAILED' : 'PARTIAL'
const out = { day: DAY, prev_trading_day: prevDay, fetched_at: ist().toISOString().slice(0, 19), status, counts: { items: items.length }, tier1: pack('tier1'), tier2: pack('tier2'), errors }
out.counts.tier1 = out.tier1.length; out.counts.tier2 = out.tier2.length
if (status === 'OK') fs.writeFileSync(path.join(dataDir, `events-${DAY}.json`), JSON.stringify(out, null, 1))   // non-OK: written once below, after the fallback decision
say(`events ${DAY}: ${status} | tier1 ${out.counts.tier1} | tier2 ${out.counts.tier2}${errors.length ? ' | ' + errors.join('; ') : ''}`)
// R-017 (Copilot 8 Dec 22:30): fallback route, RECORD ONLY - runs every day (so it can be compared with the API list on days the API works);
// written to events-fallback-DAY.json, never to events-DAY.json, so the shadow does not use it until it is verified.
try {
  const { buildFallback } = await import('./rss-events.mjs')
  const fb = await buildFallback({ DAY, tradingDays, v0Data: path.join(V0, 'data'), ownData: dataDir, fetchFn, UA })
  // R-017B (Copilot 10 Dec 20:22): equivalence ACCEPTED - the fallback list is USED when the API fails, ONLY if the night was covered: the recorder polled
  // across midnight, OR this morning's RSS window overlaps the recorder's last item of the evening (laptop may be off at night). Without overnight coverage (Copilot rejected the 73% mode) the day stays FAILED.
  let cover = null
  try { const lg = fs.readFileSync(path.join(path.dirname(dataDir), 'logs', `rss-night-${DAY}.log`), 'utf8'); const first = lg.match(/^\[\d{4}-\d\d-\d\d (\d\d:\d\d)/m)?.[1]; const polls = (lg.match(/poll ok/g) ?? []).length; cover = { first_poll: first ?? null, polls_today: polls, overnight: !!first && first < '01:00' } } catch { cover = { first_poll: null, polls_today: 0, overnight: false } }
  // 11 Dec (Level 1): the RSS restarts at midnight (holds only today's items), so the R-017B-1 'overlap' test can never pass and is NOT used.
  // NIGHT COVERED = for EVERY calendar day from the previous trading day up to yesterday, the recorder logged a 'late poll ok' at >= 23:59
  // (that poll holds the whole day). Weekends/holidays included: a missed night -> FAILED (fail closed).
  const nights = []; for (let d = prevDay; d && d < DAY; d = addDays(d, 1)) nights.push(d)
  const late = nights.map((d) => { try { const lg = fs.readFileSync(path.join(path.dirname(dataDir), 'logs', `rss-night-${d}.log`), 'utf8'); return { day: d, late_poll: /late poll ok at 23:59/.test(lg) } } catch { return { day: d, late_poll: false } } })
  cover.nights = late
  cover.overnight = nights.length > 0 && late.every((x) => x.late_poll)
  if (cover.overnight) cover.by = `late 23:59 poll on ${nights.join(', ')}`
  fb.coverage = cover
  cover.overlap = fb.window?.overlap ?? false // logged only (cannot pass since 11 Dec finding)
  fs.writeFileSync(path.join(dataDir, `events-fallback-${DAY}.json`), JSON.stringify(fb, null, 1))
  const use = status !== 'OK' && cover.overnight && (fb.counts.recorded_items > 0 || fb.counts.night_items > 0)
  say(`fallback ${DAY} (${use ? 'USED as the event list' : 'record only'}): rss ${fb.counts.rss_items} items, night ${fb.counts.night_items}, recorded ${fb.counts.recorded_items} | tier1 ${fb.counts.tier1} | tier2 ${fb.counts.tier2} | night coverage ${cover.overnight ? 'OK' : 'MISSING'} (first poll today ${cover.first_poll ?? '-'}, ${cover.polls_today} polls)${fb.errors.length ? ' | ' + fb.errors.join('; ') : ''}`)
  if (use) {
    const out2 = { ...out, status: 'FALLBACK', source: 'NSE archive RSS + night recorder + V0 recorded NSE-ANN (equivalence accepted R-017B)', api_status: status, coverage: cover, counts: { items: fb.counts.classified_items, tier1: fb.tier1.length, tier2: fb.tier2.length }, tier1: fb.tier1, tier2: fb.tier2 }
    fs.writeFileSync(path.join(dataDir, `events-${DAY}.json`), JSON.stringify(out2, null, 1))
  }
} catch (e) { say(`! fallback failed: ${e.message}`) }
if (status !== 'OK' && !fs.existsSync(path.join(dataDir, `events-${DAY}.json`))) fs.writeFileSync(path.join(dataDir, `events-${DAY}.json`), JSON.stringify(out, null, 1))
if (status !== 'OK' && !fs.readFileSync(path.join(dataDir, `events-${DAY}.json`), 'utf8').includes('"FALLBACK"')) await ntfy(`Alpha shadow: NSE event list ${status} for ${DAY} (${errors.join('; ')}). Shadow is blind for Tier 1 until it works.`)
