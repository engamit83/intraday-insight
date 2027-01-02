// V0.2 live paper program - strategy V2-A (results day + gap reaction, ORB15). PAPER ONLY, never places orders.
// Reads V0's files READ-ONLY (ticks, minute candles, NSE announcements); writes only under v02/app/{data,logs}.
// Usage:
//   node v02-live.mjs live                         -> today, follows the growing ticks file until 15:35
//   node v02-live.mjs replay YYYY-MM-DD [--ticks file(.csv|.gz)] [--cands file.json] [--force SYM,SYM]
//        --cands: JSON {SYM:{atr20,pclose,to20}} = results candidates (skips own events/stats; used to validate vs research)
//        --force: trade exactly these symbols (skips selection)
//   node v02-live.mjs pack                         -> only packs finished kite day folders into data\\kday (28 Dec 2026, S2 input)
//   node v02-live.mjs events YYYY-MM-DD                -> only prints that day's results events (check mode, no trading)
// Rules are FROZEN (v02/REGISTER.md H0c + C1 + T1; 13 Dec: no top-5 cap = H12 PASS). Change only with a new register entry.
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib'; import readline from 'node:readline'
import { fileURLToPath } from 'node:url'

const HERE = path.dirname(fileURLToPath(import.meta.url))
const FEED = process.env.V0_FEED_DIR || 'D:\\intraday\\live-feed'          // V0 folder - read only
const DATA = path.join(FEED, 'data'); const V01DATA = process.env.V01_DATA_DIR || path.join(HERE, '..', '..', 'v01', 'app', 'data')   // V0.1 night RSS - read only
const OUT = path.join(HERE, 'data'); const LOGS = path.join(HERE, 'logs')
fs.mkdirSync(OUT, { recursive: true }); fs.mkdirSync(LOGS, { recursive: true })
const R = { minTurnoverCr: 25, minPrice: 50, atrDays: 20, react: 0.5, topN: Infinity,   // H12 (13 Dec 2026): every qualifying results stock, no per-day cap
  lateFeed: '09:16:00',          // a stock whose first tick is after this has no true open -> not traded (feed-late guard, 13 Dec audit)
  stopAtr: 0.5, trailAt: 1.5, trailBy: 1.0,
  risk: 2500, slipSide: 0.00015, rangeEnd: '09:30:00', lastEntry: '13:00:00', squareOff: '15:15:00', finish: '15:35:00' }

const mode = process.argv[2] || 'live'
const arg = (k) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : null }
const istNow = () => new Date(Date.now() + 330 * 60000).toISOString()
const DAY = mode === 'replay' || mode === 'events' ? process.argv[3] : istNow().slice(0, 10)
const logFile = path.join(LOGS, `v02-${mode}-${DAY}.log`)
const log = (s) => { const l = `[${istNow().slice(11, 19)}] ${s}`; console.log(l); fs.appendFileSync(logFile, l + '\n') }
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
let doneToday = false
// Holidays = V0's list (read only) + V0.2's own list for years V0's file does not cover yet (19 Dec 2026: V0's list ends 2026; nse-holidays-v02.json, near-certain 2027 dates only)
function holidays() { let a = []; try { a = JSON.parse(fs.readFileSync(path.join(DATA, 'nse-holidays.json'), 'utf8')) } catch {}
  try { a = a.concat(JSON.parse(fs.readFileSync(path.join(HERE, 'nse-holidays-v02.json'), 'utf8')).dates || []) } catch {}
  return [...new Set(a)] }

function statutory(P) {   // Zerodha intraday equity, round trip on position value P (checked 8 Dec 2026)
  const brok = 2 * Math.min(20, 0.0003 * P), stt = 0.00025 * P, txn = 2 * 0.0000322 * P, sebi = 2 * 1e-6 * P, stamp = 0.00003 * P
  return brok + stt + txn + sebi + stamp + 0.18 * (brok + txn + sebi)
}

