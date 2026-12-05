// engine.mjs - evaluate the frozen 09:15 Opportunity Engine (sklearn HistGradientBoosting trees exported by train_export.py). No dependencies.
import fs from 'node:fs'
export function loadEngine(file) {
  const m = JSON.parse(fs.readFileSync(file, 'utf8'))
  const score = (row) => {               // row: object keyed by feature name (NaN/undefined/null = missing)
    const x = m.features.map((f) => { const v = row[f]; return v === null || v === undefined || Number.isNaN(+v) ? NaN : +v })
    let s = m.baseline
    for (const t of m.trees) {
      let i = 0
      for (;;) {
        const [fi, thr, l, r, leaf, val, missLeft] = t[i]
        if (leaf) { s += val; break }
        const v = x[fi]
        i = Number.isNaN(v) ? (missLeft ? l : r) : (v <= thr ? l : r)
      }
    }
    return s
  }
  return { meta: { name: m.name, trained_on: m.trained_on, rows: m.rows, features: m.features }, score }
}
// ranks: [{sym, ...features}] -> same objects with .score and .rank (1 = biggest expected move)
export function rankDay(engine, rows) {
  const out = rows.map((r) => ({ ...r, score: engine.score(r) })).sort((a, b) => b.score - a.score)
  out.forEach((r, i) => { r.rank = i + 1 }); return out
}
