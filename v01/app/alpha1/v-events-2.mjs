// v-events-2.mjs - V-events-2 (Copilot R-017A, 9 Dec): does the FALLBACK event route give the same events / Tier lists / candidates as the RESEARCH route?
// Historical test 2023-01 .. 2026-11-06 on NSE's own raw data (pulled by V0 before the API block):
//   RESEARCH route = research news file (news-compact.csv: API announcements + API board meetings) -> classify.mjs (unchanged)   [= what Alpha #1 was validated on]
//   FALLBACK route = what the RSS/recorded route can see: the SAME announcements (RSS carries the same subject line) + board meetings taken ONLY from
//                    'Board Meeting Intimation' filings, date + purpose parsed from their text (exactly the RSS item text) -> classify.mjs (unchanged)
// Variants (each adds one real-world limitation):
//   F1 intimation calendar, true symbols, full coverage   F2 + symbol from company name (RSS XBRL items carry no symbol)
//   F3 + current coverage gap (nothing seen ~15:40-07:00: V0 recorder stops 15:40, RSS reaches back to ~07:00)
//   F4 = F2 + night recorder 15:30-24:00 (laptop shut down 00:00-07:00 by Night-Shutdown): announcements 00:00-07:00 lost
// Candidate impact = differences among the liquid stocks Alpha #1 ranks that day (research feature table universe).
// Usage: node v-events-2.mjs NEWS_COMPACT BOARD_DIR UNIVERSE_CSV KITE_INSTRUMENTS OUT_PREFIX
import fs from 'node:fs'; import path from 'node:path'
import { eventsByDay, isoOf } from './classify.mjs'
import { normName } from './rss-events.mjs'
const [NEWS, BOARD, UNIV, KITE, OUT] = process.argv.slice(2)

const uni = new Map()   // day -> Set(sym)
for (const ln of fs.readFileSync(UNIV, 'utf8').split(/\r?\n/).slice(1)) { const [d, s] = ln.split(','); if (!d) continue; if (!uni.has(d)) uni.set(d, new Set()); uni.get(d).add(s) }
const days = [...uni.keys()].sort()
const FIRST = days[0], LAST = '2026-11-06'
const testDays = days.filter((d) => d <= LAST)

const ann = [], resBoard = []
for (const ln of fs.readFileSync(NEWS, 'utf8').split(/\r?\n/).slice(1)) {
  const [kind, date, time, sym, ...t] = ln.split(','); if (kind !== 'announcements' && kind !== 'board') continue
  const d = isoOf(date); if (!d || d < '2022-12-01') continue
  const it = { kind: kind === 'board' ? 'board' : 'announcement', sym, date: d, time, text: t.join(',') }
  ;(kind === 'board' ? resBoard : ann).push(it)
}
const names = new Map()
for (const ln of fs.readFileSync(KITE, 'utf8').split(/\r?\n/).slice(1)) { const m = ln.match(/^[^,]*,[^,]*,([^,]+),"?([^",]*)"?,[^,]*,[^,]*,[^,]*,[^,]*,[^,]*,EQ,NSE,NSE/); if (m) { const k = normName(m[2]); if (k && !names.has(k)) names.set(k, m[1]) } }

// F2b: name -> symbol also from NSE's own company-name/symbol pairs in the board records (static reference data, not event data)
if (process.env.NAMEMAP_FROM_BOARD) for (const f of fs.readdirSync(BOARD).filter((x) => x.endsWith('.json'))) {
  let d = JSON.parse(fs.readFileSync(path.join(BOARD, f), 'utf8')); d = Array.isArray(d) ? d : d.data ?? []
  for (const r of d) { const k = normName(r.sm_name); if (k && r.bm_symbol && !names.has(k)) names.set(k, r.bm_symbol) }
}
const intim = []
let parsed = 0, unparsed = 0, unmapped = 0
for (const f of fs.readdirSync(BOARD).filter((x) => x.endsWith('.json'))) {
  let d = JSON.parse(fs.readFileSync(path.join(BOARD, f), 'utf8')); d = Array.isArray(d) ? d : d.data ?? []
  for (const r of d) {
    if (!/board meeting intimation/i.test(r.bm_purpose ?? '')) continue
    const m = String(r.bm_desc ?? '').match(/Board Meeting to be held on (\d{1,2}-[A-Za-z]{3}-\d{4})\s*(.*)$/i)
    if (!m) { unparsed++; continue }
    parsed++
    const ts = String(r.bm_timestamp ?? '').match(/^(\d{1,2}-[A-Za-z]{3}-\d{4})\s+(\d\d:\d\d:\d\d)/)
    const mapped = names.get(normName(r.sm_name)); if (!mapped) unmapped++
    intim.push({ sym: r.bm_symbol, mapped, date: isoOf(m[1]), text: m[2], pubDate: ts ? isoOf(ts[1]) : null, pubTime: ts ? ts[2] : '' })
  }
}
const seen = (date, time) => !time || (time >= '07:00:00' && time < '15:40:00')   // F3 coverage window (today)
const seen4 = (date, time) => !time || time >= '07:00:00'   // F4: night recorder until midnight, laptop off 00:00-07:00
const mk = (v) => {
  const items = []
  for (const a of ann) if (v < 3 || (v === 3 ? seen(a.date, a.time) : seen4(a.date, a.time))) items.push(a)
  for (const b of intim) {
    if (v === 3 && !seen(b.pubDate, b.pubTime)) continue
    if (v === 4 && !seen4(b.pubDate, b.pubTime)) continue
    const sym = v >= 2 ? b.mapped : b.sym; if (!sym) continue
    items.push({ kind: 'board', sym, date: b.date, time: '', text: b.text })
  }
  return eventsByDay(items, days)
}
const R = eventsByDay([...ann, ...resBoard], days)
const V = { F1: mk(1), F2: mk(2), F3: mk(3), F4: mk(4) }

