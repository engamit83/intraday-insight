// rss-events.mjs - FALLBACK event route for Alpha #1 (R-017, approved by Copilot 8 Dec 22:30). RECORD ONLY.
// Copilot rule (c): Tier 1 from a fallback route may be used ONLY after historical verification shows it equals the research Tier 1.
// Until then this module never feeds the shadow: events.mjs writes its result to data\events-fallback-DAY.json, and the shadow reads only events-DAY.json.
// Routes (both are the ones V0's news recorder proved to work from the laptop since 25-26 Nov):
//   2nd route: NSE archive RSS Online_announcements.xml, fetched at run time (reaches back only to ~07:00 of the same morning).
//   3rd route: V0's recorded NSE-ANN items, data\news-live-DATE.jsonl (READ ONLY; recorded ~09:00-15:40 on V0 feed days).
// Items are turned into the research item shape and classified by classify.mjs (unchanged):
//   announcement -> {kind:'announcement', sym, date, time, text: SUBJECT}   (research text = the NSE subject line)
//   'Board Meeting Intimation' -> {kind:'board', sym, date: meeting date, text: purpose}   (research board text = the meeting purpose)
// Symbol: from the PDF file name (SYMBOL_ddmmyyyyhhmmss_...) when present, else company name -> symbol via V0's latest kite-instruments file.
import fs from 'node:fs'
import path from 'node:path'
import { eventsByDay } from './classify.mjs'
import { fileURLToPath } from 'node:url'

