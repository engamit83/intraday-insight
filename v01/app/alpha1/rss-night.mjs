// rss-night.mjs - V0.1 night RSS recorder (9 Dec; V-events-2 showed the fallback route needs the announcements published after 15:40).
// ONE poll per run of NSE's archive RSS (Online_announcements.xml, ~200 latest items); appends the new items to v01\app\data\rss-night-DATE.jsonl
// (DATE = IST date of the poll) in the same shape as V0's news-live files: {"seen":ISO,"item":{"src":"NSE-ANN",title,link,date,desc}}.
// Run by the Windows task "V0.1-RSS-Night" every 10 min 15:30 -> 09:00 next day (install-v01-rss.bat). RECORD ONLY: read by rss-events.mjs for the
// fallback list (itself record-only until Copilot accepts equivalence). Never touches V0. Exits in < 1 min.
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url'
import { parseRss, RSS_URL } from './rss-events.mjs'
const here = path.dirname(fileURLToPath(import.meta.url)); const dataDir = path.join(here, '..', 'data'), logDir = path.join(here, '..', 'logs')
fs.mkdirSync(dataDir, { recursive: true }); fs.mkdirSync(logDir, { recursive: true })
const ist = new Date(Date.now() + 330 * 60_000), DAY = ist.toISOString().slice(0, 10), yday = new Date(ist - 864e5).toISOString().slice(0, 10)
const say = (s) => { try { fs.appendFileSync(path.join(logDir, `rss-night-${DAY}.log`), `[${ist.toISOString().slice(0, 19).replace('T', ' ')}] ${s}\n`) } catch {} }
const UA = { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130 Safari/537.36', 'Accept-Language': 'en-US,en;q=0.9', Accept: '*/*' }
const key = (it) => `${it.link}|${it.date}|${it.title}`
const known = new Set()
for (const d of [yday, DAY]) { const f = path.join(dataDir, `rss-night-${d}.jsonl`); if (!fs.existsSync(f)) continue
  for (const ln of fs.readFileSync(f, 'utf8').split(/\r?\n/)) { if (!ln) continue; try { known.add(key(JSON.parse(ln).item)) } catch {} } }
try {
  const r = await fetch(RSS_URL, { headers: UA, signal: AbortSignal.timeout(40_000) }); if (!r.ok) throw new Error(`HTTP ${r.status}`)
  const items = parseRss(await r.text()); const seen = new Date().toISOString(); let added = 0
  const out = items.filter((it) => !known.has(key(it))).map((it) => JSON.stringify({ seen, item: { src: 'NSE-ANN', ...it } }))
  if (out.length) { fs.appendFileSync(path.join(dataDir, `rss-night-${DAY}.jsonl`), out.join('\n') + '\n'); added = out.length }
  // overlap check: if NONE of this poll's items were already known (and we polled before today), the 200-item window may have rolled past unseen items
  const overlap = items.length - added
  say(`poll ok: ${items.length} items, ${added} new${known.size && overlap === 0 ? ' | ! NO OVERLAP with earlier polls - items may have been missed' : ''}`)
} catch (e) { say(`! poll failed: ${e.message}`) }
