// v04/app/s1-rules10.mjs - THE 10 LOCKED RULES (v04/RULES.md), PAPER ONLY, no orders. Runs after s1-live.mjs has saved the morning's ticks (09:40) and goes
// through that file tick by tick in time order, so it knows only what was known at each second. It never changes s1-live.mjs or its trades.
// Versions (AMIT 30 Dec): MAIN = first stock on the losers list | MIRROR = first gainer (14:16) | 5+5 = top 5 losers + top 5 gainers, failed ones dropped (15:34)
// Open points shown as tests: NEXT = if the first stock fails a rule known at 09:15:30, take the next on the list; liquidity gap limit 2/3/5/8 %.
// Usage: node s1-rules10.mjs [--day=YYYY-MM-DD] [--root=DIR of data\live] [--offline] [--prev=v0-candles.csv] [--selftest]
import fs from 'node:fs'
import path from 'node:path'
import zlib from 'node:zlib'
import readline from 'node:readline'
import { fileURLToPath } from 'node:url'
import { byDistance, costs, T, hms, istDay, csvSplit } from './s1-live.mjs'

const here = path.dirname(fileURLToPath(import.meta.url))
const V0 = process.env.V0_LIVE_FEED_DIR || 'D:\\intraday\\live-feed'
const A = Object.fromEntries(process.argv.slice(2).map((a) => { const m = a.match(/^--([^=]+)(?:=(.*))?$/); return m ? [m[1], m[2] ?? true] : [a, true] }))
const OPEN = T(9, 15), DEC = T(9, 15, 30), LAST = T(9, 16), OUT = T(9, 30)
export const GAP = 5 // accepted by AMIT 31 Dec 10:03
export const BUYERS = 7 // AMIT 2 Jan 2027 17:31: "Yes 7 buyers or more if less then we find strikes correct which has 7 buyers or more" (orders at the 5 best prices together at 09:15:30)
export const STRIKES = 3 // at most the 3 nearest strikes (CLAUDE'S SETTING)

// one option symbol -> parts, e.g. MPHASIS27JAN2260PE (names can hold digits, & and -)
export const parseOpt = (s) => { const m = s.match(/^(.+?)(\d{2}(?:JAN|FEB|MAR|APR|MAY|JUN|JUL|AUG|SEP|OCT|NOV|DEC))(\d+(?:\.\d+)?)(CE|PE)$/); return m ? { name: m[1], exp: m[2], strike: +m[3], type: m[4] } : null }

export async function loadTicks(file) { // -> per symbol list of ticks 09:15:00-09:31 in recorded order
  const st = new Map(), op = new Map()
  const rl = readline.createInterface({ input: fs.createReadStream(file).pipe(zlib.createGunzip()), crlfDelay: Infinity })
  let first = true
  for await (const line of rl) {
    if (first) { first = false; continue }
    const p = line.split(',', 48); if (p.length < 18 || !p[17]) continue
    const sec = (+p[17] + 19800) % 86400; if (sec < OPEN || sec > T(9, 31)) continue
    const t = { sec, px: +p[3], vol: +p[6], open: +p[9], high: +p[10], low: +p[11], prev: +p[12], bq: +p[18] || 0, bid: +p[19] || 0, aq: +p[33] || 0, ask: +p[34] || 0 }
    const o = parseOpt(p[2]), m = o ? op : st
    if (o) { t.b = [18, 21, 24, 27, 30].map((i) => [+p[i] || 0, +p[i + 1] || 0]); t.a = [33, 36, 39, 42, 45].map((i) => [+p[i] || 0, +p[i + 1] || 0]); const cnt = (l) => l.reduce((x, i) => x + (parseInt(p[i], 10) || 0), 0); t.nb = cnt([20, 23, 26, 29, 32]); t.na = cnt([35, 38, 41, 44, 47]) } // 5 best buyers / sellers: [quantity, price]
    if (!m.has(p[2])) m.set(p[2], { info: o, t: [] }); m.get(p[2]).t.push(t)
  }
  return { st, op }
}
const lastBefore = (a, sec) => { let r = null; for (const t of a) { if (t.sec >= sec) break; r = t } return r }

