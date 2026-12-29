// v04/app/s1-live.mjs - V0.4 S1 LIVE OPTION RECORDER + PAPER TRADER (built by HQ 28 Dec 2026 02:1x, Amit 02:08 "build it now ... as the login starts it
// should automatically take the feed for options and start option paper trading live, daily from tomorrow").
// PAPER / RECORD ONLY: it never places orders. It only READS Zerodha prices over its OWN websocket (V0's feed is not touched).
// Keys: KITE_API_KEY from D:\intraday\live-feed\.env and today's login from D:\intraday\live-feed\data\kite-token.json - read by this program only, never printed.
//
// Daily flow (Windows task "V04-S1-Live", Mon-Fri 08:50):
//  1. wait for TODAY's Zerodha login (kite-login.bat / phone login) until 09:20; none -> log + exit
//  2. instruments (NFO + NSE): F&O stocks (no index names) + their option chain; expiry = nearest stock-option expiry, or the NEXT one when the nearest
//     is <= 7 calendar days away (S1 assumption A3: current month, next month in the final week)
//  3. one /quote of all F&O stocks -> price now (prev close before 09:08, pre-open price after) -> ATM +/-2 strikes CE+PE per stock (~2,400 instruments, 1 socket)
//  4. websocket (mode full = price, volume, OI, 5-level depth) from ~09:10; at 09:15:20 strikes are re-centred on the live price (missing ones subscribed)
//  5. every tick written to v04\data\live\DAY\ticks-DAY.csv.gz (all fields); S1 paper engine runs on the same ticks
//  6. 09:40 close; S1 trades of ALL stocks -> s1-all-DAY.csv; selection (podcast: top gainers/losers after filters) applied with data known at 09:15:30
//     -> s1-report-DAY.txt (base + variants). The base selection settings are PROVISIONAL until Amit confirms (v04/START-HERE.md section 6).
//
// S1 (v04/STRATEGIES.md spec v1, 30-second version, exact on ticks):
//  stock first candle 09:15:00-09:15:30 (open = official open, high/low = day high/low at 09:15:30, close = last price before 09:15:30); doji -> no trade
//  green -> CALL, red -> PUT; strike = nearest to the stock close at 09:15:30; if that option has no trade in its first candle or no bid/ask at 09:15:30,
//  the next nearest strike of the same type that has (rule b, "nearest liquid strike"); option first candle = trades 09:15:00-09:15:30
//  entry: no entry before 09:15:30; first tick 09:15:30-09:16:00 where the option LTP > its first-candle high -> buy at the ASK (LTP if no ask)
//  exit: LTP <= first-candle low -> stop, sell at BID; LTP >= entry*1.10 -> target, sell at BID; else at 09:30:00 sell at BID. 1 lot. Full costs.
import fs from 'node:fs'
import path from 'node:path'
import zlib from 'node:zlib'
import readline from 'node:readline'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'

const here = path.dirname(fileURLToPath(import.meta.url))
const V0 = process.env.V0_LIVE_FEED_DIR || 'D:\\intraday\\live-feed'
const ARG = Object.fromEntries(process.argv.slice(2).map((a) => { const m = a.match(/^--([^=]+)(?:=(.*))?$/); return m ? [m[1], m[2] ?? true] : [a, true] }))

// ---------- small helpers (pure, tested by --selftest) ----------
export const IDX_NAMES = new Set(['NIFTY', 'BANKNIFTY', 'FINNIFTY', 'MIDCPNIFTY', 'NIFTYNXT50', 'SENSEX', 'BANKEX'])
export const istNow = (ms = Date.now()) => new Date(ms + 330 * 60_000)
export const istDay = (ms = Date.now()) => istNow(ms).toISOString().slice(0, 10)
export const istSec = (ms = Date.now()) => { const d = istNow(ms); return d.getUTCHours() * 3600 + d.getUTCMinutes() * 60 + d.getUTCSeconds() + d.getUTCMilliseconds() / 1000 }
export const hms = (s) => `${String(Math.floor(s / 3600)).padStart(2, '0')}:${String(Math.floor(s / 60) % 60).padStart(2, '0')}:${String(Math.floor(s % 60)).padStart(2, '0')}`
export const T = (h, m, s = 0) => h * 3600 + m * 60 + s
export const csvSplit = (l) => { const o = []; let cur = '', q = false; for (const ch of l) { if (ch === '"') q = !q; else if (ch === ',' && !q) { o.push(cur); cur = '' } else cur += ch } o.push(cur); return o }

export function parseInstruments(text) {
  const lines = text.trim().split(/\r?\n/), h = csvSplit(lines[0]), ix = (n) => h.indexOf(n), out = []
  for (const l of lines.slice(1)) {
    const p = csvSplit(l); if (p.length < h.length - 1) continue
    out.push({ token: +p[ix('instrument_token')], ts: p[ix('tradingsymbol')], name: p[ix('name')], expiry: p[ix('expiry')], strike: +p[ix('strike')],
      lot: +p[ix('lot_size')], type: p[ix('instrument_type')], seg: p[ix('segment')], exch: p[ix('exchange')] })
  }
  return out
}
// A3: nearest stock-option expiry; if it is <= 7 calendar days away, the next one
export function chooseExpiry(expiries, today) {
  const e = [...new Set(expiries.filter((x) => x && x >= today))].sort(); if (!e.length) return null
  const days = (Date.parse(e[0]) - Date.parse(today)) / 86400_000
  return days <= 7 && e[1] ? e[1] : e[0]
}
export function nearestStrikes(sorted, price, band) {
  if (!sorted.length || !(price > 0)) return []
  let best = 0; for (let i = 1; i < sorted.length; i++) if (Math.abs(sorted[i] - price) < Math.abs(sorted[best] - price)) best = i
  return sorted.slice(Math.max(0, best - band), best + band + 1)
}
// strikes ordered by distance from price (nearest first) - for the "nearest liquid strike" rule
export const byDistance = (sorted, price) => [...sorted].sort((a, b) => Math.abs(a - price) - Math.abs(b - price) || a - b)
// Zerodha charges for 1 option round trip (buy + sell), 2026 rates: brokerage Rs 20/order, STT 0.15% sell premium (from 1 Apr 2026),
// NSE exchange txn 0.03503% of premium (both sides), SEBI Rs 10/crore, GST 18% on brokerage+exchange+SEBI, stamp 0.003% buy side.
export const COST = { brokerage: 20, stt: 0.0015, exch: 0.0003503, sebi: 10 / 1e7, gst: 0.18, stamp: 0.00003 }
export function costs(buyValue, sellValue, c = COST) {
  const brk = 2 * c.brokerage, stt = sellValue * c.stt, exch = (buyValue + sellValue) * c.exch, sebi = (buyValue + sellValue) * c.sebi
  return +(brk + stt + exch + sebi + (brk + exch + sebi) * c.gst + buyValue * c.stamp).toFixed(2)
}