export const RSS_URL = 'https://nsearchives.nseindia.com/content/RSS/Online_announcements.xml'
const MON = { jan: '01', feb: '02', mar: '03', apr: '04', may: '05', jun: '06', jul: '07', aug: '08', sep: '09', oct: '10', nov: '11', dec: '12' }
const iso = (d, m, y) => (MON[m.slice(0, 3).toLowerCase()] ? `${y}-${MON[m.slice(0, 3).toLowerCase()]}-${String(d).padStart(2, '0')}` : null)
const unx = (t) => String(t ?? '').replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/\s+/g, ' ').trim()
// 'DD-Mon-YYYY HH:MM:SS' -> sortable 'YYYY-MM-DD HH:MM:SS'
export const toTs = (d) => { const m = String(d ?? '').match(/^(\d{1,2})-([A-Za-z]{3})-(\d{4})\s+(\d\d:\d\d:\d\d)/); const i = m && iso(m[1], m[2], m[3]); return i ? `${i} ${m[4]}` : null }
export function parseRss(xml) {   // same parser as V0 news-live.mjs
  const items = []
  for (const m of String(xml).matchAll(/<(item|entry)\b[\s\S]*?<\/\1>/g)) {
    const b = m[0], tag = (n) => { const x = b.match(new RegExp(`<${n}\\b[^>]*>([\\s\\S]*?)<\\/${n}>`)); return x ? unx(x[1]) : '' }
    const link = tag('link') || (b.match(/<link[^>]*href="([^"]+)"/)?.[1] ?? '')
    items.push({ title: tag('title'), link, date: tag('pubDate') || tag('updated') || tag('dc:date') || tag('published'), desc: tag('description').slice(0, 500) })
  }
  return items
}
export const normName = (s) => String(s ?? '').toUpperCase().replace(/&/g, ' AND ').replace(/\b(LIMITED|LTD|PVT|PRIVATE|THE|CO|COMPANY|CORPORATION|CORP|INC)\b\.?/g, ' ').replace(/[^A-Z0-9]+/g, ' ').trim()
export function loadNameMap(v0Data) {
  const map = new Map()
  // NSE's own company-name -> symbol pairs (from the board-meeting history, built 9 Dec for V-events-2), then V0's latest kite-instruments names
  try { for (const [k, v] of Object.entries(JSON.parse(fs.readFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), 'nse-names.json'), 'utf8')))) map.set(k, v) } catch {}
  try {
    const f = fs.readdirSync(v0Data).filter((x) => /^kite-instruments-\d{4}-\d\d-\d\d\.csv$/.test(x)).sort().at(-1); if (!f) return map
    for (const ln of fs.readFileSync(path.join(v0Data, f), 'utf8').split(/\r?\n/).slice(1)) {
      const m = ln.match(/^[^,]*,[^,]*,([^,]+),"?([^",]*)"?,[^,]*,[^,]*,[^,]*,[^,]*,[^,]*,EQ,NSE,NSE/); if (m) { const k = normName(m[2]); if (k && !map.has(k)) map.set(k, m[1]) }
    }
  } catch {}
  return map
}
// one RSS/recorded item -> research-shaped items (0, 1 or 2)
export function toItems(it, names) {
  const out = []
  const subj = (String(it.desc ?? '').match(/\|SUBJECT:\s*(.+)$/)?.[1] ?? '').trim()
  const fileSym = String(it.link ?? '').match(/\/corporate\/([A-Z0-9&_-]+?)_\d{14}_/)?.[1]
  const sym = fileSym ?? names.get(normName(it.title))
  const dm = String(it.date ?? '').match(/^(\d{1,2})-([A-Za-z]{3})-(\d{4})\s+(\d\d:\d\d:\d\d)/)
  if (!sym || !dm || !subj) return out
  const date = iso(dm[1], dm[2], dm[3]), time = dm[4]
  out.push({ kind: 'announcement', sym, date, time, text: subj })
  if (/board meeting intimation/i.test(subj)) {
    const b = String(it.desc).match(/Board Meeting to be held on (\d{1,2})-([A-Za-z]{3})-(\d{4})\s*(?:to consider|inter alia|,)?\s*([^|]*)/i)
    if (b) { const md = iso(b[1], b[2], b[3]); const purpose = b[4].replace(/\.\s*$/, '').trim(); if (md) out.push({ kind: 'board', sym, date: md, time: '', text: purpose }) }
  }
  return out
}
// Build the fallback list. Never throws (errors are returned in the result).
export async function buildFallback({ DAY, tradingDays, v0Data, ownData = null, fetchFn = fetch, UA = {}, lookbackDays = 15 }) {
  const errors = [], seen = new Set(), raw = []
  const names = loadNameMap(v0Data)
  let rssCount = -1, rssOldest = null, nightLatest = null
  try {
    const r = await fetchFn(RSS_URL, { headers: UA, signal: AbortSignal.timeout(30_000) })
    if (!r.ok) throw new Error(`HTTP ${r.status}`)
    const items = parseRss(await r.text()); rssCount = items.length
    for (const it of items) { const t = toTs(it.date); if (t && (!rssOldest || t < rssOldest)) rssOldest = t }
    for (const it of items) raw.push({ src: 'rss', it })
  } catch (e) { errors.push(`rss: ${e.message}`) }
  const past = tradingDays.filter((d) => d < DAY).slice(-lookbackDays)
  // V0.1's own night recorder (rss-night.mjs, from 9 Dec): calendar days from the earliest past trading day up to DAY
  let nightItems = 0
  try {
    const own = ownData ?? path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'data')
    for (const f of fs.readdirSync(own).filter((x) => /^rss-night-\d{4}-\d\d-\d\d\.jsonl$/.test(x) && x.slice(10, 20) >= (past[0] ?? DAY) && x.slice(10, 20) <= DAY))
      for (const ln of fs.readFileSync(path.join(own, f), 'utf8').split(/\r?\n/)) { if (!ln) continue; try { const o = JSON.parse(ln); if (o.item) { raw.push({ src: 'night', it: o.item }); nightItems++; if (f.slice(10, 20) < DAY) { const t = toTs(o.item.date); if (t && (!nightLatest || t > nightLatest)) nightLatest = t } } } catch {} }
  } catch (e) { errors.push(`night files: ${e.message}`) }
  let recDays = 0, recItems = 0
  for (const d of [...past, DAY]) {
    const f = path.join(v0Data, `news-live-${d}.jsonl`); if (!fs.existsSync(f)) continue; recDays++
    for (const ln of fs.readFileSync(f, 'utf8').split(/\r?\n/)) { if (!ln) continue; try { const o = JSON.parse(ln); if (o.item?.src === 'NSE-ANN') { raw.push({ src: 'recorded', it: o.item }); recItems++ } } catch {} }
  }
  const items = []; let unmapped = 0
  for (const { it } of raw) {
    const key = `${it.link}|${it.date}|${it.title}`; if (seen.has(key)) continue; seen.add(key)
    const x = toItems(it, names); if (!x.length) unmapped++; items.push(...x)
  }
  const ev = eventsByDay(items, tradingDays).get(DAY) ?? new Map()
  const pack = (tier) => [...ev].filter(([, f]) => f[tier]).map(([sym, f]) => ({ sym, why: Object.keys(f).filter((k) => f[k] === true && k !== 'tier1' && k !== 'tier2') }))
  const tier1 = pack('tier1'), tier2 = pack('tier2')
  return {
    day: DAY, route: 'NSE archive RSS + V0 recorded NSE-ANN', verified: false,
    use: 'RECORD ONLY - not used by the shadow until historical verification = research Tier 1 (Copilot R-017 (c))',
    counts: { rss_items: rssCount, night_items: nightItems, recorded_days: recDays, recorded_items: recItems, unique_items: seen.size, unmapped_items: unmapped, classified_items: items.length, board_intimations: items.filter((i) => i.kind === 'board').length, tier1: tier1.length, tier2: tier2.length },
    // overnight coverage proof: this morning's RSS window reaches back to (or before) the last item the night recorder saw before today -> no gap
    window: { rss_oldest: rssOldest, night_latest_before_today: nightLatest, overlap: !!(rssOldest && nightLatest && nightLatest >= rssOldest) },
    known_gaps: ['night recorder (rss-night.mjs) covers 15:30 -> laptop shutdown; announcements while the laptop is off are covered only as far back as the ~200-item RSS window reaches at the first morning poll'],
    tier1, tier2, errors,
    items,   // classified input items (V-events-3: research classifier vs production classifier on the same live day)
  }
}