// One stock through rules 3-10. prevC = yesterday's 15:15-15:30 candle {hi, lo}; lots: Map name->lot. Everything up to the entry uses data before that second.
export function runStock(name, d, chain, prevC, lot, gapMax = GAP, minLots = 1, minBuyers = BUYERS, maxStrikes = STRIKES) {
  const r = { name, rules: { 1: '?', 2: 'ok', 3: '?', 4: '?', 5: '?', 6: '?', 7: '?', 8: '?', 9: '?', 10: '?' }, status: 'no trade' }
  const no = (rule, why) => { r.rules[rule] = 'NO'; r.reason = `rule ${rule}: ${why}`; return r }
  const f = lastBefore(d.t, DEC); if (!f) return no(4, 'no stock price in the first 30 s')
  r.open = f.open; r.close30 = f.px; r.pct = +(100 * (f.px / f.prev - 1)).toFixed(2)
  if (!prevC) { r.reason = "rule 3: NOT CHECKED (no candle of yesterday)"; return r }
  r.prevC = prevC
  if (!(lot > 0)) { r.reason = 'lot size unknown - NOT CHECKED'; return r }
  if (f.open >= prevC.lo && f.open <= prevC.hi) return no(3, `opened ${f.open} inside yesterday's last 15-min candle ${prevC.lo}-${prevC.hi}`)
  r.rules[3] = 'ok'
  if (f.px === f.open) return no(5, 'first candle has no colour')
  r.side = f.px > f.open ? 'CE' : 'PE'; r.colour = r.side === 'CE' ? 'green' : 'red'; r.rules[5] = 'ok'
  const order = byDistance([...(chain?.get(r.side)?.keys() ?? [])].sort((a, b) => a - b), f.px).slice(0, maxStrikes); let o = null; r.tried = []
  for (const k of order) { // at-the-money first, then the next nearest
    const c = chain.get(r.side).get(k), q = lastBefore(c.t, DEC), gap = q?.bid > 0 && q?.ask > 0 ? 100 * (q.ask - q.bid) / q.ask : null
    const ok = q && q.vol > 0 && gap != null && gap <= gapMax && q.bq >= lot * minLots && q.aq >= lot * minLots && (q.nb ?? 0) >= minBuyers
    r.tried.push(`${k}${r.side}: ${gap == null ? 'no buyer or seller' : `gap ${gap.toFixed(1)}%, ${q.nb ?? 0} buyers, ${q.na ?? 0} sellers, quantity at the best price buyers ${q.bq}, sellers ${q.aq}${q.vol > 0 ? '' : ', not traded yet'}${q.bq < lot || q.aq < lot ? `, less than 1 lot of ${lot}` : ''}`}${ok ? ' ok' : ''}`)
    if (ok) { o = { k, c, q, gap }; break }
  }
  if (!o) return no(6, `no strike with ${minBuyers || 1}+ buyers, ${minLots} lot and gap up to ${gapMax}% (${r.tried.join('; ') || 'no option recorded'})`)
  const seen = o.c.t.filter((t) => t.sec < DEC && t.vol > 0).map((t) => t.px) // the exchange's high/low field can lag the last trade by a second or more (found 31 Dec), so both are used
  Object.assign(r, { strike: o.k, opt: o.c.sym, lot, gap: +o.gap.toFixed(1), nb: o.q.nb ?? 0, ns: o.q.na ?? 0, away: order.indexOf(o.k), hi: Math.max(o.q.high, ...seen), lo: Math.min(o.q.low, ...seen) }); r.rules[1] = r.rules[6] = 'ok' // the exchange's own high/low of the option at 09:15:30
  let i = o.c.t.findIndex((t) => t.sec >= DEC && t.sec <= LAST && t.px > r.hi)
  if (i < 0) { r.reason = `rule 7: option did not go above ${r.hi} by 09:16`; r.rules[4] = 'ok'; r.rules[7] = 'no entry'; return r }
  const e = o.c.t[i]; r.rules[4] = r.rules[7] = r.rules[10] = 'ok'
  Object.assign(r, { status: 'trade', inSec: e.sec, buy: e.ask > 0 ? e.ask : e.px }); const target = +(r.buy * 1.1).toFixed(2); r.stopPct = +(100 * (1 - r.lo / r.buy)).toFixed(1)
  let x = null; for (i++; i < o.c.t.length; i++) { const t = o.c.t[i]
    if (t.px <= r.lo) { x = t; r.why = 'stop'; break } if (t.px >= target) { x = t; r.why = '+10%'; break } if (t.sec >= OUT) { x = t; r.why = '09:30'; break } }
  if (!x) { x = o.c.t.at(-1); r.why = '09:30 (last price)' }
  r.outSec = x.sec; r.sell = x.bid > 0 ? x.bid : x.px; r.rules[8] = r.rules[9] = 'ok'
  r.net = Math.round((r.sell - r.buy) * lot - costs(r.buy * lot, r.sell * lot))
  const bt = o.c.t.filter((t) => t.sec > r.inSec && t.sec < r.outSec), stockAt = (sec) => lastBefore(d.t, sec + 1)?.px
  r.best = +(100 * (Math.max(r.buy, ...bt.map((t) => t.px)) / r.buy - 1)).toFixed(1)
  r.stockMove = +((r.side === 'CE' ? 1 : -1) * 100 * (stockAt(r.outSec) / stockAt(r.inSec) - 1)).toFixed(2)
  // DAILY TEST C (Amit 31 Dec 10:11): the same trade with 2 lots, filled from the buyers / sellers really waiting at that second; and the money used
  const fill = (lv, q, px) => { let g = 0, v = 0; for (const [n, p] of lv ?? []) { const t = p > 0 ? Math.min(n, q - g) : 0; g += t; v += t * p } return { px: g ? v / g : px, full: g >= q } }
  { const q = 2 * lot, b = fill(e.a, q, r.buy); const t2 = +(b.px * 1.1).toFixed(2); let y = null; for (let j = o.c.t.indexOf(e) + 1; j < o.c.t.length; j++) { const t = o.c.t[j]; if (t.px <= r.lo || t.px >= t2 || t.sec >= OUT) { y = t; break } } y ??= o.c.t.at(-1)
    const z = fill(y.b, q, y.bid > 0 ? y.bid : y.px); r.two = { buy: +b.px.toFixed(2), sell: +z.px.toFixed(2), outSec: y.sec, full: b.full && z.full, cap: Math.round(b.px * q), risk: Math.round((b.px - r.lo) * q), net: Math.round((z.px - b.px) * q - costs(b.px * q, z.px * q)) } }
  r.cap = Math.round(r.buy * lot); r.risk = Math.round((r.buy - r.lo) * lot)
  r.askLots = +(e.aq / lot).toFixed(1); r.late = [2, 5, 10].map((n) => { const t = o.c.t.find((x) => x.sec >= r.inSec + n); return t?.ask > 0 ? +(100 * (t.ask / r.buy - 1)).toFixed(1) : null })
  r.group = groupOf(r); return r
}
// LOSS GROUPS for the 10-rule version (one losing trade = one group = one cause = one fix), checked in this order. CLAUDE'S SUGGESTION, Amit asked 30 Dec 16:02.
export const GROUPS = { G1: 'price gap: stock was not against us, option still lost', G2: 'gave back: was up 5% or more, then lost', G3: 'big stop: stop more than 10% away', G4: 'false break: small stop hit soon, never up 5%', G5: 'no move: still losing at 09:30' }
export function groupOf(r) {
  if (!(r.net < 0)) return null
  if (r.stockMove != null && r.stockMove >= -0.05) return 'G1'
  if (r.best >= 5) return 'G2'
  if (r.why !== 'stop') return 'G5'
  return r.stopPct > 10 ? 'G3' : 'G4'
}
const avg = (a) => a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0, med = (a) => { const b = [...a].sort((x, y) => x - y); return b.length ? b[b.length >> 1] : null }
export function groupLines(tr) { return Object.entries(GROUPS).map(([g, t]) => { const l = tr.filter((r) => r.group === g); return `  ${g} ${t}: ${l.length} trades, Rs ${Math.round(l.reduce((s, r) => s + r.net, 0))}${l.length && l.length < 13 ? ' (' + l.map((r) => r.name).join(', ') + ')' : ''}` }) }
export function consLines(all) {
  const tr = all.filter((r) => r.status === 'trade'), w = tr.filter((r) => r.net > 0), l = tr.filter((r) => r.net <= 0), r6 = all.filter((r) => r.rules[6] === 'NO').length, r6ok = all.filter((r) => r.rules[6] === 'ok').length, f = (x) => x == null ? 'n/a' : x.toFixed(1)
  return [`  C1/C3 speed: buy signal ${tr.length ? med(tr.map((r) => r.inSec)) - DEC : 'n/a'} s after 09:15:30 (middle trade); buying 2 / 5 / 10 s late costs on average ${[0, 1, 2].map((i) => f(avg(tr.map((r) => r.late[i]).filter((x) => x != null)))).join(' / ')}% more`,
    `  C2 big stop: average stop ${f(avg(tr.map((r) => r.stopPct)))}% away against a 10% target; stop > 10% in ${tr.filter((r) => r.stopPct > 10).length} of ${tr.length}; average win Rs ${Math.round(avg(w.map((r) => r.net)))}, average loss Rs ${Math.round(avg(l.map((r) => r.net)))}, right ${w.length} of ${tr.length}`,
    `  C4 liquidity: ${r6} of ${r6 + r6ok} stocks had no good option at 09:15:30`,
    `  C5 size: sellers at our buy price ${f(med(tr.map((r) => r.askLots)))} lots (middle trade); fewer than 2 lots in ${tr.filter((r) => r.askLots < 2).length} of ${tr.length}`] }