// ---------- daily stats from V0's Zerodha minute candles (data\kite\day\DATE\SYM.csv) ----------
function dailyStats(day) {
  const dir = path.join(DATA, 'kite', 'day'); if (!fs.existsSync(dir)) return {}
  const hol = new Set(holidays())
  const days = fs.readdirSync(dir).filter((d) => /^\d{4}-\d{2}-\d{2}$/.test(d) && d < day && !hol.has(d) && ![0, 6].includes(new Date(d + 'T00:00:00Z').getUTCDay())
    && fs.readdirSync(path.join(dir, d)).some((f) => f.endsWith('.csv'))).sort().slice(-R.atrDays)   // skip holidays / empty folders (10 Nov bug)
  const cacheF = path.join(OUT, 'daily-cache.json'); let cache = {}
  try { cache = JSON.parse(fs.readFileSync(cacheF, 'utf8')) } catch {}
  for (const d of days) {
    if (cache[d]) continue
    const rows = {}
    for (const f of fs.readdirSync(path.join(dir, d))) {
      if (!f.endsWith('.csv')) continue
      const lines = fs.readFileSync(path.join(dir, d, f), 'utf8').trim().split(/\r?\n/).slice(1)
      let hi = -Infinity, lo = Infinity, cl = 0, to = 0
      for (const ln of lines) { const [, , h, l, c, v] = ln.split(','); hi = Math.max(hi, +h); lo = Math.min(lo, +l); cl = +c; to += +c * +v }
      if (lines.length >= 30 && cl > 0) rows[f.slice(0, -4)] = [hi, lo, cl, to / 1e7]
    }
    cache[d] = rows
  }
  for (const k of Object.keys(cache)) if (!days.includes(k)) delete cache[k]
  fs.writeFileSync(cacheF, JSON.stringify(cache))
  const out = {}
  if (days.length < R.atrDays) log(`WARN only ${days.length} days of candles for ATR`)
  const syms = new Set(days.flatMap((d) => Object.keys(cache[d] || {})))
  for (const s of syms) {
    const rs = days.map((d) => cache[d]?.[s]).filter(Boolean); if (rs.length < R.atrDays - 5) continue   // allow a few missing days
    const atr20 = rs.reduce((a, r) => a + (r[0] - r[1]) / r[2], 0) / rs.length, to20 = rs.reduce((a, r) => a + r[3], 0) / rs.length
    out[s] = { atr20, to20, pclose: rs[rs.length - 1][2] }
  }
  return out
}

// ---------- 28 Dec 2026: pack V0's finished Zerodha minute-candle days (data\kite\day\DATE\SYM.csv, read only) into ONE file per day ----------
// v02\app\data\kday\kday-DATE.bin, same format as the research bundles ("SYM<TAB>NBYTES\n" + gzip csv) -> the evening session can copy a day in one
// file (a day folder = ~530 small files) for the S2 shadow (REGISTER S2) and data checks. Runs only at the live start before 09:14, never changes a trade,
// any error is logged and ignored. Days before 2026-11-01 and today are skipped; a day already packed is skipped.
function packDays() {
  const dir = path.join(DATA, 'kite', 'day'), od = path.join(OUT, 'kday'); if (!fs.existsSync(dir)) return
  fs.mkdirSync(od, { recursive: true }); let n = 0
  for (const d of fs.readdirSync(dir).filter((x) => /^\d{4}-\d{2}-\d{2}$/.test(x) && x >= '2026-11-01' && x < DAY).sort()) {
    const of = path.join(od, `kday-${d}.bin`); if (fs.existsSync(of)) continue
    if (mode === 'live' && istNow().slice(11, 19) >= '09:14:00') { log('pack: stopped at 09:14, rest next day'); break }
    const files = fs.readdirSync(path.join(dir, d)).filter((f) => f.endsWith('.csv')).sort(); if (!files.length) continue
    const parts = []
    for (const f of files) { const gz = zlib.gzipSync(fs.readFileSync(path.join(dir, d, f))); parts.push(Buffer.from(`${f.slice(0, -4)}\t${gz.length}\n`, 'utf8'), gz) }
    fs.writeFileSync(of + '.tmp', Buffer.concat(parts)); fs.renameSync(of + '.tmp', of); n++
  }
  if (n) log(`pack: ${n} kite day folders packed into data\\kday`)
}

