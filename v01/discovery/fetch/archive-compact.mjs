// archive-compact.mjs - V0.1 Track C: joins the per-day archive files into one file per source (for staging to the research workspace):
// data\band-all.csv (date,symbol,series,from,to) and data\poi-all.csv / data\pvol-all.csv (date + the participant rows as they are). Rebuilt only when new files exist.
// Reads only v01\discovery\data\{band,poi,pvol}\*.csv; writes only the three *-all.csv files.
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url'
const here = path.dirname(fileURLToPath(import.meta.url)); const data = path.join(here, '..', 'data')
const split = (line) => { const r = []; let cur = '', q = false; for (const ch of line) { if (ch === '"') q = !q; else if (ch === ',' && !q) { r.push(cur); cur = '' } else cur += ch } r.push(cur); return r.map((s) => s.trim()) }
for (const src of ['band', 'poi', 'pvol']) {
  const dir = path.join(data, src); if (!fs.existsSync(dir)) continue
  const files = fs.readdirSync(dir).filter((f) => /^\d{4}-\d\d-\d\d\.csv$/.test(f)).sort(); if (!files.length) continue
  const out = path.join(data, `${src}-all.csv`)
  if (fs.existsSync(out) && fs.statSync(out).mtimeMs > Math.max(...files.map((f) => fs.statSync(path.join(dir, f)).mtimeMs))) continue
  const rows = [src === 'band' ? 'date,symbol,series,from,to' : 'date,type,fut_idx_long,fut_idx_short,fut_stk_long,fut_stk_short,opt_idx_call_long,opt_idx_put_long,opt_idx_call_short,opt_idx_put_short,opt_stk_call_long,opt_stk_put_long,opt_stk_call_short,opt_stk_put_short,total_long,total_short']
  let bad = 0
  for (const f of files) {
    const d = f.slice(0, 10)
    try {
      const t = fs.readFileSync(path.join(dir, f), 'latin1').split(/\r?\n/).filter((l) => l.trim())
      if (src === 'band') { const h = split(t[0]).map((s) => s.toUpperCase()); const S = h.indexOf('SYMBOL'), R = h.indexOf('SERIES'), F = h.indexOf('FROM'), T = h.indexOf('TO')
        for (const line of t.slice(1)) { const v = split(line); if (v[S]) rows.push([d, v[S], v[R], v[F], v[T]].join(',')) } }
      else for (const line of t) { const v = split(line); if (['CLIENT', 'DII', 'FII', 'PRO', 'TOTAL'].includes((v[0] || '').toUpperCase())) rows.push([d, v[0].toUpperCase(), ...v.slice(1, 15).map((x) => x.replace(/[^0-9.-]/g, ''))].join(',')) }
    } catch { bad++ }
  }
  fs.writeFileSync(out, rows.join('\n') + '\n'); fs.appendFileSync(path.join(data, 'fo-log.txt'), `[archive-compact] ${src}: ${files.length} files, ${rows.length - 1} rows, ${bad} unreadable\n`)
}
