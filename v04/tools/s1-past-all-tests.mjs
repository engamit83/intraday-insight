// All rules under test on PAST trades, main and background separately (Amit 29 Dec 2026 17:16). Reads only local files made by s1-past.mjs + s1-download.mjs.
// No network, no login, no orders. 1-minute candles = HINT ONLY. GAP5 cannot be tested here (old data has no buy/sell prices).
// Out: v04\data\s1\past-all-tests.txt + past-all-tests.csv
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
const here = path.dirname(fileURLToPath(import.meta.url)), BASE = process.env.S1_DATA || path.join(here, '..', 'data', 's1')
const SETS = [{ exp: '2026-12-29', tag: '26DEC', finalWeek: 'false' }, { exp: '2027-01-25', tag: '27JAN', finalWeek: null }]
const rd = (f) => { const L = fs.readFileSync(f, 'utf8').trim().split(/\r?\n/), h = L[0].split(','); return L.slice(1).map((l) => { const p = l.split(','); return Object.fromEntries(h.map((k, i) => [k, p[i]])) }) }
const costs = (b, s) => { const brk = 40, ex = (b + s) * 0.0003503, se = (b + s) * 1e-6; return brk + s * 0.0015 + ex + se + (brk + ex + se) * 0.18 + b * 0.00003 }
const MIN = [20, 21, 22, 23, 24, 25]
const VARS = [{ id: 'LIVE' }, { id: 'SIDE', side: true }, { id: 'BE5best', be: 1.05 }, { id: 'BE5worst', be: 1.05, worst: true }, { id: 'CAP10best', cap: 0.1 }, { id: 'CAP10worst', cap: 0.1, worst: true }, ...MIN.map((m) => ({ id: `T09${m}`, end: m }))]
function run(t, c, v, slip) {
  if (v.side && (+t.pct > 0) !== (t.side === 'CE')) return 0
  const H = +t.H, L0 = +t.L, lot = +t.lot, c16 = c.get('09:16'), raw = Math.max(c16[0], H), en = +(raw * (1 + slip)).toFixed(2), tg = +(raw * 1.1).toFixed(2), end = v.end ?? 30
  let st = v.cap ? Math.max(L0, raw * (1 - v.cap)) : L0, x = null
  if (c16[2] <= (v.cap && v.worst ? st : L0)) x = c16[2] <= L0 && !v.cap ? L0 : st
  else if (v.cap && c16[3] <= st) x = st
  for (let m = 17; m < end && x == null; m++) {
    const k = c.get(`09:${m}`); if (!k) continue
    if (k[2] <= st) x = Math.min(k[0], st)
    else if (k[1] >= tg && !(v.be && v.worst && st < raw && k[2] <= raw)) x = Math.max(k[0], tg)
    else if (v.be && k[1] >= raw * v.be) { if ((v.worst && k[2] <= raw) || k[3] <= raw) x = raw; else st = Math.max(st, raw) }
  }
  if (x == null) { const k = c.get(`09:${end}`); if (k) x = k[0]; else for (let m = end - 1; m >= 16 && x == null; m--) x = c.get(`09:${m}`)?.[3] ?? null }
  const s = +(x * (1 - slip)).toFixed(2); return (s - en) * lot - costs(en * lot, s * lot)
}
const T = [], skipped = []
for (const S of SETS) {
  const R = rd(path.join(BASE, S.exp, 'past', 's1-past-trades.csv')).filter((r) => !S.finalWeek || r.finalWeek === S.finalWeek)
  for (const d of [...new Set(R.map((r) => r.day))].sort()) {
    const day = R.filter((r) => r.day === d), pool = day.filter((r) => r.pct && r.side && r.strike && r.slowFinal === 'false' && r.p4 === 'false')
    const main = new Set([...pool.filter((r) => +r.pct > 0).sort((a, b) => b.pct - a.pct).slice(0, 5), ...pool.filter((r) => +r.pct < 0).sort((a, b) => a.pct - b.pct).slice(0, 5)])
    for (const r of day) if (r.status === 'closed') T.push({ ...r, part: main.has(r) ? 'MAIN' : 'BACKGROUND', file: path.join(BASE, S.exp, 'options', `${r.name}${S.tag}${+r.strike}${r.side}.csv`) })
  }
}
const cache = new Map(), candles = (f) => { if (!cache.has(f)) { const D = new Map(); for (const l of fs.readFileSync(f, 'utf8').trim().split(/\r?\n/).slice(1)) { const p = l.split(','), d = p[0].slice(0, 10); if (!D.has(d)) D.set(d, new Map()); D.get(d).set(p[0].slice(11, 16), p.slice(1, 6).map(Number)) } cache.set(f, D) } return cache.get(f) }
const rows = []; let bad = 0
for (const t of T) {
  let c; try { c = candles(t.file).get(t.day) } catch { /* not here */ }
  if (!c?.get('09:16')) { skipped.push(t.name); continue }
  const o = { t }; for (const slip of [0.005, 0.01]) for (const v of VARS) o[`${v.id}|${slip}`] = run(t, c, v, slip)
  if (Math.abs(o['LIVE|0.005'] - +t.net) > 1) bad++
  rows.push(o)
}
const f = (n) => (n >= 0 ? '+' : '') + Math.round(n).toLocaleString('en-IN'), out = [`S1 - ALL RULES UNDER TEST ON PAST TRADES (1-minute candles = hint only). ${rows.length} trades used, ${skipped.length} without a file, live rule reproduced on ${rows.length - bad} of ${rows.length}.`]
for (const part of ['MAIN', 'BACKGROUND']) {
  const l = rows.filter((o) => o.t.part === part), days = [...new Set(l.map((o) => o.t.day))], half = '2026-12-08'
  out.push('', `=== ${part}: ${l.length} trades, ${days.length} days ===`, 'rule        net 0.5%   net 1%    vs live (SE)       losing days  to 8 Dec / after       wins   winners lost')
  for (const v of VARS) {
    const k = `${v.id}|0.005`, s = (a) => a.reduce((x, y) => x + y, 0), val = l.map((o) => o[k]), dif = l.map((o) => o[k] - o['LIVE|0.005']), mu = s(dif) / l.length, se = Math.sqrt(s(dif.map((x) => (x - mu) ** 2)) / (l.length - 1) / l.length)
    const ld = days.filter((d) => s(l.filter((o) => o.t.day === d).map((o) => o[k])) < 0).length, h1 = s(l.filter((o) => o.t.day <= half).map((o) => o[k]))
    out.push(`${v.id.padEnd(11)} ${f(s(val)).padStart(9)} ${f(s(l.map((o) => o[`${v.id}|0.01`]))).padStart(9)}  ${f(s(dif)).padStart(9)} (${(se ? mu / se : 0).toFixed(1)})   ${String(ld).padStart(3)}/${days.length}   ${f(h1).padStart(9)} / ${f(s(val) - h1).padStart(9)}   ${val.filter((x) => x > 0).length}/${l.length}   ${l.filter((o) => o['LIVE|0.005'] > 0 && o[k] <= 0).length}`)
  }
}
const OUT = process.env.S1_OUT || BASE
fs.writeFileSync(path.join(OUT, 'past-all-tests.csv'), ['day,part,name,side,pct,stopDist,' + VARS.map((v) => v.id).join(','), ...rows.map((o) => [o.t.day, o.t.part, o.t.name, o.t.side, o.t.pct, o.t.stopDistPct, ...VARS.map((v) => o[`${v.id}|0.005`].toFixed(0))].join(','))].join('\n') + '\n')
fs.writeFileSync(path.join(OUT, 'past-all-tests.txt'), out.join('\n') + '\n'); console.log(out.join('\n'))