export function runDay({ st, op }, prev, lots, gapMax = GAP, minLots = 1, minBuyers = BUYERS, maxStrikes = STRIKES) {
  const chains = new Map(); for (const [sym, o] of op) { o.sym = sym; if (!chains.has(o.info.name)) chains.set(o.info.name, new Map([['CE', new Map()], ['PE', new Map()]])); chains.get(o.info.name).get(o.info.type).set(o.info.strike, o) }
  const list = []; for (const [n, d] of st) { const f = lastBefore(d.t, DEC); if (f && f.prev > 0) list.push({ n, pct: f.px / f.prev - 1 }) }
  const one = (n) => runStock(n, st.get(n), chains.get(n), prev.get(n), lots.get(n) ?? 0, gapMax, minLots, minBuyers, maxStrikes)
  const res = { stocks: list.length, all: list.map((x) => ({ rank: 0, ...one(x.n) })) }
  for (const [key, s] of [['losers', 1], ['gainers', -1]]) {
    const l = list.filter((x) => s * x.pct < 0).sort((a, b) => s * (a.pct - b.pct)); const top = l.slice(0, 5).map((x, i) => ({ rank: i + 1, ...one(x.n) }))
    let next = null; for (let i = 0; i < l.length && !next; i++) { const r = one(l[i].n); if (r.status === 'trade' || r.rules[7] === 'no entry') next = { rank: i + 1, ...r } }
    res[key] = { top, next }
  }
  return res
}
const isT = (r) => r?.status === 'trade', net = (a) => a.filter(isT).reduce((s, r) => s + r.net, 0), rs = (n) => `Rs ${n > 0 ? '+' : ''}${n}`
// most money in use at the same moment
const peak = (tr, two) => { const ev = tr.flatMap((r) => { const c = two ? r.two.cap : r.cap; return [[r.inSec, 1, c], [two ? r.two.outSec : r.outSec, 0, -c]] }).sort((a, b) => a[0] - b[0] || b[1] - a[1]); let u = 0, m = 0; for (const [, , c] of ev) { u += c; m = Math.max(m, u) } return m }
export function capLines(tr) { if (!tr.length) return ['  no trades']; const sum = (f) => tr.reduce((a, r) => a + f(r), 0)
  return [...tr.map((r) => `  ${r.name}: 1 lot money Rs ${r.cap}, loss if stop hit Rs ${r.risk}, result ${rs(r.net)} | 2 lots money Rs ${r.two.cap}, loss if stop hit Rs ${r.two.risk}, buy ${r.two.buy} sell ${r.two.sell}, result ${rs(r.two.net)}${r.two.full ? '' : ' (NOT enough buyers/sellers for 2 lots)'}`),
    `  TOTAL 1 lot: money of all trades Rs ${sum((r) => r.cap)}, most in use at once Rs ${peak(tr)}, result ${rs(sum((r) => r.net))}`, `  TOTAL 2 lots: money of all trades Rs ${sum((r) => r.two.cap)}, most in use at once Rs ${peak(tr, 1)}, result ${rs(sum((r) => r.two.net))}`] }
