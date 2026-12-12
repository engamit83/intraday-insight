// fo-archive.mjs - V0.1 Track C (Copilot R-019: 'V0.1-Data' night task APPROVED). Downloads NSE's daily F&O bhavcopy (all contracts incl. OPEN INTEREST)
// from the NSE ARCHIVE host (nsearchives - same host whose RSS works from this laptop) for 2022-01-03 .. yesterday, for the S7 F&O-positioning mapping.
// Writes ONLY v01\discovery\data\fo\YYYY-MM-DD.zip + status.json + v01\discovery\data\fo-log.txt. Never touches V0, Alpha #1 or v01\app.
// Never runs 08:00-15:45 IST on weekdays (Alpha #1 validation window); weekends any time. Each run: at most MAX files, polite delay, then exits (the task calls it again later).
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url'
const here = path.dirname(fileURLToPath(import.meta.url)); const dir = path.join(here, '..', 'data', 'fo'); fs.mkdirSync(dir, { recursive: true })
const ist = new Date(Date.now() + 330 * 60_000), hm = ist.toISOString().slice(11, 16)
const logf = path.join(dir, '..', 'fo-log.txt'), say = (s) => { try { fs.appendFileSync(logf, `[${ist.toISOString().slice(0, 16).replace('T', ' ')}] ${s}\n`) } catch {} }
const wd = ist.getUTCDay(); if (wd && wd !== 6 && hm >= '08:00' && hm < '15:45') { say(`skip: inside the Alpha #1 window (${hm})`); process.exit(0) }
const MAX = +(process.argv[2] ?? 120), DELAY = 1500
const stf = path.join(dir, 'status.json'); const st = fs.existsSync(stf) ? JSON.parse(fs.readFileSync(stf, 'utf8')) : {}
const UA = { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130 Safari/537.36', 'Accept-Language': 'en-US,en;q=0.9', Accept: '*/*' }
const MON = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC']
const urls = (d) => { const [y, m, dd] = d.split('-'); const oldU = `https://nsearchives.nseindia.com/content/historical/DERIVATIVES/${y}/${MON[+m - 1]}/fo${dd}${MON[+m - 1]}${y}bhav.csv.zip`
  const newU = `https://nsearchives.nseindia.com/content/fo/BhavCopy_NSE_FO_0_0_0_${y}${m}${dd}_F_0000.csv.zip`; return d >= '2024-07-01' ? [newU, oldU] : [oldU, newU] }
const days = []; for (let t = Date.parse('2022-01-03T00:00:00Z'); ; t += 864e5) { const d = new Date(t); const s = d.toISOString().slice(0, 10)
  if (s >= ist.toISOString().slice(0, 10)) break; const w = d.getUTCDay(); if (w && w !== 6) days.push(s) }
const todo = days.filter((d) => !(st[d] === 'ok' || (typeof st[d] === 'string' && st[d].startsWith('404') && +(st[d].split(':')[1] ?? 1) >= 2)))
let ok = 0, miss = 0, err = 0, n = 0
for (const d of todo.reverse()) {            // newest first: recent data is the most useful and proves the route fastest
  if (n++ >= MAX) break
  let got = false, last = ''
  for (const u of urls(d)) {
    try { const r = await fetch(u, { headers: UA, signal: AbortSignal.timeout(30_000) })
      if (r.ok) { const b = Buffer.from(await r.arrayBuffer()); if (b.length > 1000 && b[0] === 0x50 && b[1] === 0x4b) { fs.writeFileSync(path.join(dir, `${d}.zip`), b); got = true; break } last = `bad body ${b.length}b` }
      else last = `${r.status}` } catch (e) { last = `err ${e.message}` }
    await new Promise((res) => setTimeout(res, 400))
  }
  if (got) { st[d] = 'ok'; ok++ } else if (/^40[34]/.test(last)) { const c = +(String(st[d] ?? '').split(':')[1] ?? 0) + 1; st[d] = `404:${c}`; miss++ } else { st[d] = `err:${last}`; err++ }
  fs.writeFileSync(stf, JSON.stringify(st)); await new Promise((res) => setTimeout(res, DELAY))
}
const tot = Object.values(st).filter((v) => v === 'ok').length
say(`run: ${ok} ok, ${miss} not found (holiday or missing), ${err} errors | total ok ${tot} of ${days.length} weekdays${err ? ' | last error kinds: ' + [...new Set(Object.values(st).filter((v) => String(v).startsWith('err')))].slice(0, 3).join('; ') : ''}`)
