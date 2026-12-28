// v04/tools/s1-past.mjs - V0.4 S1 PAST-DATA PAPER TEST on 1-minute candles (HINT ONLY - live 30-s ticks decide). Built by HQ 28 Dec 2026 (Amit 02:37).
// Reads what s1-download.mjs saved: v04\data\s1\EXPIRY\stocks\SYM-day.csv, SYM-min.csv (09:14-09:40), options\TRADINGSYMBOL.csv (time,o,h,l,c,v,oi), manifest.json (lot).
// No network, no orders. Writes v04\data\s1\EXPIRY\past\s1-past-trades.csv + s1-past-report.txt.
//
// 1-MINUTE MAPPING of S1 (v04/STRATEGIES.md), no future data:
//  stock 09:15 candle = first candle: colour (close vs open; equal = doji -> no trade), %change = 09:15 close vs previous day close
//  strike = nearest to the 09:15 close; if that option has no 09:15 candle with volume, the next nearest of the 3 nearest that has (rule b)
//  option first candle = its 09:15 candle (high H, low L). No entry before 09:15:30 -> earliest entry = the 09:16 candle:
//  entry if the 09:16 candle's high > H; fill = H (or the 09:16 open if it opened above H) + slippage. Later breaks = no trade (by 09:16 rule).
//  exits from the entry candle on: low <= L -> stop at L (or the open if it opened below); high >= +10% -> target; both in one candle -> STOP (A5);
//  entry candle itself: only a stop can be hit (we cannot know the order inside the minute) -> conservative. Else sell at the 09:30 open.
//  slippage allowance (spread) on entry and exit: SLIP% of price each side (default 0.5%, also reported at 1%). Full 2026 costs (STT 0.15%).
//  CONTRACT/DAYS: the expiry's contract is the 'current month' only after the previous expiry; days in its final week (<= 7 days to expiry) are
//  reported separately (A3 would use next month there).
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const here = path.dirname(fileURLToPath(import.meta.url))
const arg = (n, d) => { const a = process.argv.find((x) => x.startsWith(`--${n}=`)); return a ? a.split('=')[1] : d }

export const COST = { brokerage: 20, stt: 0.0015, exch: 0.0003503, sebi: 10 / 1e7, gst: 0.18, stamp: 0.00003 }
export function costs(buyV, sellV, c = COST) { const brk = 2 * c.brokerage, exch = (buyV + sellV) * c.exch, sebi = (buyV + sellV) * c.sebi; return +(brk + sellV * c.stt + exch + sebi + (brk + exch + sebi) * c.gst + buyV * c.stamp).toFixed(2) }
const readCsv = (f) => { if (!fs.existsSync(f)) return []; const L = fs.readFileSync(f, 'utf8').trim().split(/\r?\n/); return L.slice(1).filter(Boolean).map((l) => l.split(',')) }
export const byDistance = (ks, px) => [...ks].sort((a, b) => Math.abs(a - px) - Math.abs(b - px) || a - b)