// ---------- results events from V0's NSE announcement recorder (data\news-live-*.jsonl) ----------
const MON = { Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5, Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11 }
const dmy = (s) => { const m = /(\d{1,2})-([A-Za-z]{3})-(\d{4})(?:\s+(\d{2}):(\d{2})(?::(\d{2}))?)?/.exec(s || ''); if (!m) return null
  return `${m[3]}-${String(MON[m[2]] + 1).padStart(2, '0')}-${m[1].padStart(2, '0')}` + (m[4] ? ` ${m[4]}:${m[5]}:${m[6] || '00'}` : '') }
const norm = (s) => (s || '').toUpperCase().replace(/&/g, ' AND ').replace(/\b(LIMITED|LTD|THE)\b\.?/g, '').replace(/[^A-Z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim()
function nameMap() {
  const f = fs.readdirSync(DATA).filter((x) => /^kite-instruments-\d{4}-\d{2}-\d{2}\.csv$/.test(x)).sort().pop(); const m = new Map(), syms = new Set()
  try { for (const [name, sym] of Object.entries(JSON.parse(fs.readFileSync(path.join(HERE, 'nse-names.json'), 'utf8')))) m.set(norm(name), sym) } catch {}   // NSE full names (same style as the RSS titles)
  if (!f) return { m, syms }
  for (const ln of fs.readFileSync(path.join(DATA, f), 'utf8').split(/\r?\n/).slice(1)) {
    const c = ln.match(/("([^"]*)"|[^,]*)/g)?.filter((x, i, a) => i % 2 === 0) ; if (!c || c.length < 12) continue
    const sym = c[2], name = (c[3] || '').replace(/"/g, ''), seg = c[10], typ = c[9]
    if (seg === 'NSE' && typ === 'EQ') { syms.add(sym); if (!m.has(norm(name))) m.set(norm(name), sym) }
  }
  return { m, syms }
}
function prevTradingDay(day) {
  const hol = new Set(holidays())
  let d = new Date(day + 'T00:00:00Z')
  do { d = new Date(d.getTime() - 86400000) } while ([0, 6].includes(d.getUTCDay()) || hol.has(d.toISOString().slice(0, 10)))
  return d.toISOString().slice(0, 10)
}
function resultsEvents(day) {
  const { m, syms } = nameMap(); const prev = prevTradingDay(day)
  const from = `${prev} 15:30:00`, to = `${day} 09:15:00`, ev = new Map(), cal = new Map()
  // T3 (18 Dec 2026): V0's recorder runs only ~09:04-15:37, but ~85% of H12 events are results filed the previous EVENING. V0.1's night RSS
  // recorder (v01\app\data\rss-night-DAY.jsonl, every 10 min 15:30-23:59, read only) holds those filings -> read both sources (same NSE-ANN items).
  const files = fs.readdirSync(DATA).filter((x) => /^news-live-\d{4}-\d{2}-\d{2}\.jsonl$/.test(x) && x.slice(10, 20) <= day).sort().map((x) => path.join(DATA, x))
  try { files.push(...fs.readdirSync(V01DATA).filter((x) => /^rss-night-\d{4}-\d{2}-\d{2}\.jsonl$/.test(x) && x.slice(10, 20) <= day).sort().map((x) => path.join(V01DATA, x))) } catch {}
  for (const f of files) for (const ln of fs.readFileSync(f, 'utf8').split(/\r?\n/)) {
    if (!ln.trim()) continue; let j; try { j = JSON.parse(ln) } catch { continue }
    const it = j.item || {}; if (j.kind !== 'announcement' && !(j.kind === undefined && it.src === 'NSE-ANN')) continue
    let sym = m.get(norm(it.title)); const pre = (it.link || '').split('/').pop().split('_')[0].toUpperCase()
    if (!sym && syms.has(pre)) sym = pre
    if (!sym) continue
    const ts = dmy(it.date), desc = it.desc || ''
    if (ts && ts >= from && ts < to && /Financial Result|Outcome of Board Meeting/i.test(desc)) ev.set(sym, 'filing ' + ts)
    const bm = /Board Meeting to be held on (\d{1,2}-[A-Za-z]{3}-\d{4})[^|]*Financial Result/i.exec(desc)
    if (bm && dmy(bm[1]) === day) ev.set(sym, 'board meeting today')
    if (bm && dmy(bm[1]) >= prev && dmy(bm[1]) < day) cal.set(sym, 'board meeting ' + dmy(bm[1]))
  }
  // H29 (19 Dec 2026, PASS): if the evening(s) since the previous close were NOT fully recorded, add 'first trading day after a results board meeting'
  // as a fallback event (+0.095R on 2,441 history trades; recovers 83% of H12 trades). Only on gap days - H12 itself is unchanged.
  const gap = eveningGap(prev, day)
  if (gap) { let n = 0; for (const [s, w] of cal) if (!ev.has(s)) { ev.set(s, 'H29 fallback: ' + w); n++ }
    log(`evening recording gap (${gap}) -> H29 calendar fallback added ${n} events`) }
  return ev
}
// A gap = for some calendar date from the previous trading day up to yesterday, V0.1's night RSS recorder made no successful poll at or after 23:30 IST
// (its log v01\app\logs\rss-night-DATE.log, read only). The NSE RSS holds the whole day's items, so a late poll recovers the day; only the stretch after the
// last poll until midnight is lost (the feed resets each morning).
function eveningGap(prev, day) {
  const bad = [], LG = path.join(V01DATA, '..', 'logs')
  for (let d = new Date(prev + 'T00:00:00Z'); d.toISOString().slice(0, 10) < day; d = new Date(d.getTime() + 86400000)) {
    const c = d.toISOString().slice(0, 10); let last = ''
    try { for (const ln of fs.readFileSync(path.join(LG, `rss-night-${c}.log`), 'utf8').split(/\r?\n/)) { const m = /^\[(\d{4}-\d{2}-\d{2} \d{2}:\d{2}):\d{2}\] poll ok/.exec(ln); if (m && m[1].startsWith(c)) last = m[1].slice(11) } } catch {}
    if (!last) bad.push(c + ' no poll'); else if (last < '23:30') bad.push(c + ' last poll ' + last)
  }
  return bad.join(', ')
}

// ---------- tick engine (identical in live and replay) ----------
// T6 (29 Dec 2026): the official open (= research's 09:15 candle open) is the opening-auction price, which V0's ticks file does not hold (its first tick comes seconds later;
// 4 tick days: first tick = official open only 12-36% of stocks, H12 qualifier wrong for ~1 in 3 stocks). V0's pre-open file (preopen-DAY.csv, written live 09:00-09:15) last price
// before 09:15 = the official open for 100% of 1,497 stock-days -> use it as the open (and as part of the 09:15-09:30 range, like the candle). No pre-open price -> first tick (logged).
function preOpen(file, syms) {
  const po = {}; if (!file || !fs.existsSync(file)) return po
  for (const ln of fs.readFileSync(file, 'utf8').split(/\r?\n/).slice(1)) { const c = ln.split(','); if (c.length < 3 || !syms.has(c[1]) || !(c[0] < '09:15:00')) continue; const px = +c[2]; if (px > 0) po[c[1]] = px }
  return po
}
function makeEngine(cands, force, po = {}) {
  const st = new Map(); for (const s of Object.keys(cands)) st.set(s, { open: null, t0: null, rh: -Infinity, rl: Infinity, lastBid: 0, lastOff: 0, lastPx: 0 })
  let selected = null; const trades = [], pos = new Map()
  function select() {
    if (force) return force.filter((s) => st.has(s))
    const rows = []
    for (const [s, x] of st) { const c = cands[s]; if (!x.open) continue
      if (x.t0 > R.lateFeed) { log(`SKIP ${s}: first tick ${x.t0} (feed late, no true open)`); continue }
      const react = Math.abs(x.open / c.pclose - 1) / c.atr20; if (react >= R.react) rows.push([s, react]) }
    rows.sort((a, b) => b[1] - a[1]); return rows.slice(0, Number.isFinite(R.topN) ? R.topN : rows.length).map((r) => r[0])
  }
  function close(s, p, px, t, why) {
    const qty = p.qty, gross = p.side * (px - p.e) * qty, value = p.e * qty
    const cost = statutory(value) + R.slipSide * 2 * value, net = gross - cost
    trades.push({ day: DAY, sym: s, side: p.side > 0 ? 'BUY' : 'SELL', entry_time: p.t, entry: p.e, qty, stop0: +p.stop0.toFixed(2), exit_time: t, exit: px, why,
      gross: +gross.toFixed(2), cost: +cost.toFixed(2), net: +net.toFixed(2), R: +(net / (p.d * qty)).toFixed(3) })
    pos.delete(s); log(`EXIT ${s} ${why} @${px} net Rs ${net.toFixed(0)} (${(net / (p.d * qty)).toFixed(2)}R)`)
  }
  return {
    tick(t, s, px, bid, off) {
      const x = st.get(s); if (!x || !(px > 0)) return
      if (bid > 0) x.lastBid = bid; if (off > 0) x.lastOff = off; x.lastPx = px
      if (t < '09:15:00') return
      if (t < R.rangeEnd) { if (x.open === null) { x.open = po[s] > 0 ? po[s] : px; x.t0 = t; x.rh = Math.max(x.rh, x.open); x.rl = Math.min(x.rl, x.open) } x.rh = Math.max(x.rh, px); x.rl = Math.min(x.rl, px); return }
      if (selected === null) { selected = select(); log(`SELECTED (${selected.length}): ${selected.join(', ') || 'none'}`) }
      if (!selected.includes(s)) return
      const p = pos.get(s)
      if (t >= R.squareOff) { if (p) close(s, p, consX(p.side, x.lastBid, x.lastOff, x.lastPx), t, 'square-off'); return }
      if (p) {
        if ((p.side > 0 && px <= p.stop) || (p.side < 0 && px >= p.stop)) { close(s, p, consX(p.side, bid, off, px), t, p.trail ? 'trail' : 'stop'); return }
        p.best = p.side > 0 ? Math.max(p.best, px) : Math.min(p.best, px)
        if (p.side * (p.best - p.e) >= R.trailAt * p.d) { p.trail = true; p.stop = p.side > 0 ? Math.max(p.stop, p.best - R.trailBy * p.d) : Math.min(p.stop, p.best + R.trailBy * p.d) }
        return
      }
      if (x.done || t >= R.lastEntry || x.open === null) return
      const side = px > x.rh ? 1 : px < x.rl ? -1 : 0; if (!side) return
      x.done = true; const e = side > 0 ? Math.max(off || px, px) : Math.min(bid || px, px),   // T4 (22 Dec 2026): never better than the price that traded
        d = R.stopAtr * cands[s].atr20 * e, qty = Math.floor(R.risk / d)
      if (qty < 1) { log(`SKIP ${s}: qty 0`); return }
      pos.set(s, { side, e, d, qty, stop: e - side * d, stop0: e - side * d, best: e, t, trail: false })
      log(`ENTRY ${s} ${side > 0 ? 'BUY' : 'SELL'} ${qty} @${e} stop ${(e - side * d).toFixed(2)} (range ${x.rl}-${x.rh})`)
    },
    finish(t) { for (const [s, p] of [...pos]) { const x = st.get(s); close(s, p, consX(p.side, x.lastBid, x.lastOff, x.lastPx), t || R.squareOff, 'square-off (end)') } },
    trades, pos, get selected() { return selected },
  }
}

function writeOut(eng, final) {
  const f = path.join(OUT, `trades-${mode}-${DAY}.csv`), cols = ['day', 'sym', 'side', 'entry_time', 'entry', 'qty', 'stop0', 'exit_time', 'exit', 'why', 'gross', 'cost', 'net', 'R']
  fs.writeFileSync(f, [cols.join(',')].concat(eng.trades.map((t) => cols.map((c) => t[c]).join(','))).join('\n') + '\n')
  fs.writeFileSync(path.join(OUT, `state-${mode}-${DAY}.json`), JSON.stringify({ day: DAY, updated: istNow(), final, selected: eng.selected,
    open: Object.fromEntries(eng.pos), net: eng.trades.reduce((a, t) => a + t.net, 0) }, null, 1))
}

// T4 (22 Dec 2026): conservative exit fill - the feed's bid/offer lags the trade price, so a sell never fills above the last trade, a cover never below it
function consX(side, bid, off, px) { return side > 0 ? Math.min(bid || px, px || bid) : Math.max(off || px, px || off) }
function parseLine(ln) { const c = ln.split(','); return [c[0], c[1], +c[2], +c[4], +c[6]] }   // time,symbol,price,day_volume,bid,bid_qty,offer,...

function pidAlive(pid) { try { process.kill(pid, 0); return true } catch (e) { return e.code === 'EPERM' } }
async function main() {
  if (mode === 'live') {   // single instance: the scheduled task re-launches every 10 min; a second copy exits silently
    const lockF = path.join(OUT, 'live.lock'); let lk = null
    try { lk = JSON.parse(fs.readFileSync(lockF, 'utf8')) } catch {}
    if (lk && lk.day === DAY && (lk.done || pidAlive(lk.pid))) return
    if (istNow().slice(11, 19) >= R.finish) return
    fs.writeFileSync(lockF, JSON.stringify({ pid: process.pid, day: DAY, started: istNow() }))
    process.on('exit', () => { try { const l = JSON.parse(fs.readFileSync(lockF, 'utf8')); if (l.pid === process.pid) fs.writeFileSync(lockF, JSON.stringify({ ...l, ended: istNow(), done: istNow().slice(11, 19) >= R.finish || doneToday })) } catch {} })
  }
  log(`V0.2 ${mode} ${DAY} start (rules frozen: V2-A + H12 no cap, feed-late guard)`)
  const hol = holidays(), wd = new Date(DAY + 'T00:00:00Z').getUTCDay()
  if (mode === 'live' && (hol.includes(DAY) || wd === 0 || wd === 6)) { log('market holiday / weekend - nothing to do'); doneToday = true; return }
  if (mode === 'live') pitEligible = true   // D3: this copy holds the lock and it is a market day
  if (mode === 'live' || mode === 'pack') { try { packDays() } catch (e) { log('pack: error ignored ' + e.message) } if (mode === 'pack') return }
  if (mode === 'events') { const ev = resultsEvents(DAY); log(`events ${ev.size}: ${[...ev].map(([s, w]) => `${s} (${w})`).join('; ') || 'none'}`); return }   // check mode, no trading
  let cands = {}, force = arg('--force') ? arg('--force').split(',') : null
  if (arg('--cands')) cands = JSON.parse(fs.readFileSync(arg('--cands'), 'utf8'))
  else {
    if (mode === 'live') while (istNow().slice(11, 19) < '09:16:00') await sleep(10000)   // events up to 09:15 are read (ticks are re-read from the file start, nothing is lost)
    const stats = dailyStats(DAY), ev = resultsEvents(DAY)
    for (const [s, why] of ev) { const c = stats[s]; if (c && c.to20 >= R.minTurnoverCr && c.pclose >= R.minPrice) cands[s] = c }
    log(`stats ${Object.keys(stats).length} stocks | results events ${ev.size}: ${[...ev].map(([s, w]) => `${s} (${w})`).join('; ') || 'none'} | tradable candidates ${Object.keys(cands).length}`)
  }
  fs.writeFileSync(path.join(OUT, `cands-${mode}-${DAY}.json`), JSON.stringify(cands, null, 1))
  const poFile = arg('--preopen') || path.join(DATA, `preopen-${DAY}.csv`), po = preOpen(poFile, new Set([...Object.keys(cands), ...(force || [])]))
  if (Object.keys(cands).length || force) log(`open = pre-open price (T6): ${Object.entries(po).map(([k, v]) => `${k} ${v}`).join(', ') || 'none found'}; without one (first tick used): ${Object.keys(cands).filter((k) => !(po[k] > 0)).join(', ') || 'none'}`)
  const eng = makeEngine(cands, force, po)
  if (!Object.keys(cands).length && !force) { log('no results candidates today - no trades'); writeOut(eng, true); doneToday = true; return }
  if (mode === 'replay') {
    const tf = arg('--ticks') || path.join(DATA, `ticks-${DAY}.csv`)
    const input = tf.endsWith('.gz') ? fs.createReadStream(tf).pipe(zlib.createGunzip()) : fs.createReadStream(tf)
    let first = true
    for await (const ln of readline.createInterface({ input, crlfDelay: Infinity })) { if (first) { first = false; continue } const [t, s, px, b, o] = parseLine(ln); eng.tick(t.slice(0, 8), s, px, b, o) }
    eng.finish(); writeOut(eng, true)
  } else {
    const tf = path.join(DATA, `ticks-${DAY}.csv`); let off = 0, rest = '', header = true, lastT = ''
    while (!fs.existsSync(tf)) {   // 19 Dec 2026: stop at the finish time instead of waiting forever (unlisted holiday / feed never started)
      if (istNow().slice(11, 19) >= R.finish) { log('no V0 ticks file today until the finish time - no trades (holiday or feed off)'); writeOut(eng, true); doneToday = true; return }
      log('waiting for V0 ticks file ...'); await sleep(15000) }
    for (;;) {
      const size = fs.statSync(tf).size
      if (size > off) {
        const fd = fs.openSync(tf, 'r'), buf = Buffer.alloc(size - off); fs.readSync(fd, buf, 0, buf.length, off); fs.closeSync(fd); off = size
        const lines = (rest + buf.toString('utf8')).split('\n'); rest = lines.pop()
        for (const ln of lines) { if (header) { header = false; continue } if (!ln) continue; const [t, s, px, b, o] = parseLine(ln.replace('\r', '')); lastT = t.slice(0, 8); eng.tick(lastT, s, px, b, o) }
        writeOut(eng, false)
      }
      if (istNow().slice(11, 19) >= R.finish || lastT >= '15:30:00') break
      await sleep(1000)
    }
    eng.finish(lastT); writeOut(eng, true)
  }
  const net = eng.trades.reduce((a, t) => a + t.net, 0)
  doneToday = true
  log(`DONE ${eng.trades.length} trades, net Rs ${net.toFixed(0)}, R ${eng.trades.reduce((a, t) => a + t.R, 0).toFixed(2)}`)
}
// D3 (2 Jan 2027): after the live day has ended, run the one-time point-in-time download (v02-pit-download.mjs) from 16:15 IST - after V0's own 15:35 candle pull.
// Trading is finished before this starts; an error here is logged and ignored. Undo = copy v02-live-before-pit.mjs back (or delete data\\pit-request.csv).
let pitEligible = false
main().then(async () => {
  if (!pitEligible) return
  try { const { pitPending, runPit } = await import('./v02-pit-download.mjs'); if (!pitPending()) return
    while (istNow().slice(11, 19) < '16:15:00') await sleep(30000)
    await runPit(log) } catch (e) { log('pit: error ignored ' + String(e.message).replace(/access_token=[^&\s]+/g, '***')) }
}).catch((e) => { log('ERROR ' + (e.stack || e)); process.exitCode = 1 })