// ---------- S1 engine (pure: feed it ticks, ask it for trades) ----------
// tick: { token, sec (exchange time, IST seconds of day), price, bid, ask, bidQty, askQty, open, high, low, prevClose, vol }
export class S1Engine {
  constructor(stocks, options) { // stocks: Map token -> { name, lot }, options: Map token -> { name, strike, type, lot, ts }
    this.stocks = stocks; this.options = options
    this.st = new Map(); this.op = new Map() // per-token state
    this.decided = false; this.trades = new Map() // name -> trade
    this.chain = new Map() // name -> { CE: Map strike->token, PE: Map strike->token }
    for (const [tok, o] of options) { if (!this.chain.has(o.name)) this.chain.set(o.name, { CE: new Map(), PE: new Map() }); this.chain.get(o.name)[o.type]?.set(o.strike, tok) }
  }
  addOption(tok, o) { this.options.set(tok, o); if (!this.chain.has(o.name)) this.chain.set(o.name, { CE: new Map(), PE: new Map() }); this.chain.get(o.name)[o.type]?.set(o.strike, tok) }
  onTick(t) {
    if (!this.decided && t.sec >= T(9, 15, 30)) this.decide(t.sec) // first tick at/after 09:15:30 (it is not part of the first candle)
    if (this.stocks.has(t.token)) {
      const s = this.st.get(t.token) || { first: null, prevClose: 0, last: null }
      if (t.prevClose > 0) s.prevClose = t.prevClose
      if (t.sec >= T(9, 15) && t.sec < T(9, 15, 30)) s.first = { open: t.open || s.first?.open || t.price, high: Math.max(t.high || 0, s.first?.high || 0, t.price), low: Math.min(t.low || Infinity, s.first?.low || Infinity, t.price), close: t.price }
      s.last = t; this.st.set(t.token, s)
    } else if (this.options.has(t.token)) {
      const s = this.op.get(t.token) || { fcHigh: 0, fcLow: Infinity, fcTrades: 0, lastVol: null, last: null }
      if (t.sec >= T(9, 15) && t.sec < T(9, 15, 30)) {
        const traded = s.lastVol == null ? (t.vol > 0) : t.vol > s.lastVol
        if (traded || t.vol > 0) { s.fcHigh = Math.max(s.fcHigh, t.price); s.fcLow = Math.min(s.fcLow, t.price); s.fcTrades++ }
      }
      s.lastVol = t.vol; s.last = t; this.op.set(t.token, s)
      if (this.decided) this.manage(t)
    }
  }
  // 09:15:30: side, strike and option first candle per stock (data known at that moment only)
  decide(sec) {
    this.decided = true
    for (const [tok, info] of this.stocks) {
      const s = this.st.get(tok); const tr = { name: info.name, status: 'no_trade', reason: '' }
      this.trades.set(info.name, tr)
      if (!s?.first) { tr.reason = 'no stock ticks 09:15:00-09:15:30'; continue }
      const f = s.first; Object.assign(tr, { prevClose: s.prevClose, sOpen: f.open, sHigh: f.high, sLow: f.low, sClose: f.close, pct: s.prevClose > 0 ? +(100 * (f.close / s.prevClose - 1)).toFixed(3) : null })
      if (f.close === f.open) { tr.reason = 'doji first candle (A1)'; continue }
      const type = f.close > f.open ? 'CE' : 'PE'; tr.side = type
      const ch = this.chain.get(info.name)?.[type]; if (!ch || !ch.size) { tr.reason = 'no option chain recorded'; continue }
      const strikes = [...ch.keys()].sort((a, b) => a - b), order = byDistance(strikes, f.close).slice(0, 3)
      tr.atm = order[0]
      for (const k of order) {
        const ot = ch.get(k), os = this.op.get(ot)
        const liquid = os && os.fcTrades > 0 && os.last && os.last.bid > 0 && os.last.ask > 0
        if (!liquid) continue
        Object.assign(tr, { strike: k, optToken: ot, optTs: this.options.get(ot).ts, lot: this.options.get(ot).lot, fcHigh: os.fcHigh, fcLow: os.fcLow,
          strikeShift: k === order[0] ? 0 : Math.round((k - order[0]) * 100) / 100, spreadPct0: +(100 * (os.last.ask - os.last.bid) / os.last.ask).toFixed(2), status: 'waiting' })
        break
      }
      if (tr.status !== 'waiting') { tr.reason = 'no liquid strike among the 3 nearest (rule b)'; continue }
      if (tr.fcHigh === tr.fcLow) tr.flatFirstCandle = true
    }
    this.byOpt = new Map(); for (const tr of this.trades.values()) if (tr.optToken) this.byOpt.set(tr.optToken, tr)
  }
  manage(t) {
    const tr = this.byOpt?.get(t.token); if (!tr) return
    if (tr.status === 'waiting') {
      if (t.sec > T(9, 16)) { tr.status = 'no_trade'; tr.reason = 'option high not broken by 09:16'; return }
      if (t.sec >= T(9, 15, 30) && t.price > tr.fcHigh) {
        const fill = t.ask > 0 ? t.ask : t.price
        Object.assign(tr, { status: 'open', entrySec: t.sec, entry: fill, entryAskQty: t.askQty ?? null, entryNoAsk: !(t.ask > 0), spreadPctEntry: t.ask > 0 && t.bid > 0 ? +(100 * (t.ask - t.bid) / t.ask).toFixed(2) : null,
          target: +(fill * 1.10).toFixed(2), stop: tr.fcLow, stopDistPct: +(100 * (fill - tr.fcLow) / fill).toFixed(2) })
      }
      return
    }
    if (tr.status !== 'open') return
    if (t.sec > tr.entrySec) tr.best = Math.max(tr.best ?? 0, t.price) // highest option price after the entry tick (for the loser groups)
    const sell = (why) => { const px = t.bid > 0 ? t.bid : t.price; Object.assign(tr, { status: 'closed', exitSec: t.sec, exit: px, exitWhy: why, exitNoBid: !(t.bid > 0) }); this.settle(tr) }
    if (t.price <= tr.stop) return sell('stop')
    if (t.price >= tr.target) return sell('target')
    if (t.sec >= T(9, 30)) return sell('time 09:30')
  }
  // after 09:30 with no tick: close at the last known bid
  finish() {
    for (const tr of this.trades.values()) {
      if (tr.status === 'waiting') { tr.status = 'no_trade'; tr.reason = 'option high not broken by 09:16' }
      if (tr.status === 'open') { const l = this.op.get(tr.optToken)?.last; const px = l?.bid > 0 ? l.bid : l?.price ?? tr.entry; Object.assign(tr, { status: 'closed', exitSec: l?.sec ?? null, exit: px, exitWhy: 'time 09:30 (last quote)' }); this.settle(tr) }
    }
    return [...this.trades.values()]
  }
  settle(tr) {
    const q = tr.lot || 0, buyV = tr.entry * q, sellV = tr.exit * q
    tr.gross = +((tr.exit - tr.entry) * q).toFixed(2); tr.costs = costs(buyV, sellV); tr.net = +(tr.gross - tr.costs).toFixed(2)
  }
}