// one stock-day -> trade row (pure; tested)
// min: Map 'HH:MM' -> {o,h,l,c,v} of the stock; opt: Map strike -> { CE: Map hhmm->candle, PE: ... }
export function simulate({ prevClose, min, opt, lot, slip = 0.005 }) {
  const r = { status: 'no_trade' }
  const s15 = min.get('09:15'); if (!s15 || !(prevClose > 0)) return { ...r, reason: 'no 09:15 stock candle' }
  r.pct = +(100 * (s15.c / prevClose - 1)).toFixed(3); r.sOpen = s15.o; r.sClose = s15.c
  if (s15.c === s15.o) return { ...r, reason: 'doji (A1)' }
  const type = s15.c > s15.o ? 'CE' : 'PE'; r.side = type
  const ks = [...opt.keys()].filter((k) => opt.get(k)[type]?.size); if (!ks.length) return { ...r, reason: 'no option data' }
  const order = byDistance(ks, s15.c).slice(0, 3); r.atm = order[0]
  let c15 = null, k = null
  for (const kk of order) { const c = opt.get(kk)[type].get('09:15'); if (c && c.v > 0) { c15 = c; k = kk; break } }
  if (!c15) return { ...r, reason: 'no liquid strike (rule b)' }
  const om = opt.get(k)[type]; Object.assign(r, { strike: k, strikeShift: k === order[0] ? 0 : 1, H: c15.h, L: c15.l, lot })
  const c16 = om.get('09:16'); if (!c16 || !(c16.h > c15.h)) return { ...r, reason: 'option high not broken in the 09:16 candle' }
  const raw = c16.o > c15.h ? c16.o : c15.h; const entry = +(raw * (1 + slip)).toFixed(2), target = +(raw * 1.10).toFixed(2)
  Object.assign(r, { status: 'closed', entryTime: '09:16', entry, target, stopDistPct: +(100 * (raw - c15.l) / raw).toFixed(2) })
  let exit = null, why = null, t = null
  if (c16.l <= c15.l) { exit = c15.l; why = 'stop'; t = '09:16' } // entry minute: only the stop is assumed (conservative)
  for (let m = 17; !why && m < 30; m++) {
    const hh = `09:${m}`, c = om.get(hh); if (!c) continue
    if (c.l <= c15.l) { exit = c.o < c15.l ? c.o : c15.l; why = 'stop'; t = hh } // stop first if both (A5)
    else if (c.h >= target) { exit = c.o > target ? c.o : target; why = 'target'; t = hh }
  }
  if (!why) { const c30 = om.get('09:30'); let last = null; for (let m = 29; m >= 16 && !last; m--) last = om.get(`09:${m}`); exit = c30 ? c30.o : last?.c ?? raw; why = c30 ? 'time 09:30' : 'time 09:30 (last price)'; t = '09:30' }
  const ex = +(exit * (1 - slip)).toFixed(2)
  Object.assign(r, { exit: ex, exitWhy: why, exitTime: t, gross: +((ex - entry) * lot).toFixed(2) }); r.costs = costs(entry * lot, ex * lot); r.net = +(r.gross - r.costs).toFixed(2)
  return r
}
export function pick(rows, { n = 5, slowCut = 1.5, useSlow = true, f2 = false } = {}) {
  const pool = rows.filter((r) => r.pct != null && r.side && r.strike != null && !(useSlow && r.slow != null && r.slow < slowCut))
  const g = pool.filter((r) => r.pct > 0).sort((a, b) => b.pct - a.pct).slice(0, n), l = pool.filter((r) => r.pct < 0).sort((a, b) => a.pct - b.pct).slice(0, n)
  return [...g, ...l].filter((r) => r.status === 'closed' && !(f2 && r.stopDistPct > 10))
}
export function stats(tr) {
  const n = tr.length, w = tr.filter((t) => t.net > 0).length, net = tr.reduce((a, t) => a + t.net, 0)
  const days = new Map(); for (const t of tr) days.set(t.day, (days.get(t.day) || 0) + t.net)
  const dv = [...days.values()]
  return { n, wins: w, winPct: n ? Math.round(100 * w / n) : 0, net: Math.round(net), avg: n ? Math.round(net / n) : 0, days: dv.length, losingDays: dv.filter((x) => x < 0).length, worstDay: dv.length ? Math.round(Math.min(...dv)) : 0 }
}

function selftest() {
  const ok = (c, m) => { if (!c) { console.log('SELFTEST FAIL ' + m); process.exit(1) } }
  const C = (o, h, l, c, v = 100) => ({ o, h, l, c, v })
  const min = new Map([['09:15', C(100, 101, 99.8, 100.8)]])
  const ce = new Map([['09:15', C(5, 6, 4.8, 5.8)], ['09:16', C(5.9, 6.3, 5.7, 6.2)], ['09:20', C(6.3, 6.7, 6.2, 6.6)]])
  const opt = new Map([[100, { CE: ce, PE: new Map() }], [105, { CE: new Map([['09:15', C(2, 2, 2, 2, 0)]]), PE: new Map() }]])
  const r = simulate({ prevClose: 99, min, opt, lot: 100, slip: 0 })
  ok(r.status === 'closed' && r.entry === 6 && r.exitWhy === 'target' && r.exit === 6.6, 'target ' + JSON.stringify(r))
  const ce2 = new Map([['09:15', C(5, 6, 4.8, 5.8)], ['09:16', C(5.9, 6.3, 4.7, 5)]])
  const r2 = simulate({ prevClose: 99, min, opt: new Map([[100, { CE: ce2, PE: new Map() }]]), lot: 100, slip: 0 })
  ok(r2.exitWhy === 'stop' && r2.exit === 4.8 && r2.net < 0, 'stop in entry minute')
  const ce3 = new Map([['09:15', C(5, 6, 4.8, 5.8)], ['09:16', C(5.9, 5.95, 5.7, 5.8)], ['09:17', C(5.8, 7, 5.7, 6.9)]])
  ok(simulate({ prevClose: 99, min, opt: new Map([[100, { CE: ce3, PE: new Map() }]]), lot: 100 }).status === 'no_trade', 'break after 09:16 -> no trade')
  ok(simulate({ prevClose: 99, min: new Map([['09:15', C(100, 101, 99, 100)]]), opt, lot: 100 }).reason.startsWith('doji'), 'doji')
  ok(Math.abs(costs(10000, 11000) - 72.71) < 0.05, 'costs')
  console.log('SELFTEST OK')
}