export function report(DAY, res, byGap, notes) {
  const show = (r) => { const q = Object.entries(r.rules).filter(([, v]) => v !== 'ok').map(([k, v]) => `${k} ${v}`)
    return isT(r) ? `  #${r.rank} ${r.name} ${r.pct}% ${r.colour} | ${r.opt} lot ${r.lot} | candle ${r.lo}-${r.hi} gap ${r.gap}%, ${r.nb} buyers ${r.ns} sellers | buy ${r.buy} ${hms(r.inSec)} sell ${r.sell} ${hms(r.outSec)} (${r.why}) stop ${r.stopPct}% | ${rs(r.net)} | rules 1-10 passed`
      : `  #${r.rank} ${r.name} ${r.pct}% | NO TRADE - ${r.reason}` }
  const L = [`V0.4 THE 10 RULES - ${DAY} - PAPER ONLY (rule 6: at least ${BUYERS} buyers, 1 lot both sides, gap up to ${GAP}%, else next strike)`, ...notes, '']
  L.push('MAIN (first loser):', show(res.losers.top[0]), 'MIRROR (first gainer):', show(res.gainers.top[0]), '')
  for (const k of ['losers', 'gainers']) L.push(`5+5 ${k}: ${res[k].top.filter(isT).length} trades, ${res[k].top.filter((r) => isT(r) && r.net > 0).length} wins, ${rs(net(res[k].top))}`, ...res[k].top.map(show), '')
  const five = [...res.losers.top, ...res.gainers.top].filter(isT), allT = res.all.filter(isT)
  L.push(`5+5 LOSS GROUPS:`, ...groupLines(five), '', `BACKGROUND (every F&O stock that passed all rules, to learn from more trades): ${allT.length} trades, ${allT.filter((r) => r.net > 0).length} wins, ${rs(net(allT))}`, ...groupLines(allT), '', "REVIEWER'S CONS checked on these background trades:", ...consLines(res.all), '')
  L.push('TEST 1 LOT AGAINST 2 LOTS + MONEY USED (5+5):', ...capLines(five), '')
  L.push('TEST "next on the list if the first fails":', ...['losers', 'gainers'].map((k) => res[k].next ? `  ${k}:` + show(res[k].next) : `  ${k}: none`), '', 'TEST liquidity limit (gap):')
  for (const [g, x] of byGap) L.push(`  ${String(g).padStart(3)}% | first loser ${isT(x.losers.top[0]) ? rs(x.losers.top[0].net) : 'no trade'} | first gainer ${isT(x.gainers.top[0]) ? rs(x.gainers.top[0].net) : 'no trade'} | 5+5 ${[...x.losers.top, ...x.gainers.top].filter(isT).length} trades ${rs(net([...x.losers.top, ...x.gainers.top]))}`)
  return L.join('\n') + '\n'
}

