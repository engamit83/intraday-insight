// hist.mjs - daily summaries (o, close, dh, dl, dvol from 09:15-15:29 one-minute bars) for every stock, from the laptop's data\kite\day\DATE\SYMBOL.csv files
import fs from 'node:fs'
import path from 'node:path'
export function loadHist(dayRoot, beforeDay, maxDays = 30) {
  const days = fs.readdirSync(dayRoot).filter((d) => /^\d{4}-\d{2}-\d{2}$/.test(d) && d < beforeDay).sort().slice(-maxDays)
  const hist = new Map()
  for (const d of days) {
    for (const f of fs.readdirSync(path.join(dayRoot, d))) {
      if (!f.endsWith('.csv')) continue
      const sym = f.slice(0, -4)
      const lines = fs.readFileSync(path.join(dayRoot, d, f), 'utf8').trim().split(/\r?\n/).slice(1)
      let o = NaN, close = NaN, dh = -Infinity, dl = Infinity, dvol = 0
      for (const ln of lines) {
        const p = ln.split(','); const hm = p[0].slice(11, 16); if (hm < '09:15' || hm > '15:29') continue
        if (Number.isNaN(o)) o = +p[1]; dh = Math.max(dh, +p[2]); dl = Math.min(dl, +p[3]); close = +p[4]; dvol += +p[5] || 0
      }
      if (!(close > 0)) continue
      if (!hist.has(sym)) hist.set(sym, [])
      hist.get(sym).push({ day: d, o, close, dh, dl, dvol })
    }
  }
  return { hist, days }
}
// test helper: same summaries from a CSV (day,o,close,dh,dl,dvol,sym) built by the research (tools/research/dec2026 daysum)
export function loadHistFromSummary(file, beforeDay, maxDays = 30) {
  const [h, ...l] = fs.readFileSync(file, 'utf8').trim().split('\n'); const c = h.split(',')
  const all = l.map((x) => { const v = x.split(','); return Object.fromEntries(c.map((k, i) => [k, k === 'day' || k === 'sym' ? v[i] : +v[i]])) }).filter((r) => r.day < beforeDay)
  const days = [...new Set(all.map((r) => r.day))].sort().slice(-maxDays); const keep = new Set(days)
  const hist = new Map(); for (const r of all) { if (!keep.has(r.day)) continue; if (!hist.has(r.sym)) hist.set(r.sym, []); hist.get(r.sym).push(r) }
  for (const a of hist.values()) a.sort((x, y) => (x.day < y.day ? -1 : 1))
  return { hist, days }
}