function main() {
  if (process.argv.includes('--selftest')) return selftest()
  const EXP = arg('expiry', '2026-12-29'), DIR = path.join(here, '..', 'data', 's1', EXP), OUT = path.join(DIR, 'past'); fs.mkdirSync(OUT, { recursive: true })
  const PREV = arg('prev-expiry', '2026-11-24') // the contract is 'current month' only after the previous monthly expiry
  const man = JSON.parse(fs.readFileSync(path.join(DIR, 'manifest.json'), 'utf8'))
  const optFiles = fs.readdirSync(path.join(DIR, 'options'))
  const all = { s05: [], s10: [] }
  let stocksDone = 0
  for (const [name, info] of Object.entries(man.stocks)) {
    const day = readCsv(path.join(DIR, 'stocks', `${name}-day.csv`)).map((p) => ({ d: p[0], o: +p[1], h: +p[2], l: +p[3], c: +p[4] }))
    const minRows = readCsv(path.join(DIR, 'stocks', `${name}-min.csv`))
    if (!day.length || !minRows.length) continue
    const minByDay = new Map(); for (const p of minRows) { const d = p[0].slice(0, 10), hm = p[0].slice(11, 16); if (!minByDay.has(d)) minByDay.set(d, new Map()); minByDay.get(d).set(hm, { o: +p[1], h: +p[2], l: +p[3], c: +p[4], v: +p[5] }) }
    const re = new RegExp(`^${name.replace(/[-&]/g, (m) => '\\' + m)}(\\d{2}[A-Z]{3})([\\d.]+)(CE|PE)\\.csv$`)
    const optByDay = new Map() // day -> strike -> {CE,PE}
    for (const f of optFiles) {
      const m = f.match(re); if (!m) continue
      const k = +m[2], ty = m[3]
      for (const p of readCsv(path.join(DIR, 'options', f))) { const d = p[0].slice(0, 10), hm = p[0].slice(11, 16)
        if (!optByDay.has(d)) optByDay.set(d, new Map()); const dm = optByDay.get(d); if (!dm.has(k)) dm.set(k, { CE: new Map(), PE: new Map() })
        dm.get(k)[ty].set(hm, { o: +p[1], h: +p[2], l: +p[3], c: +p[4], v: +p[5] }) }
    }
    for (let i = 1; i < day.length; i++) {
      const D = day[i].d; if (D <= PREV || D > EXP) continue
      const prev = day.slice(Math.max(0, i - 10), i); const slow = prev.length >= 5 ? +(100 * prev.reduce((a, x) => a + (x.h - x.l) / x.c, 0) / prev.length).toFixed(2) : null
      const daysToExp = (Date.parse(EXP) - Date.parse(D)) / 86400_000
      for (const [key, slip] of [['s05', 0.005], ['s10', 0.01]]) {
        const r = simulate({ prevClose: day[i - 1].c, min: minByDay.get(D) || new Map(), opt: optByDay.get(D) || new Map(), lot: info.lot, slip })
        all[key].push({ day: D, name, slow, finalWeek: daysToExp <= 7, ...r })
      }
    }
    stocksDone++
  }
  // ---- S1 FINAL (Amit 28 Dec 12:24): slow = avg 10-day range <= CONCOR's that day; P4 = today's 09:15 open inside yesterday's 15:29 candle -> no trade
  const concor = new Map(); for (const r of all.s05) if (r.name === 'CONCOR' && r.slow != null) concor.set(r.day, r.slow)
  const p1529 = new Map() // name -> Map day -> {h,l}
  for (const name of Object.keys(man.stocks)) { const m = new Map(); for (const p of readCsv(path.join(DIR, 'stocks', `${name}-1529.csv`))) m.set(p[0], { h: +p[2], l: +p[3] }); p1529.set(name, m) }
  const prevDay = new Map(); for (const [name] of Object.entries(man.stocks)) { const d = readCsv(path.join(DIR, 'stocks', `${name}-day.csv`)).map((p) => p[0]); const m = new Map(); for (let i = 1; i < d.length; i++) m.set(d[i], d[i - 1]); prevDay.set(name, m) }
  let p4Known = 0, p4Missing = 0
  for (const key of ['s05', 's10']) for (const r of all[key]) {
    const cs = concor.get(r.day); r.slowFinal = cs == null || r.slow == null ? null : r.slow <= cs
    const pd = prevDay.get(r.name)?.get(r.day), c = pd ? p1529.get(r.name)?.get(pd) : null
    if (c && r.sOpen != null) { r.p4 = r.sOpen >= c.l && r.sOpen <= c.h; if (key === 's05') p4Known++ } else { r.p4 = null; if (key === 's05') p4Missing++ }
  }
  const pickFinal = (rows) => { const pool = rows.filter((r) => r.pct != null && r.side && r.strike != null && r.slowFinal === false && r.p4 === false)
    const g = pool.filter((r) => r.pct > 0).sort((a, b) => b.pct - a.pct).slice(0, 5), l = pool.filter((r) => r.pct < 0).sort((a, b) => a.pct - b.pct).slice(0, 5)
    return [...g, ...l].filter((r) => r.status === 'closed') }
  const cols = ['day', 'name', 'finalWeek', 'status', 'reason', 'pct', 'slow', 'slowFinal', 'p4', 'side', 'atm', 'strike', 'strikeShift', 'lot', 'H', 'L', 'entry', 'target', 'stopDistPct', 'exit', 'exitWhy', 'exitTime', 'gross', 'costs', 'net']
  fs.writeFileSync(path.join(OUT, 's1-past-trades.csv'), cols.join(',') + '\n' + all.s05.map((r) => cols.map((c) => r[c] ?? '').join(',')).join('\n') + '\n')
  const L = [], fmt = (lab, s) => `${lab.padEnd(26)} trades ${String(s.n).padStart(4)} | win ${String(s.winPct).padStart(3)}% | NET Rs ${String(s.net).padStart(8)} | avg/trade ${String(s.avg).padStart(5)} | losing days ${s.losingDays}/${s.days} | worst day ${s.worstDay}`
  const A3 = (rows) => rows.filter((r) => !r.finalWeek)
  const daysA3 = [...new Set(A3(all.s05).map((r) => r.day))].sort()
  L.push(`V0.4 S1 FINAL - PAST-DATA TEST (1-minute candles = HINT ONLY; live 30-s ticks decide) - contract ${EXP}, ${stocksDone} stocks`)
  L.push(`Days (contract = current month): ${daysA3[0]} .. ${daysA3.at(-1)} = ${daysA3.length} days.`)
  L.push(`Rules = S1 FINAL (Amit 28 Dec 12:24): top 5 gainers + 5 losers at 09:15, skip slow (avg 10-day range <= CONCOR's), skip if open inside yesterday's 15:29 candle,`)
  L.push(`green = CALL / red = PUT, ATM or next liquid strike, entry in the 09:16 candle above the option's 09:15 high, stop its low, +10% or 09:30. Full costs.`, '')
  const tr05 = [], tr10 = []; for (const d of daysA3) { tr05.push(...pickFinal(A3(all.s05).filter((r) => r.day === d))); tr10.push(...pickFinal(A3(all.s10).filter((r) => r.day === d))) }
  L.push(fmt('RESULT, slippage 0.5%', stats(tr05)))
  L.push(fmt('RESULT, slippage 1.0%', stats(tr10)))
  const w = tr05.filter((t) => t.net > 0), lo = tr05.filter((t) => t.net <= 0)
  L.push('', `Average win Rs ${w.length ? Math.round(w.reduce((a, t) => a + t.net, 0) / w.length) : 0} | average loss Rs ${lo.length ? Math.round(lo.reduce((a, t) => a + t.net, 0) / lo.length) : 0} (slippage 0.5%)`)
  L.push(`Data check: gap filter data for ${p4Known} stock-days, missing for ${p4Missing} (missing = not traded). Concor ruler days: ${concor.size}.`)
  const rows = A3(all.s05)
  const ex = tr05.filter((r) => r.day === daysA3.at(-1)).slice(0, 2)
  L.push('', 'Example trades (last day):'); for (const r of ex) L.push(`  ${r.day} ${r.name} ${r.pct > 0 ? '+' : ''}${r.pct}% ${r.side} ${r.strike}: buy ${r.entry} -> ${r.exitWhy} ${r.exit} at ${r.exitTime}, lot ${r.lot}, net Rs ${r.net}`)
  const byDay = new Map(); for (const t of tr05) byDay.set(t.day, (byDay.get(t.day) || 0) + t.net)
  L.push('', 'Per day (slippage 0.5%): ' + [...byDay].map(([d, v]) => `${d.slice(5)} ${Math.round(v)}`).join(' | '))
  L.push('', 'NOT tested here: 30-second candles (1-min used, entry 09:16 minute instead of 09:15:30-09:16), F1 spread / real bid-ask (not in past data), real fills.')
  void rows
  fs.writeFileSync(path.join(OUT, 's1-past-report.txt'), L.join('\n') + '\n')
  console.log(L.join('\n')); console.log('\nS1 PAST TEST DONE')
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main()