function selftest() {
  const bad = (m) => { console.log('SELFTEST FAIL ' + m); process.exit(1) }, tk = (sec, px, o = {}) => ({ sec, px, vol: 10, open: 100, high: px, low: px, prev: 105, bq: 500, aq: 500, nb: 7, na: 5, bid: px - 0.1, ask: px + 0.1, ...o })
  const mk = (ot) => ({ st: new Map([['AAA', { info: null, t: [tk(OPEN, 100), tk(OPEN + 20, 98)] }]]), op: new Map([['AAA27JAN100PE', { info: parseOpt('AAA27JAN100PE'), t: ot }]]) })
  const go = (ot, p = { lo: 90, hi: 95 }) => runDay(mk(ot), new Map([['AAA', p]]), new Map([['AAA', 100]])).losers.top[0]
  const base = [tk(OPEN + 5, 5, { high: 6, low: 4 }), tk(OPEN + 28, 5.5, { high: 6, low: 4 })]
  let r = go([...base, tk(DEC + 5, 5.8), tk(DEC + 9, 6.2), tk(T(9, 20), 7)]); if (r.buy !== 6.3 || r.why !== '+10%' || r.sell !== 6.9 || r.inSec !== DEC + 9) bad('entry uses the exchange high: ' + JSON.stringify(r))
  r = go([...base, tk(DEC + 9, 6.2), tk(T(9, 17), 4.5), tk(T(9, 18), 4)]); if (r.why !== 'stop' || r.net >= 0) bad('stop')
  r = go([...base, tk(DEC + 9, 6.2), tk(OUT, 6.1)]); if (r.why !== '09:30') bad('time')
  r = go([...base, tk(LAST + 1, 7)]); if (isT(r) || r.rules[7] !== 'no entry') bad('late')
  r = go(base, { lo: 99, hi: 101 }); if (r.rules[3] !== 'NO') bad('rule 3')
  r = go(base, null); if (r.rules[3] !== '?') bad('rule 3 unknown'); 
  r = go([tk(OPEN + 28, 5.5, { bid: 4, ask: 6 })]); if (r.rules[6] !== 'NO') bad('gap')
  r = go([tk(OPEN + 28, 5.5, { aq: 50 })]); if (r.rules[6] !== 'NO') bad('quantity below one lot')
  r = go([tk(OPEN + 28, 5.5, { nb: 6 }), tk(DEC + 9, 6.2, { nb: 9 })]); if (r.rules[6] !== 'NO') bad('6 buyers must fail')
  { const m = mk([tk(OPEN + 28, 5.5, { nb: 6 }), tk(DEC + 9, 6.2)]); m.op.set('AAA27JAN95PE', { info: parseOpt('AAA27JAN95PE'), t: [...base, tk(DEC + 9, 6.2), tk(T(9, 20), 7)] }); const d = (b) => runDay(m, new Map([['AAA', { lo: 90, hi: 95 }]]), new Map([['AAA', 100]]), GAP, 1, b).losers.top[0]
    const a = d(7), b = d(0); if (a.strike !== 95 || a.nb !== 7 || a.net <= 0) bad('next strike with 7 buyers'); if (b.strike !== 100) bad('old rule 6 takes the nearest') }
  if (parseOpt('M&M27JAN3000CE').name !== 'M&M' || parseOpt('360ONE27JAN1000PE').name !== '360ONE' || parseOpt('RELIANCE')) bad('names')
  console.log('SELFTEST OK')
}

