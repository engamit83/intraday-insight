// v-fallback-test.mjs - R-017 historical verification of the fallback route: research Tier 1 (board meetings + announcements) vs announcements-only route, 2023-26.
// Usage: node v-fallback-test.mjs   (reads the research news file news-compact.csv). 8 Dec result: announcements-only keeps 50-61% of research Tier 1 (0 extra) -> NOT equal.
import fs from 'node:fs'; import { eventsByDay, isoOf } from './classify.mjs'  // research file path below
const rows = fs.readFileSync(process.argv[2] ?? '../../../../live-feed/data/history-news/news-compact.csv','utf8').split('\n').slice(1)
const all=[], annOnly=[]
const dates=new Set()
for (const ln of rows){ const [kind,date,time,sym,...t]=ln.split(','); if(kind!=='announcements'&&kind!=='board')continue
  const d=isoOf(date); if(!d)continue; const it={kind:kind==='board'?'board':'announcement',sym,date:d,time,text:t.join(',')}; all.push(it); if(it.kind==='announcement'){annOnly.push(it); dates.add(d)} }
// trading days approx = weekdays in range (fine for coverage stats)
const ds=[...dates].sort(); const days=[]; for(let t=Date.parse(ds[0]);t<=Date.parse('2026-11-06');t+=864e5){const d=new Date(t);const w=d.getUTCDay(); if(w&&w<6)days.push(d.toISOString().slice(0,10))}
const A=eventsByDay(all,days), B=eventsByDay(annOnly,days)
for (const yr of ['2023','2024','2025','2026']){ let t1=0,both=0,lost=0,extra=0, lostBmToday=0
 for (const [d,m] of A){ if(!d.startsWith(yr))continue; for(const [s,f] of m){ if(!f.tier1)continue; t1++; const g=B.get(d)?.get(s); if(g?.tier1)both++; else {lost++; if(f.bm_today&&!f.ann_res&&!f.bm_yday)lostBmToday++} } }
 for (const [d,m] of B){ if(!d.startsWith(yr))continue; for(const [s,g] of m){ if(g.tier1 && !A.get(d)?.get(s)?.tier1) extra++ } }
 console.log(yr,'research Tier1',t1,'| announcements-only route keeps',both,`(${(100*both/t1).toFixed(1)}%)`,'| loses',lost,'(of which meeting-today only',lostBmToday,') | extra',extra) }
