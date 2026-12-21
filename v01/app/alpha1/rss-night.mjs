// rss-night.mjs - V0.1 night RSS recorder (9 Dec; V-events-2 showed the fallback route needs the announcements published after 15:40).
// ONE poll per run of NSE's archive RSS (Online_announcements.xml, ~200 latest items); appends the new items to v01\app\data\rss-night-DATE.jsonl
// (DATE = IST date of the poll) in the same shape as V0's news-live files: {"seen":ISO,"item":{"src":"NSE-ANN",title,link,date,desc}}.
// Run by the Windows task "V0.1-RSS-Night" every 10 min 15:30 -> 09:00 next day (install-v01-rss.bat). RECORD ONLY: read by rss-events.mjs for the
// fallback list. Never touches V0. Exits in < 1 min, except the 23:50 run (waits for the 23:59 late poll, < 10 min).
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
async function poll(timeoutMs) {
  try {
    const r = await fetch(RSS_URL, { headers: UA, signal: AbortSignal.timeout(timeoutMs) }); if (!r.ok) throw new Error(`HTTP ${r.status}`)
    const items = parseRss(await r.text()); const seen = new Date().toISOString(); let added = 0
    const out = items.filter((it) => !known.has(key(it))).map((it) => JSON.stringify({ seen, item: { src: 'NSE-ANN', ...it } }))
    if (out.length) { fs.appendFileSync(path.join(dataDir, `rss-night-${DAY}.jsonl`), out.join('\n') + '\n'); added = out.length; for (const it of items) known.add(key(it)) }
    // overlap check: if NONE of this poll's items were already known (and we polled before today), items may have been missed
    const overlap = items.length - added
    say(`poll ok: ${items.length} items, ${added} new${known.size > added && overlap === 0 ? ' | ! NO OVERLAP with earlier polls - items may have been missed' : ''}`)
    return true
  } catch (e) { say(`! poll failed: ${e.message}`); return false }
}
// 21 Dec (Copilot R-031 P1): on 20 Dec the laptop went down ~23:56 (after the 23:55 poll, before the 23:59 late poll; not our shutdown task).
// Each evening run (19:00-23:58 IST) starts a hidden PowerShell that asks Windows to stay awake (SetThreadExecutionState ES_CONTINUOUS|ES_SYSTEM_REQUIRED)
// for 11 min and then exits; runs every 10 min overlap, so idle-sleep cannot start before the 23:59 poll. It changes no power setting; the request ends
// with the process. Undo: copy rss-night-before-awake.mjs back. It cannot stop a manual shutdown, lid close or battery-out.
{
  const hm0 = ist.toISOString().slice(11, 16)
  if (hm0 >= '19:00' && hm0 < '23:58') {
    try {
      const { spawn } = await import('node:child_process')
      const ps = "$s='[DllImport(\"kernel32.dll\")] public static extern uint SetThreadExecutionState(uint e);';" +
        "$t=Add-Type -MemberDefinition $s -Name P -Namespace W -PassThru; [void]$t::SetThreadExecutionState([uint32]2147483649); Start-Sleep -Seconds 660"
      const c = spawn('powershell.exe', ['-NoProfile', '-NonInteractive', '-WindowStyle', 'Hidden', '-Command', ps], { detached: true, stdio: 'ignore', windowsHide: true })
      c.unref(); say(`awake hold started (11 min, pid ${c.pid})`)
    } catch (e) { say(`! awake hold failed: ${e.message}`) }
  }
}
await poll(40_000)
// 11 Dec (Level 1 finding): NSE's RSS holds only TODAY's items - it restarts at midnight. So the evening's last items survive only if we poll just
// before midnight. The run that starts 23:50-23:57 IST waits and polls once more at 23:59:00 IST (task limit 10 min: wait <= 9 min + 25 s fetch).
// That 'late poll' line is what events.mjs checks for every calendar night since the previous trading day. Then (owner's night-shutdown rule,
// 8 Dec) V0.1's last work of the night is done -> write the empty marker night\done-v01-DAY.
const hm = ist.toISOString().slice(11, 16)
if (hm >= '23:50' && hm < '23:58') {
  const target = Date.parse(`${DAY}T23:59:00+05:30`), wait = target - Date.now()
  if (wait > 0) await new Promise((res) => setTimeout(res, wait))
  const ok = await poll(25_000)
  const t = new Date(Date.now() + 330 * 60_000).toISOString().slice(11, 19)
  say(`late poll ${ok ? 'ok' : 'FAILED'} at ${t} (pre-midnight coverage ${ok ? 'complete' : 'MISSING - tomorrow fails closed'})`)
  // Copilot R-017C (12 Dec): weekend/holiday nights must be covered too -> the marker (laptop may shut down) is written ONLY when tomorrow is an
  // NSE trading day (Amit switches the laptop on before 09:00). Before a weekend/holiday the laptop stays on so the next 23:59 poll can run.
  let tomorrowTrading = true
  try {
    const next = new Date(Date.parse(DAY + 'T00:00:00Z') + 864e5), nd = next.toISOString().slice(0, 10), w = next.getUTCDay()
    const hf = [path.join(here, '..', '..', '..', '..', 'live-feed', 'nse-holidays.json'), path.join(here, '..', '..', '..', '..', 'live-feed', 'data', 'nse-holidays.json')].find((f) => fs.existsSync(f))
    const hol = hf ? new Set(JSON.parse(fs.readFileSync(hf, 'utf8'))) : new Set()
    tomorrowTrading = w !== 0 && w !== 6 && !hol.has(nd)
  } catch {}
  if (!tomorrowTrading) say(`no night marker: tomorrow is not a trading day - laptop stays on for the next 23:59 poll (Copilot R-017C weekend coverage)`)
  else try { const nd = path.join(here, '..', '..', '..', 'night'); fs.mkdirSync(nd, { recursive: true }); fs.writeFileSync(path.join(nd, `done-v01-${DAY}`), ''); say(`night marker done-v01-${DAY} written`) } catch (e) { say(`! marker failed: ${e.message}`) }
}
