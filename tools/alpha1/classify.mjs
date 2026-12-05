// classify.mjs - map NSE board meetings + announcements to the trading day they matter for, and classify them exactly as in the research
// (tools/research/dec2026/r005_events.py for Tier 1 'results', tools/research/dec2026/catalyst.py for Tier 2 categories).
// Rule: an announcement at/after 09:15 counts for the NEXT trading day; before 09:15 for that day (or the next trading day if not a trading day).
// Board meeting for results: 'meeting today' = first trading day >= meeting date; 'meeting before today' = first trading day > meeting date.
export const RESULTS_ANN = /financial result|outcome of board|results/i
export const TIER2 = {
  analyst_meet: /analyst|investor meet|con\. call/i,
  press_release: /press release|investor presentation/i,
  management: /change in management|resignation|appointment|change in director|cessation/i,
  acquisition: /acquisition|amalgamation|merger|scheme of arrangement/i,
  takeover: /takeover/i,
}
const MON = { Jan: '01', Feb: '02', Mar: '03', Apr: '04', May: '05', Jun: '06', Jul: '07', Aug: '08', Sep: '09', Oct: '10', Nov: '11', Dec: '12' }
export const isoOf = (dmy) => { const m = /^(\d{1,2})-([A-Za-z]{3})-(\d{4})/.exec(String(dmy).trim()); return m ? `${m[3]}-${MON[m[2][0].toUpperCase() + m[2].slice(1, 3).toLowerCase()]}-${m[1].padStart(2, '0')}` : null }
// tradingDays: sorted array of 'YYYY-MM-DD'
export function firstTradingDay(tradingDays, date, strictlyAfter) {
  let lo = 0, hi = tradingDays.length
  while (lo < hi) { const mid = (lo + hi) >> 1; if (strictlyAfter ? tradingDays[mid] <= date : tradingDays[mid] < date) lo = mid + 1; else hi = mid }
  return tradingDays[Math.min(lo, tradingDays.length - 1)]
}
// items: [{kind:'announcement'|'board', sym, date:'YYYY-MM-DD', time:'HH:MM:SS'|'' , text}] -> Map(day -> Map(sym -> flags))
export function eventsByDay(items, tradingDays) {
  const out = new Map()
  const add = (day, sym, key) => { if (!out.has(day)) out.set(day, new Map()); const m = out.get(day); if (!m.has(sym)) m.set(sym, {}); m.get(sym)[key] = true }
  for (const it of items) {
    if (!it.date || !it.sym) continue
    if (it.kind === 'board') {
      if (!/result/i.test(it.text)) continue
      add(firstTradingDay(tradingDays, it.date, false), it.sym, 'bm_today')
      add(firstTradingDay(tradingDays, it.date, true), it.sym, 'bm_yday')
    } else {
      const day = firstTradingDay(tradingDays, it.date, (it.time || '00:00') .slice(0, 5) >= '09:15')
      if (RESULTS_ANN.test(it.text)) add(day, it.sym, 'ann_res')
      for (const [k, re] of Object.entries(TIER2)) if (re.test(it.text)) add(day, it.sym, k)
    }
  }
  for (const m of out.values()) for (const f of m.values()) {
    f.tier1 = !!(f.bm_today || f.bm_yday || f.ann_res)
    f.tier2 = !f.tier1 && Object.keys(TIER2).some((k) => f[k])
  }
  return out
}
