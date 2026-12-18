// rss-probe.mjs - V0.1 Track A (Copilot R-029 A1: replace the laptop-dependent night capture). One run per day (skips if today's output exists).
// READ-ONLY GETs of NSE's public ARCHIVE RSS files (same route and headers as the existing rss-night recorder; no website API, no cookies).
// For each feed: HTTP status, bytes, item count, newest + oldest item date -> v01\discovery\data\rss-probe-DAY.txt. Never 08:00-15:45 IST on weekdays.
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url'
const here = path.dirname(fileURLToPath(import.meta.url))
const ist = new Date(Date.now() + 330 * 60_000), day = ist.toISOString().slice(0, 10), hm = ist.toISOString().slice(11, 16), wd = ist.getUTCDay()
const out = path.join(here, '..', 'data', `rss-probe-${day}.txt`)
if (fs.existsSync(out) || (wd && wd !== 6 && hm >= '08:00' && hm < '15:45')) process.exit(0)
const UA = { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130 Safari/537.36', Accept: 'application/rss+xml, application/xml, text/xml, */*' }
const B = 'https://nsearchives.nseindia.com/content/RSS/'
const feeds = ['Online_announcements.xml', 'Board_Meetings.xml', 'Financial_Results.xml', 'Corporate_action.xml', 'Insider_Trading.xml', 'Shareholding_Pattern.xml', 'Annual_Reports.xml', 'Circulars.xml']
const lines = [`NSE archive RSS probe ${day} ${hm} IST`]
for (const f of feeds) {
  try {
    const r = await fetch(B + f, { headers: UA, signal: AbortSignal.timeout(25_000) }); const t = await r.text()
    const dates = [...t.matchAll(/<pubDate>([^<]+)<\/pubDate>/g)].map((m) => m[1].trim())
    lines.push(`${f} | ${r.status} | ${t.length}b | items ${(t.match(/<item>/g) || []).length} | newest ${dates[0] || '-'} | oldest ${dates.at(-1) || '-'} | sample ${JSON.stringify(t.slice(t.indexOf('<item>'), t.indexOf('<item>') + 300))}`)
  } catch (e) { lines.push(`${f} | ERR ${e.message}`) }
  await new Promise((res) => setTimeout(res, 2000))
}
fs.writeFileSync(out, lines.join('\n') + '\n')