// ---------- selection (podcast way) applied AFTER the session, using only data known at 09:15:30 ----------
// rows: all S1 rows; slow: Map name -> avg 10-day range %; p4: Map name -> true if today's open is inside yesterday's 15:29 candle
// S1 FINAL (Amit 28 Dec 12:24): ruler = CONCOR's avg 10-day range -> a stock with range <= ruler is slow (skipped); useP4 -> skip if today's open is inside
// yesterday's LAST 1-minute candle (or if that is unknown). slowCut (old numeric cut) is used only when no ruler is given.
export function select(rows, { n = 5, slowCut = 1.5, ruler = null, slow = new Map(), p4 = new Map(), useP4 = false, f1 = null, f2 = false } = {}) {
  const isSlow = (r) => { const v = slow.get(r.name); if (v == null) return ruler != null; return ruler != null ? v <= ruler : v < slowCut }
  const pool = rows.filter((r) => r.pct != null && r.side && r.optToken).filter((r) => !isSlow(r)).filter((r) => !(useP4 && p4.get(r.name) !== false))
  const g = [...pool].filter((r) => r.pct > 0).sort((a, b) => b.pct - a.pct).slice(0, n)
  const l = [...pool].filter((r) => r.pct < 0).sort((a, b) => a.pct - b.pct).slice(0, n)
  const picked = [...g, ...l]
  const traded = picked.filter((r) => r.status === 'closed')
  let kept = traded
  if (f1 != null) kept = kept.filter((r) => !(r.spreadPctEntry > f1))
  if (f2) kept = kept.filter((r) => !(r.stopDistPct > 10))
  return { picked, traded: kept }
}
// ---------- REPORT-ONLY part (runs after all trades are closed and saved; an error here only skips these lines, never a trade) ----------
// 28 Dec 16:37 loss groups, 16:58 Rs 1 lakh capital; 29 Dec 10:37 main and background separately; 29 Dec 10:43 group F 'price gap'.
export const GROUPS = { F: 'price gap', A: 'candle against the list', C: 'rose >= 5% then came back', D: 'small rise 2-5% then fell', E: 'false break (rose < 2%)' }
// how far the STOCK moved our way (%) between our entry and our exit, read back from the recorded tick file
export async function stockMoves(file, trades) {
  const by = new Map(trades.map((r) => [r.name, { r, e: null, x: null }]))
  const rl = readline.createInterface({ input: fs.createReadStream(file).pipe(zlib.createGunzip()), crlfDelay: Infinity })
  for await (const line of rl) {
    const p = line.split(',', 18), o = by.get(p[2]); if (!o) continue
    const sec = (+p[17] + 19800) % 86400, px = +p[3]; if (!(px > 0) || sec < T(9, 15)) continue
    if (sec <= o.r.entrySec) o.e = px
    if (sec <= o.r.exitSec) o.x = px
  }
  for (const { r, e, x } of by.values()) if (e && x) r.stockMove = +((r.side === 'CE' ? 1 : -1) * 100 * (x / e - 1)).toFixed(2)
}
// BACKGROUND TESTS (Amit 29 Dec 15:48 early time exit; 16:41 "Yes pls start as daily test from tomorrow all 4"). Report only: the SAME trades are replayed from the
// recorded ticks with ONE rule changed each time; first the unchanged rule must reproduce the live trade exactly (check line). The live rule is never touched.
export const TESTS = [
  { id: 'GAP5', label: '1 skip if gap > 5%', skip: (r) => r.spreadPctEntry > 5 },
  { id: 'SIDE', label: '2 skip if candle against the list', skip: (r) => (r.pct > 0 && r.side === 'PE') || (r.pct < 0 && r.side === 'CE') },
  { id: 'BE5', label: '3 at +5% stop to the buy price', beAt: 1.05 },
  { id: 'CAP10', label: '4 stop at most -10%', cap: 0.10 },
  { id: 'T0920', label: '5 sell by 09:20', exitAt: T(9, 20) },
  { id: 'T0918', label: '  (09:18)', exitAt: T(9, 18) }, { id: 'T0919', label: '  (09:19)', exitAt: T(9, 19) }, { id: 'T0922', label: '  (09:22)', exitAt: T(9, 22) }, { id: 'T0925', label: '  (09:25)', exitAt: T(9, 25) },
]
export async function replayTests(file, trades) {
  const by = new Map(trades.map((r) => [r.optTs, { r, open: false, last: null, v: [{ id: 'LIVE' }, ...TESTS].map((t) => ({ t, stop: t.cap ? Math.max(r.stop, r.entry * (1 - t.cap)) : r.stop, net: t.skip?.(r) ? 0 : null })) }]))
  const settle = (r, px) => { const q = r.lot || 0; return +(+((px - r.entry) * q).toFixed(2) - costs(r.entry * q, px * q)).toFixed(2) }
  const rl = readline.createInterface({ input: fs.createReadStream(file).pipe(zlib.createGunzip()), crlfDelay: Infinity })
  for await (const line of rl) {
    const p = line.split(',', 20), o = by.get(p[2]); if (!o) continue
    const sec = (+p[17] + 19800) % 86400, price = +p[3], bid = +p[19], r = o.r
    if (!o.open) { if (sec >= T(9, 15, 30) && sec === r.entrySec && price > r.fcHigh) o.open = true; continue } // the entry tick itself
    const px = bid > 0 ? bid : price; o.last = px
    for (const x of o.v) {
      if (x.net != null) continue
      if (price <= x.stop || price >= r.target || sec >= (x.t.exitAt ?? T(9, 30))) { x.net = settle(r, px); continue }
      if (x.t.beAt && price >= r.entry * x.t.beAt) x.stop = Math.max(x.stop, r.entry)
    }
  }
  for (const o of by.values()) { o.r.test = {}; for (const x of o.v) o.r.test[x.t.id] = x.net ?? (o.last != null ? settle(o.r, o.last) : o.r.net) }
}
export function testLines(base, all) {
  const main = new Set(base.map((r) => r.name)), R = Math.round, parts = [['MAIN', base], ['BACKGROUND', all.filter((r) => !main.has(r.name))]]
  const bad = all.filter((r) => Math.abs(r.test.LIVE - r.net) > 0.05)
  const out = ['', 'BACKGROUND TESTS OF THE FIXES (same trades, one rule changed at a time; live rule unchanged):', `  check: replay = live on ${all.length - bad.length} of ${all.length} trades${bad.length ? ' - NOT EXACT: ' + bad.map((r) => `${r.name} ${r.net} vs ${r.test.LIVE}`).join(', ') : ''}`]
  for (const [label, l] of parts) {
    const live = l.reduce((s, r) => s + r.net, 0); out.push(`  ${label}: live rule Rs ${R(live)} (${l.length} trades)`)
    for (const t of TESTS) {
      const net = l.reduce((s, r) => s + r.test[t.id], 0), ch = l.filter((r) => Math.abs(r.test[t.id] - r.net) > 0.5)
      out.push(`    ${t.label.padEnd(36)} Rs ${String(R(net)).padStart(7)} (${net - live >= 0 ? '+' : ''}${R(net - live)})${ch.length && !t.label.startsWith(' ') ? ' | ' + ch.map((r) => `${r.name} ${R(r.net)} -> ${t.skip?.(r) ? 'skipped' : R(r.test[t.id])}`).join(', ') : ''}`)
    }
  }
  return out
}
export function groupOf(r) { // one group per losing trade, checked in this order
  if (r.net > 0) return null
  const up = r.best ? 100 * (r.best / r.entry - 1) : -100
  if (r.stockMove != null && r.stockMove >= -0.1) return 'F'
  if ((r.pct > 0 && r.side === 'PE') || (r.pct < 0 && r.side === 'CE')) return 'A'
  return up >= 5 ? 'C' : up >= 2 ? 'D' : 'E'
}
export function angles(base, allClosed = base.traded) {
  const out = [], rankOf = new Map(), R = Math.round, sum = (a) => a.reduce((s, r) => s + r.net, 0)
  for (const side of [1, -1]) base.picked.filter((r) => Math.sign(r.pct) === side).sort((a, b) => side * (b.pct - a.pct)).forEach((r, i) => rankOf.set(r.name, `${side > 0 ? 'gainer' : 'loser'} #${i + 1}`))
  for (const r of base.traded) r.rank = rankOf.get(r.name)
  { const cost = (r) => r.entry * (r.lot || 0); let used = 0, net = 0, n = 0
    for (const r of [...base.traded].sort((a, b) => Math.abs(b.pct) - Math.abs(a.pct))) { const c = cost(r); if (c > 40000 || used + c > 100000) continue; used += c; net += r.net; n++ }
    out.push('', `Capital: full plan used Rs ${R(base.traded.reduce((s, r) => s + cost(r), 0))} | Rs 1 lakh version: ${n} trades, used Rs ${R(used)}, net Rs ${R(net)}`) }
  const main = new Set(base.traded.map((r) => r.name)), bg = allClosed.filter((r) => !main.has(r.name))
  for (const [label, list] of [['MAIN', base.traded], ['BACKGROUND', bg]]) {
    out.push('', `=== ${label}: ${list.length} trades, ${list.filter((r) => r.net > 0).length} wins, net Rs ${R(sum(list))} ===`)
    for (const r of list) r.group = groupOf(r)
    for (const g of Object.keys(GROUPS)) { const l = list.filter((r) => r.group === g); if (l.length) out.push(`  ${g} ${GROUPS[g]}: ${l.length} trades, Rs ${R(sum(l))} (${l.map((r) => r.name).join(', ')})`) }
    for (const r of [...list].sort((a, b) => b.net - a.net)) {
      const tags = [r.pct < 0 ? 'loser list' : null, r.stopDistPct > 20 ? 'stop > 20%' : null].filter(Boolean)
      out.push(`  - ${r.rank ? r.rank + ' ' : ''}${r.name} ${r.pct > 0 ? '+' : ''}${r.pct}% ${r.optTs} buy ${r.entry} @${hms(r.entrySec)} sell ${r.exit} @${r.exitSec != null ? hms(r.exitSec) : '?'} (${r.exitWhy}, held ${r.exitSec != null ? R(r.exitSec - r.entrySec) : '?'} s) net Rs ${R(r.net)} | option best ${r.best ? (100 * (r.best / r.entry - 1)).toFixed(1) : 'n/a'}%, stock our way ${r.stockMove ?? 'n/a'}%, gap ${r.spreadPctEntry ?? 'n/a'}%, stop ${r.stopDistPct}%${r.group ? ` | LOSS ${r.group} ${GROUPS[r.group]}${tags.length ? ' [' + tags.join(', ') + ']' : ''}` : ''}`)
    }
  }
  for (const cut of [3, 5]) { const l = allClosed.filter((r) => r.spreadPctEntry > cut); out.push(`${cut === 3 ? '\n' : ''}Count only: gap > ${cut}% = ${l.length} trades, net Rs ${R(sum(l))}, of which winners ${l.filter((r) => r.net > 0).length}`) }
  return out
}

