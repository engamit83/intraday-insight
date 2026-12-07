// V-events: JS classifier on the research news file (news-compact.csv) reproduces the research event flags (Tier 1 + Tier 2) for 2023-26.
import fs from 'node:fs'
import { eventsByDay, isoOf } from './classify.mjs'
const [newsFile, daysFile, expFile] = process.argv.slice(2)
const days = fs.readFileSync(daysFile, 'utf8').trim().split('\n')
const items = []
for (const ln of fs.readFileSync(newsFile, 'utf8').split('\n').slice(1)) {
  const [kind, date, time, sym, ...t] = ln.split(','); if (kind !== 'announcements' && kind !== 'board') continue
  items.push({ kind: kind === 'board' ? 'board' : 'announcement', sym, date: isoOf(date), time, text: t.join(',') })
}
const ev = eventsByDay(items, days)
const [h, ...rows] = fs.readFileSync(expFile, 'utf8').trim().split('\n'); const c = h.split(',')
let n = 0, t1 = 0, t1ok = 0, t2 = 0, t2ok = 0, fp1 = 0, fp2 = 0
for (const r of rows) {
  const v = Object.fromEntries(r.split(',').map((x, i) => [c[i], x])); n++
  const f = ev.get(v.day)?.get(v.sym) ?? {}
  const e1 = v.tier1 === 'True', e2 = v.tier2 === 'True'
  if (e1) { t1++; if (f.tier1) t1ok++ } else if (f.tier1) fp1++
  if (e2) { t2++; if (f.tier2) t2ok++ } else if (f.tier2) fp2++
}
console.log(`V-events stock-days ${n}: Tier1 research ${t1}, JS matched ${t1ok}, JS extra ${fp1} | Tier2 research ${t2}, JS matched ${t2ok}, JS extra ${fp2}`)