const tierOf = (f) => (f?.tier1 ? 1 : f?.tier2 ? 2 : 0)
const rows = [], agg = {}
for (const day of testDays) {
  const r = R.get(day) ?? new Map(), U = uni.get(day) ?? new Set(), y = day.slice(0, 4)
  for (const [vn, VV] of Object.entries(V)) {
    const f = VV.get(day) ?? new Map()
    const syms = new Set([...r.keys(), ...f.keys()])
    let missing = 0, extra = 0, t1miss = 0, t1extra = 0, t2miss = 0, t2extra = 0, cMiss = 0, cExtra = 0, rT1 = 0, rCand = 0
    for (const s of syms) {
      const a = tierOf(r.get(s)), b = tierOf(f.get(s))
      if (a && !b) missing++; if (b && !a) extra++
      if (a === 1) rT1++; if (a === 1 && b !== 1) t1miss++; if (b === 1 && a !== 1) t1extra++
      if (a === 2 && b !== 2) t2miss++; if (b === 2 && a !== 2) t2extra++
      if (U.has(s)) { if (a) rCand++; if (a !== b) { if (a && (!b || b > a)) cMiss++; else cExtra++ } }
    }
    const rEv = [...r.values()].filter(tierOf).length, fEv = [...f.values()].filter(tierOf).length
    if (vn !== 'F1') rows.push([day, vn, rEv, fEv, missing, extra, rCand, cMiss, cExtra, rT1, t1miss, t1extra, t2miss, t2extra].join(','))
    const k = `${vn} ${y}`; const g = (agg[k] ??= { days: 0, rT1: 0, t1miss: 0, t1extra: 0, rCand: 0, cMiss: 0, cExtra: 0, eqDays: 0, candEqDays: 0 })
    g.days++; g.rT1 += rT1; g.t1miss += t1miss; g.t1extra += t1extra; g.rCand += rCand; g.cMiss += cMiss; g.cExtra += cExtra
    if (t1miss + t1extra === 0) g.eqDays++; if (cMiss + cExtra === 0) g.candEqDays++
  }
}
fs.writeFileSync(`${OUT}.csv`, 'date,variant,research_events,fallback_events,missing_events,extra_events,research_candidates_liquid,candidate_missing,candidate_extra,research_tier1,tier1_missing,tier1_extra,tier2_missing,tier2_extra\n' + rows.join('\n') + '\n')
const lines = [`V-events-2 (${FIRST}..${LAST}, ${testDays.length} trading days). Intimation filings parsed ${parsed}, unparsed ${unparsed}, name->symbol unmapped ${unmapped}.`,
  'variant year | days | research Tier1 | Tier1 missing | Tier1 extra | Tier1 kept % | days with identical Tier1 | liquid candidates (research) | cand missing | cand extra | days with identical candidates']
for (const [k, g] of Object.entries(agg)) lines.push(`${k} | ${g.days} | ${g.rT1} | ${g.t1miss} | ${g.t1extra} | ${(100 * (1 - g.t1miss / Math.max(1, g.rT1))).toFixed(1)} | ${g.eqDays} (${(100 * g.eqDays / g.days).toFixed(0)}%) | ${g.rCand} | ${g.cMiss} | ${g.cExtra} | ${g.candEqDays} (${(100 * g.candEqDays / g.days).toFixed(0)}%)`)
fs.writeFileSync(`${OUT}.md`, lines.join('\n') + '\n'); console.log(lines.join('\n'))