export function summary(trades) {
  const n = trades.length, w = trades.filter((t) => t.net > 0).length, net = trades.reduce((a, t) => a + (t.net || 0), 0)
  return { n, wins: w, winPct: n ? Math.round(100 * w / n) : 0, net: +net.toFixed(0), gross: +trades.reduce((a, t) => a + (t.gross || 0), 0).toFixed(0), costs: +trades.reduce((a, t) => a + (t.costs || 0), 0).toFixed(0) }
}

// ---------- self test (no network) ----------
function selftest() {
  const assert = (c, m) => { if (!c) { console.log('SELFTEST FAIL: ' + m); process.exit(1) } }
  assert(chooseExpiry(['2026-12-29', '2027-01-26', '2027-02-23'], '2026-12-28') === '2027-01-26', 'final week -> next month')
  assert(chooseExpiry(['2027-01-26', '2027-02-23'], '2027-01-05') === '2027-01-26', 'normal -> current month')
  assert(JSON.stringify(nearestStrikes([90, 95, 100, 105, 110, 115], 101, 2)) === '[90,95,100,105,110]', 'nearestStrikes')
  assert(byDistance([90, 100, 110], 104)[0] === 100, 'byDistance')
  const c = costs(10000, 11000); assert(Math.abs(c - 72.71) < 0.05, 'costs ' + c) // 40 brk + 16.5 STT + 7.36 exch + 0.02 SEBI + 8.53 GST + 0.3 stamp
  // engine: stock green 100 -> 101, CE 100 first candle 5..6, break 6.2 at 09:15:40, target 1.1x
  const stocks = new Map([[1, { name: 'AAA', lot: 100 }], [2, { name: 'BBB', lot: 100 }]])
  const opts = new Map([[11, { name: 'AAA', strike: 100, type: 'CE', lot: 100, ts: 'AAA27JAN100CE' }], [12, { name: 'AAA', strike: 105, type: 'CE', lot: 100, ts: 'AAA27JAN105CE' }],
    [21, { name: 'BBB', strike: 50, type: 'PE', lot: 100, ts: 'BBB27JAN50PE' }]])
  const e = new S1Engine(stocks, opts), S = (h, m, s) => T(h, m, s)
  e.onTick({ token: 1, sec: S(9, 15, 1), price: 100, open: 100, high: 100, low: 100, prevClose: 99 })
  e.onTick({ token: 11, sec: S(9, 15, 2), price: 5, vol: 100, bid: 4.9, ask: 5 })
  e.onTick({ token: 11, sec: S(9, 15, 10), price: 6, vol: 300, bid: 5.9, ask: 6 })
  e.onTick({ token: 1, sec: S(9, 15, 20), price: 101, open: 100, high: 101, low: 100, prevClose: 99 })
  e.onTick({ token: 2, sec: S(9, 15, 3), price: 50, open: 51, high: 51, low: 50, prevClose: 52 }) // red, but its PE never trades -> no liquid strike
  e.onTick({ token: 11, sec: S(9, 15, 31), price: 6, vol: 300, bid: 5.9, ask: 6 }) // decide here
  assert(e.trades.get('AAA').status === 'waiting' && e.trades.get('AAA').strike === 100, 'AAA waiting on 100CE')
  assert(e.trades.get('BBB').status === 'no_trade', 'BBB no liquid strike')
  e.onTick({ token: 11, sec: S(9, 15, 40), price: 6.2, vol: 400, bid: 6.1, ask: 6.25 })
  assert(e.trades.get('AAA').status === 'open' && e.trades.get('AAA').entry === 6.25, 'entry at ask')
  e.onTick({ token: 11, sec: S(9, 20, 0), price: 6.9, vol: 900, bid: 6.85, ask: 6.95 })
  const tr = e.trades.get('AAA'); assert(tr.status === 'closed' && tr.exitWhy === 'target' && tr.exit === 6.85, 'target at bid ' + JSON.stringify(tr))
  const rows = e.finish(); const s = select(rows, { n: 5 }); assert(s.traded.length === 1, 'select 1')
  // late break after 09:16 -> no trade
  const e2 = new S1Engine(new Map([[1, { name: 'AAA', lot: 100 }]]), new Map([[11, opts.get(11)]]))
  e2.onTick({ token: 1, sec: S(9, 15, 1), price: 100, open: 100, high: 100, low: 100, prevClose: 99 }); e2.onTick({ token: 11, sec: S(9, 15, 2), price: 5, vol: 100, bid: 4.9, ask: 5 })
  e2.onTick({ token: 1, sec: S(9, 15, 20), price: 101, open: 100, high: 101, low: 100, prevClose: 99 }); e2.onTick({ token: 11, sec: S(9, 15, 35), price: 5, vol: 100, bid: 4.9, ask: 5 })
  e2.onTick({ token: 11, sec: S(9, 16, 5), price: 7, vol: 200, bid: 6.9, ask: 7 })
  assert(e2.trades.get('AAA').status === 'no_trade', 'late break -> no trade')
  // stop
  const e3 = new S1Engine(new Map([[1, { name: 'AAA', lot: 100 }]]), new Map([[11, opts.get(11)]]))
  e3.onTick({ token: 1, sec: S(9, 15, 1), price: 100, open: 100, high: 100, low: 100, prevClose: 99 }); e3.onTick({ token: 11, sec: S(9, 15, 2), price: 5, vol: 100, bid: 4.9, ask: 5 })
  e3.onTick({ token: 11, sec: S(9, 15, 9), price: 6, vol: 200, bid: 5.9, ask: 6 }); e3.onTick({ token: 1, sec: S(9, 15, 20), price: 101, open: 100, high: 101, low: 100, prevClose: 99 })
  e3.onTick({ token: 11, sec: S(9, 15, 45), price: 6.1, vol: 300, bid: 6, ask: 6.1 }); e3.onTick({ token: 11, sec: S(9, 17, 0), price: 4.95, vol: 400, bid: 4.9, ask: 5 })
  const t3 = e3.trades.get('AAA'); assert(t3.exitWhy === 'stop' && t3.net < 0, 'stop')
  console.log('SELFTEST OK')
}

