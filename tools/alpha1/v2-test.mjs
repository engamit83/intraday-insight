// V2: JS features (from daily summaries) == Python research features (S.pkl) for every liquid stock-day in a test window
import fs from 'node:fs'
import { buildFeatures } from './features.mjs'
import { loadEngine } from './engine.mjs'
const [sumFile, expFile] = process.argv.slice(2)
const rd = (f) => { const [h, ...l] = fs.readFileSync(f, 'utf8').trim().split('\n'); const c = h.split(','); return l.map((x) => { const v = x.split(','); return Object.fromEntries(c.map((k, i) => [k, isNaN(+v[i]) || v[i] === '' ? v[i] : +v[i]])) }) }
const sum = rd(sumFile), exp = rd(expFile)
const bySym = new Map(); for (const r of sum) { if (!bySym.has(r.sym)) bySym.set(r.sym, []); bySym.get(r.sym).push(r) }
for (const a of bySym.values()) a.sort((x, y) => (x.day < y.day ? -1 : 1))
const days = [...new Set(exp.map((r) => r.day))].sort()
const F = ['gap','gap_atr','rsgap','mktgap','p1','p5','p20','atr','prng1','hi20d','lo20d','to20','rvday1','gap_NIFTY','p1_NIFTY','p5_NIFTY','gap_INDIAVIX','dow']
const eng = loadEngine(new URL('./engine-0915.json', import.meta.url).pathname)
let n = 0, miss = 0, extra = 0; const maxd = Object.fromEntries(F.map((f) => [f, 0])); let maxScore = 0, rankAgree = 0, rankN = 0
for (const day of days) {
  const hist = new Map(), today = new Map()
  for (const [s, a] of bySym) { const prior = a.filter((r) => r.day < day), t = a.find((r) => r.day === day); if (t) { hist.set(s, prior); today.set(s, t.o) } }
  const rows = new Map(buildFeatures(hist, today, day).map((r) => [r.sym, r]))
  const e = exp.filter((r) => r.day === day)
  const top = (arr) => new Set(arr.sort((a, b) => b.sc - a.sc).slice(0, 20).map((r) => r.sym))
  const ej = [], ep = []
  for (const r of e) {
    const j = rows.get(r.sym); if (!j) { miss++; continue }
    n++; for (const f of F) { const d = Math.abs((j[f] ?? NaN) - r[f]); if (!Number.isNaN(d)) maxd[f] = Math.max(maxd[f], d) }
    const sj = eng.score(j), sp = eng.score(r); maxScore = Math.max(maxScore, Math.abs(sj - sp)); ej.push({ sym: r.sym, sc: sj }); ep.push({ sym: r.sym, sc: sp })
  }
  extra += [...rows.keys()].filter((s) => !e.find((r) => r.sym === s)).length
  const a = top(ej), b = top(ep); rankAgree += [...a].filter((s) => b.has(s)).length; rankN += 20
}
console.log(`V2 days ${days.length} stock-days matched ${n}, missing in JS ${miss}, extra in JS ${extra}`)
console.log('max |JS - Python| per feature:', Object.fromEntries(Object.entries(maxd).map(([k, v]) => [k, +v.toExponential(2)])))
console.log(`max score diff ${maxScore.toExponential(2)}; top-20 overlap ${(100 * rankAgree / rankN).toFixed(1)}%`)
