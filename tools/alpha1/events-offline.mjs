// events-offline.mjs - build data\events-DAY.json for past days from the research news file (news-compact.csv), same classifier as live. For replays/tests.
import fs from 'node:fs'; import path from 'node:path'
import { eventsByDay, isoOf } from './classify.mjs'
const [newsFile, daysFile, outDir, ...want] = process.argv.slice(2)
const days = fs.readFileSync(daysFile, 'utf8').trim().split('\n'); const items = []
for (const ln of fs.readFileSync(newsFile, 'utf8').split('\n').slice(1)) { const [kind, date, time, sym, ...t] = ln.split(','); if (kind === 'announcements' || kind === 'board') items.push({ kind: kind === 'board' ? 'board' : 'announcement', sym, date: isoOf(date), time, text: t.join(',') }) }
const ev = eventsByDay(items, days)
for (const d of want) {
  const m = ev.get(d) ?? new Map(); const pack = (k) => [...m].filter(([, f]) => f[k]).map(([sym, f]) => ({ sym, why: Object.keys(f).filter((x) => f[x] === true && x !== 'tier1' && x !== 'tier2') }))
  const o = { day: d, status: 'OFFLINE', tier1: pack('tier1'), tier2: pack('tier2') }; fs.writeFileSync(path.join(outDir, `events-${d}.json`), JSON.stringify(o, null, 1)); console.log(d, 'T1', o.tier1.length, 'T2', o.tier2.length)
}