// ---------- live run ----------
async function main() {
  if (ARG.selftest) return selftest()
  const DAY = ARG.day || istDay(), OUT = path.join(here, '..', 'data', 'live', DAY); fs.mkdirSync(OUT, { recursive: true })
  const logF = path.join(OUT, `s1-live-${DAY}.log`)
  const say = (m) => { const line = `[${hms(istSec())}] ${m}`; console.log(line); try { fs.appendFileSync(logF, line + '\n') } catch { /* ignore */ } }
  const TEST = !!ARG['test-connect']
  say(`V0.4 S1 live start (${TEST ? 'CONNECTION TEST' : 'live'}) - paper/record only, no orders.`)

  // keys (program only, never printed)
  const envF = path.join(V0, '.env')
  if (fs.existsSync(envF)) for (const line of fs.readFileSync(envF, 'utf8').split(/\r?\n/)) { const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/); if (m && !line.trim().startsWith('#') && !(m[1] in process.env)) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '') }
  const KEY = process.env.KITE_API_KEY; if (!KEY) { say('KITE_API_KEY missing - stop.'); return }
  const tokF = path.join(V0, 'data', 'kite-token.json')
  const loginNow = () => { try { const j = JSON.parse(fs.readFileSync(tokF, 'utf8')); const saved = Date.parse(j.saved), now = Date.now(); const six = Date.parse(`${istDay(now)}T06:00:00+05:30`); const from = now >= six ? six : six - 86400_000; return j.access_token && saved >= from ? j.access_token : null } catch { return null } }
  let TOKEN = loginNow()
  while (!TOKEN && !TEST && istSec() < T(9, 20)) { await new Promise((r) => setTimeout(r, 20_000)); TOKEN = loginNow() }
  if (!TOKEN) { say('No Zerodha login for today (kite-login.bat / phone login) - nothing recorded today.'); return }
  say('Zerodha login for today found.')
  const H = { 'X-Kite-Version': '3', Authorization: `token ${KEY}:${TOKEN}` }
  const get = async (url) => { for (let i = 0; i < 4; i++) { const r = await fetch(url, { headers: H, signal: AbortSignal.timeout(60_000) }).catch(() => null); if (r?.status === 403) throw new Error('403 login refused'); if (r?.ok) return r; await new Promise((s) => setTimeout(s, 1500 * (i + 1))) } throw new Error('request failed: ' + url.split('?')[0]) }

  // instruments
  const nfo = parseInstruments(await (await get('https://api.kite.trade/instruments/NFO')).text())
  const nse = parseInstruments(await (await get('https://api.kite.trade/instruments/NSE')).text())
  const eq = new Map(nse.filter((i) => i.type === 'EQ').map((i) => [i.ts, i]))
  const opts = nfo.filter((i) => i.seg === 'NFO-OPT' && (i.type === 'CE' || i.type === 'PE') && !IDX_NAMES.has(i.name) && eq.has(i.name))
  const EXP = ARG.expiry || chooseExpiry(opts.map((o) => o.expiry), DAY)
  const chain = opts.filter((o) => o.expiry === EXP), names = [...new Set(chain.map((o) => o.name))].sort()
  say(`${names.length} F&O stocks, option expiry used ${EXP} (A3), ${chain.length} contracts in that expiry.`)

  // price now -> ATM +/-2
  const qs = await (await get('https://api.kite.trade/quote?' + names.slice(0, 500).map((n) => 'i=' + encodeURIComponent('NSE:' + n)).join('&'))).json()
  const stocks = new Map(), optsSub = new Map(), BAND = +(ARG.band || 2)
  const strikesOf = new Map(); for (const o of chain) { if (!strikesOf.has(o.name)) strikesOf.set(o.name, new Set()); strikesOf.get(o.name).add(o.strike) }
  const optIx = new Map(chain.map((o) => [`${o.name}|${o.strike}|${o.type}`, o]))
  for (const n of names) {
    const q = qs.data?.['NSE:' + n], e = eq.get(n); if (!e) continue
    stocks.set(e.token, { name: n, lot: chain.find((o) => o.name === n)?.lot })
    const px = q?.last_price || q?.ohlc?.close; const ks = nearestStrikes([...strikesOf.get(n)].sort((a, b) => a - b), px, BAND)
    for (const k of ks) for (const ty of ['CE', 'PE']) { const o = optIx.get(`${n}|${k}|${ty}`); if (o) optsSub.set(o.token, { name: n, strike: k, type: ty, lot: o.lot, ts: o.ts }) }
  }
  say(`Subscribing ${stocks.size} stocks + ${optsSub.size} options (ATM +/-${BAND}, CE+PE) = ${stocks.size + optsSub.size} instruments (limit 3000 per connection).`)
  const engine = new S1Engine(stocks, optsSub)

  // recorder file
  let tickF = path.join(OUT, TEST ? `ticks-test-${DAY}.csv.gz` : `ticks-${DAY}.csv.gz`); for (let i = 2; fs.existsSync(tickF); i++) tickF = path.join(OUT, `ticks-${TEST ? 'test-' : ''}${DAY}-${i}.csv.gz`) // never append to an older file
  const gz = zlib.createGzip(), fout = fs.createWriteStream(tickF, { flags: 'a' }); gz.pipe(fout)
  gz.write('recv_ms,token,symbol,ltp,ltq,atp,vol,tot_buy,tot_sell,open,high,low,prev_close,ltt,oi,oi_high,oi_low,ex_ts,' +
    Array.from({ length: 5 }, (_, i) => `b${i + 1}q,b${i + 1}p,b${i + 1}n`).join(',') + ',' + Array.from({ length: 5 }, (_, i) => `a${i + 1}q,a${i + 1}p,a${i + 1}n`).join(',') + '\n')
  const symOf = (tok) => stocks.get(tok)?.name || optsSub.get(tok)?.ts || String(tok)

  // websocket (ws package from V0's folder, read-only use; Node's own WebSocket as fallback)
  let WS = globalThis.WebSocket
  try { WS = createRequire(path.join(V0, 'package.json'))('ws') } catch { /* fallback */ }
  if (!WS) { say('No websocket library - stop.'); return }
  const STOP = TEST ? istSec() + 25 : T(9, 40)
  let ticks = 0, lastSay = 0, recentred = false
  await new Promise((resolve) => {
    const ws = new WS(`wss://ws.kite.trade?api_key=${encodeURIComponent(KEY)}&access_token=${encodeURIComponent(TOKEN)}`)
    if (ws.binaryType !== undefined) ws.binaryType = 'nodebuffer'
    const sub = (toks) => { for (let i = 0; i < toks.length; i += 500) { const p = toks.slice(i, i + 500); ws.send(JSON.stringify({ a: 'subscribe', v: p })); ws.send(JSON.stringify({ a: 'mode', v: ['full', p] })) } }
    const timer = setInterval(() => {
      const s = istSec()
      if (!recentred && !TEST && s >= T(9, 15, 20)) { // re-centre strikes on the live price; subscribe missing ones (their first candle may be incomplete -> logged)
        recentred = true; const add = []
        for (const [tok, info] of stocks) { const st = engine.st.get(tok); const px = st?.last?.price; if (!px) continue
          for (const k of nearestStrikes([...strikesOf.get(info.name)].sort((a, b) => a - b), px, BAND)) for (const ty of ['CE', 'PE']) { const o = optIx.get(`${info.name}|${k}|${ty}`); if (o && !optsSub.has(o.token)) { const v = { name: info.name, strike: k, type: ty, lot: o.lot, ts: o.ts, lateSub: true }; engine.addOption(o.token, v); add.push(o.token) } } }
        if (add.length && optsSub.size + stocks.size <= 2990) sub(add)
        say(`09:15:20 re-centre: ${add.length} extra option strikes subscribed (late).`)
      }
      if (s - lastSay >= 60) { lastSay = s; say(`ticks so far ${ticks}`) }
      if (s >= STOP) { try { ws.close() } catch { /* ignore */ } }
    }, 1000)
    const onMsg = (data) => {
      const buf = Buffer.isBuffer(data) ? data : Buffer.from(data instanceof ArrayBuffer ? data : data.data || data)
      if (buf.length < 4) return
      const n = buf.readInt16BE(0); let o = 2; const recv = Date.now()
      for (let k = 0; k < n && o + 2 <= buf.length; k++) {
        const len = buf.readInt16BE(o); o += 2; if (len < 8 || o + len > buf.length) break
        const p = buf.subarray(o, o + len); o += len
        const tok = p.readInt32BE(0), ltp = p.readInt32BE(4) / 100; if (len < 44) continue
        const f = [p.readInt32BE(8), p.readInt32BE(12) / 100, p.readInt32BE(16), p.readInt32BE(20), p.readInt32BE(24), p.readInt32BE(28) / 100, p.readInt32BE(32) / 100, p.readInt32BE(36) / 100, p.readInt32BE(40) / 100]
        const ext = len >= 64 ? [p.readInt32BE(44), p.readInt32BE(48), p.readInt32BE(52), p.readInt32BE(56), p.readInt32BE(60)] : ['', '', '', '', '']
        const dep = []; if (len >= 184) for (let d = 0; d < 10; d++) { const q = 64 + d * 12; dep.push(p.readInt32BE(q), p.readInt32BE(q + 4) / 100, p.readInt16BE(q + 8)) }
        gz.write([recv, tok, symOf(tok), ltp, ...f, ...ext, ...dep].join(',') + '\n'); ticks++
        const exTs = +ext[4] || Math.floor(recv / 1000)
        const sec = istSec(exTs * 1000)
        engine.onTick({ token: tok, sec, price: ltp, vol: f[2], open: f[5], high: f[6], low: f[7], prevClose: f[8],
          bid: dep.length ? dep[1] : 0, bidQty: dep.length ? dep[0] : 0, ask: dep.length ? dep[16] : 0, askQty: dep.length ? dep[15] : 0 })
      }
    }
    const opened = () => { say('Connected to Zerodha (V0.4 own connection).'); sub([...stocks.keys(), ...optsSub.keys()]) }
    if (ws.on) { ws.on('open', opened); ws.on('message', onMsg); ws.on('error', (e) => say('! connection problem: ' + String(e.message).replace(/access_token=[^&\s]+/g, 'access_token=***')))
      ws.on('close', (c) => { clearInterval(timer); say(`Disconnected (code ${c}).`); resolve() }) }
    else { ws.onopen = opened; ws.onmessage = (ev) => onMsg(ev.data); ws.onerror = () => say('! connection problem'); ws.onclose = () => { clearInterval(timer); say('Disconnected.'); resolve() } }
  })
  await new Promise((r) => { fout.on('close', r); gz.end() })
  say(`Recorded ${ticks} ticks -> ${path.basename(tickF)}`)
  if (TEST) { say(ticks > 0 ? 'CONNECTION TEST OK (ticks received and parsed).' : 'CONNECTION TEST: connected but 0 ticks (normal when the market is closed and nothing changes).'); return }

  // S1 results
  const rows = engine.finish()
  const cols = ['name', 'status', 'reason', 'pct', 'prevClose', 'sOpen', 'sHigh', 'sLow', 'sClose', 'side', 'atm', 'strike', 'strikeShift', 'optTs', 'lot', 'fcHigh', 'fcLow', 'flatFirstCandle',
    'spreadPct0', 'entrySec', 'entry', 'entryAskQty', 'entryNoAsk', 'spreadPctEntry', 'stop', 'stopDistPct', 'target', 'exitSec', 'exit', 'exitWhy', 'exitNoBid', 'best', 'gross', 'costs', 'net']
  fs.writeFileSync(path.join(OUT, `s1-all-${DAY}.csv`), cols.join(',') + '\n' + rows.map((r) => cols.map((c) => (c.endsWith('Sec') && r[c] != null ? hms(r[c]) : r[c] ?? '')).join(',')).join('\n') + '\n')

  // data known before/at 09:15:30 for the selection: 10-day average range % (slow) + yesterday's 15:29 candle (P4) - fetched now, after the session
  const slow = new Map(), p4 = new Map(); const from = new Date(Date.parse(DAY) - 25 * 86400_000).toISOString().slice(0, 10)
  for (const [tok, info] of stocks) {
    try {
      const d = (await (await get(`https://api.kite.trade/instruments/historical/${tok}/day?from=${from}&to=${DAY}`)).json()).data?.candles ?? []
      const prev = d.filter((c) => c[0].slice(0, 10) < DAY).slice(-10)
      if (prev.length >= 5) slow.set(info.name, +(100 * prev.reduce((a, c) => a + (c[2] - c[3]) / c[4], 0) / prev.length).toFixed(2))
      const lastDay = prev.at(-1)?.[0].slice(0, 10)
      if (lastDay) { const m = (await (await get(`https://api.kite.trade/instruments/historical/${tok}/minute?from=${lastDay}+15:00:00&to=${lastDay}+15:30:00`)).json()).data?.candles ?? []
        const c = m.at(-1); const r = rows.find((x) => x.name === info.name); if (c && r?.sOpen) p4.set(info.name, r.sOpen >= c[3] && r.sOpen <= c[2]) } // yesterday's LAST candle (15:29; 15:14 on older days)
      await new Promise((s) => setTimeout(s, 350))
    } catch (e) { if (String(e.message).includes('403')) break }
  }
  const RULER = slow.get('CONCOR') ?? null // S1 FINAL: Concor is the ruler for slow stocks
  const base = select(rows, { n: 5, ruler: RULER, slow, p4, useP4: true })
  const lines = [`V0.4 S1 LIVE PAPER - ${DAY} (expiry ${EXP}) - PAPER ONLY`, `Rules = S1 FINAL (Amit 28 Dec 12:24): top 5 gainers + 5 losers at 09:15:30, skip slow (avg 10-day range <= CONCOR's ${RULER ?? 'n/a'}%), skip if open inside yesterday's last candle, green=CALL / red=PUT, ATM or next liquid strike, entry above the option's first 30-s high by 09:16 at the ask, stop its low / +10% / 09:30 at the bid, 1 lot, full costs.`, '']
  const fmt = (label, s) => `${label.padEnd(34)} trades ${String(s.n).padStart(3)} | wins ${s.wins} (${s.winPct}%) | gross ${s.gross} | costs ${s.costs} | NET Rs ${s.net}`
  lines.push(fmt('S1 FINAL (the result)', summary(base.traded)))
  lines.push(fmt('all qualifying stocks (rank study)', summary(rows.filter((r) => r.status === 'closed'))))
  const closed = rows.filter((r) => r.status === 'closed')
  try { await stockMoves(tickF, closed) } catch (e) { lines.push('', 'stock moves: could not compute (' + e.message + ') - price-gap group not checked, trades are unaffected') }
  try { lines.push(...angles(base, closed)) } catch (e) { lines.push('', 'angles: could not compute (' + e.message + ') - trades above are unaffected') }
  try { await replayTests(tickF, closed); lines.push(...testLines(base.traded, closed))
    const mainSet = new Set(base.traded.map((r) => r.name)), ids = ['LIVE', ...TESTS.map((t) => t.id)] // one row per trade for the 15/30-day rule reports (Amit 29 Dec 17:00)
    fs.writeFileSync(path.join(OUT, `s1-tests-${DAY}.csv`), ['day,part,name,option,pct,gap,stopDist,stockMove,group,' + ids.join(','), ...closed.map((r) => [DAY, mainSet.has(r.name) ? 'MAIN' : 'BACKGROUND', r.name, r.optTs, r.pct, r.spreadPctEntry, r.stopDistPct, r.stockMove ?? '', r.group ?? '', ...ids.map((k) => r.test[k])].join(','))].join('\n') + '\n') } catch (e) { lines.push('', 'background tests: could not compute (' + e.message + ') - trades are unaffected') }
  if (!lines.some((l) => l.includes('=== MAIN'))) for (const r of base.traded) lines.push(`  ${r.name} ${r.optTs} buy ${r.entry} sell ${r.exit} (${r.exitWhy}) net Rs ${r.net}`) // fallback if the angles failed
  const late = rows.filter((r) => r.optToken && optsSub.get(r.optToken)?.lateSub).length
  lines.push('', `Notes: ${rows.filter((r) => r.status === 'closed').length} stocks traded in total; ${late} trades used a strike subscribed late (first candle may be incomplete); P4 data for ${p4.size} stocks, slow data for ${slow.size}.`)
  fs.writeFileSync(path.join(OUT, `s1-report-${DAY}.txt`), lines.join('\n') + '\n')
  say('S1 report written: ' + `s1-report-${DAY}.txt`); say('V0.4 S1 live DONE.')
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main().catch((e) => { console.log('ERROR ' + String(e.message).replace(/access_token=[^&\s]+/g, 'access_token=***')); process.exitCode = 1 })