async function main() {
  if (A.selftest) return selftest()
  const DAY = A.day || istDay(), root = A.root || path.join(here, '..', 'data', 'live'), dir = path.join(root, DAY)
  const files = fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.startsWith(`ticks-${DAY}`) && f.endsWith('.gz')) : []
  if (!files.length) return console.log(`${DAY}: no tick file - nothing to do.`)
  const rows = fs.readFileSync(path.join(dir, `s1-all-${DAY}.csv`), 'utf8').trim().split(/\r?\n/).map(csvSplit), h = rows[0]
  const lots = new Map(rows.slice(1).filter((r) => +r[h.indexOf('lot')] > 0).map((r) => [r[h.indexOf('name')], +r[h.indexOf('lot')]]))
  const inF = path.join(dir, `r10-inputs-${DAY}.json`); let inp = fs.existsSync(inF) ? JSON.parse(fs.readFileSync(inF, 'utf8')) : { prev: {}, lots: {}, optMin: {} }
  const D = { st: new Map(), op: new Map() }
  for (const f of files) { const x = await loadTicks(path.join(dir, f)); for (const k of ['st', 'op']) for (const [s, v] of x[k]) D[k].has(s) ? D[k].get(s).t.push(...v.t) : D[k].set(s, v) }
  if (A.prev) { // offline: yesterday's candle from V0's recorded minute candles
    for (const l of fs.readFileSync(A.prev, 'utf8').split(/\r?\n/)) { const p = l.split(','); if (p[0] >= '15:15' && p[0] < '15:30') { const c = inp.prev[p[1]] ??= { lo: Infinity, hi: 0 }; c.hi = Math.max(c.hi, +p[3]); c.lo = Math.min(c.lo, +p[4]) } }
  }
  let get = null
  if (!A.offline) { // keys are read by this program only and never printed
    const envF = path.join(V0, '.env'); let KEY = process.env.KITE_API_KEY
    if (fs.existsSync(envF)) for (const line of fs.readFileSync(envF, 'utf8').split(/\r?\n/)) { const m = line.match(/^\s*KITE_API_KEY\s*=\s*(.*?)\s*$/); if (m) KEY ||= m[1].replace(/^["']|["']$/g, '') }
    const TOK = JSON.parse(fs.readFileSync(path.join(V0, 'data', 'kite-token.json'), 'utf8')).access_token, H = { 'X-Kite-Version': '3', Authorization: `token ${KEY}:${TOK}` }
    get = async (u) => { for (let i = 0; i < 4; i++) { const r = await fetch('https://api.kite.trade' + u, { headers: H, signal: AbortSignal.timeout(60_000) }).catch(() => null); if (r?.status === 403) throw new Error('403 login refused'); if (r?.ok) return r; await new Promise((s) => setTimeout(s, 1000 * (i + 1))) } throw new Error('request failed ' + u.split('?')[0]) }
    const tokOf = async (seg, want) => { const l = (await (await get('/instruments/' + seg)).text()).trim().split(/\r?\n/).map(csvSplit), g = l[0], m = new Map(); for (const p of l.slice(1)) if (want.has(p[g.indexOf('tradingsymbol')])) m.set(p[g.indexOf('tradingsymbol')], { tok: p[g.indexOf('instrument_token')], lot: +p[g.indexOf('lot_size')] }); return m }
    const eq = await tokOf('NSE', new Set(D.st.keys())), opt = await tokOf('NFO', new Set(D.op.keys()))
    for (const [s, v] of opt) inp.lots[parseOpt(s).name] = v.lot
    const from = new Date(Date.parse(DAY) - 10 * 86400_000).toISOString().slice(0, 10), yday = new Date(Date.parse(DAY) - 86400_000).toISOString().slice(0, 10), z = {}
    for (const [n, v] of eq) { try { const c = ((await (await get(`/instruments/historical/${v.tok}/15minute?from=${from}+09:15:00&to=${yday}+15:30:00`)).json()).data?.candles ?? []).at(-1); if (c) z[n] = { hi: c[2], lo: c[3], at: c[0].slice(0, 16) } } catch (e) { if (String(e.message).includes('403')) throw e } await new Promise((s) => setTimeout(s, 350)) }
    if (Object.keys(inp.prev).length && A.prev) { let same = 0, n = 0; for (const k in z) if (inp.prev[k]) { n++; if (Math.abs(inp.prev[k].hi - z[k].hi) < 0.011 && Math.abs(inp.prev[k].lo - z[k].lo) < 0.011) same++ } console.log(`yesterday candle: V0 = Zerodha on ${same} of ${n}`) }
    Object.assign(inp.prev, z)
    // check of the option candle: exchange high/low field just before 09:16:00 against Zerodha's own 09:15 one-minute candle (top 5+5 stocks, all strikes)
    const r0 = runDay(D, new Map(Object.entries(inp.prev)), lots), names = new Set([...r0.losers.top, ...r0.gainers.top].map((r) => r.name))
    for (const [s, o] of D.op) if ((names.has(o.info.name) || A.allopts) && opt.has(s)) { try { const c = ((await (await get(`/instruments/historical/${opt.get(s).tok}/minute?from=${DAY}+09:15:00&to=${DAY}+09:15:59`)).json()).data?.candles ?? [])[0]; if (c) inp.optMin[s] = { hi: c[2], lo: c[3] } } catch { /* check only */ } await new Promise((q) => setTimeout(q, 350)) }
    fs.writeFileSync(inF, JSON.stringify(inp))
  }
  for (const [n, l] of Object.entries(inp.lots)) lots.set(n, l)
  const cf = [path.join(dir, `contracts-${DAY}.csv`), A.contracts].find((f) => f && fs.existsSync(f)); if (cf) for (const l of fs.readFileSync(cf, 'utf8').trim().split(/\r?\n/).slice(1)) { const p = csvSplit(l); if (!(lots.get(p[2]) > 0)) lots.set(p[2], +p[6]) }
  const noLot = [...D.st.keys()].filter((s) => !(lots.get(s) > 0)); if (noLot.length) console.log(`lot size unknown for ${noLot.length} stocks (not traded): ${noLot.slice(0, 20).join(' ')}`)
  let same = 0, n = 0, seen = 0, seenBad = 0; for (const [s, c] of Object.entries(inp.optMin)) { const a = D.op.get(s)?.t ?? [], q = lastBefore(a, LAST); if (!q || !(q.vol > 0)) continue; n++; const pr = a.filter((t) => t.sec < LAST && t.vol > 0).map((t) => t.px)
    if (Math.max(q.high, ...pr) >= c.hi - 0.011 && Math.min(q.low, ...pr) <= c.lo + 0.011) same++; seen++; if (Math.max(...pr) < c.hi - 0.011 || Math.min(...pr) > c.lo + 0.011) seenBad++ }
  const prev = new Map(Object.entries(inp.prev)), byGap = [2, 3, 5, 8, 100].map((g) => [g, runDay(D, prev, lots, g)]), res = byGap.find(([g]) => g === GAP)[1], byLots = [1, 2, 3, 5].map((n) => [n, runDay(D, prev, lots, GAP, n)]), byBuyers = [0, 7, 8, 9, 10, 11, 12].map((n) => [n, runDay(D, prev, lots, GAP, 1, n)]), oldRes = byBuyers[0][1], noLimit = runDay(D, prev, lots, 100, 1, 0)
  const notes = [`${res.stocks} F&O stocks; yesterday's 15:15-15:30 candle known for ${prev.size}; option candle check vs Zerodha 1-minute: our candle holds Zerodha's full high-low on ${same} of ${n}${n ? `, old way (received prices only) wrong ${seenBad} of ${seen}` : ' (not done)'}`]
  const f5 = (x) => [...x.losers.top, ...x.gainers.top].filter(isT), txt = report(DAY, res, byGap, notes) + `\nTEST buyers AND sellers waiting at 09:15:30 (gap limit ${GAP}%):\n` + byLots.map(([n, x]) => { const a = x.all.filter(isT); return `  at least ${n} lot${n > 1 ? 's' : ''} | 5+5 ${f5(x).length} trades ${rs(net(f5(x)))} | all stocks ${a.length} trades, ${a.filter((r) => r.net > 0).length} wins, ${rs(net(a))}` }).join('\n') + `\n\nTEST NUMBER OF BUYERS WAITING (next strike if fewer; AMIT 2 Jan 17:31: 7 = our rule from 4 Jan, 0 = rule 6 as it was before):\n` + byBuyers.map(([n, x]) => { const a = x.all.filter(isT), q = (l) => `${l.length} trades, ${l.filter((r) => r.net > 0).length} wins, ${rs(net(l))}`; return `  ${n ? `at least ${n} buyers` : 'OLD RULE 6 (no count)'} | first loser ${isT(x.losers.top[0]) ? rs(x.losers.top[0].net) : 'no trade'} | first gainer ${isT(x.gainers.top[0]) ? rs(x.gainers.top[0].net) : 'no trade'} | 5+5 ${q(f5(x))} (losers ${q(x.losers.top.filter(isT))}; gainers ${q(x.gainers.top.filter(isT))}) | all stocks ${q(a)} (calls ${q(a.filter((r) => r.side === 'CE'))}; puts ${q(a.filter((r) => r.side === 'PE'))})` }).join('\n') + '\n'; fs.writeFileSync(path.join(A.out || dir, `r10-report-${DAY}.txt`), txt); fs.writeFileSync(path.join(A.out || dir, `r10-trades-${DAY}.json`), JSON.stringify({ day: DAY, gapLimit: GAP, minBuyers: BUYERS, res, byGap, oldRes, noLimit }, null, 1)); console.log(txt)
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main().catch((e) => { console.log('ERROR ' + String(e.message)); process.exitCode = 1 })
