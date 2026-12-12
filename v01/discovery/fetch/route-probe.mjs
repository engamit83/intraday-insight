// route-probe.mjs - V0.1 Track C (Copilot R-019/R-022: S6/S8 route discovery). One-time probe of candidate NSE ARCHIVE addresses for older data families.
// For each candidate pattern and 3 recent trading days: HTTP status + size + first bytes -> v01\discovery\data\route-probe.txt. Writes nothing else.
// Runs once (skips if route-probe.txt exists). Never 08:00-15:45 IST on weekdays.
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url'
const here = path.dirname(fileURLToPath(import.meta.url)); const out = path.join(here, '..', 'data', 'route-probe.txt')
const ist = new Date(Date.now() + 330 * 60_000), hm = ist.toISOString().slice(11, 16), wd = ist.getUTCDay()
if (fs.existsSync(out) || (wd && wd !== 6 && hm >= '08:00' && hm < '15:45')) process.exit(0)
const UA = { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130 Safari/537.36', 'Accept-Language': 'en-US,en;q=0.9', Accept: '*/*' }
const days = ['2026-12-10', '2026-12-09', '2025-06-12']
const MON = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC']
const A = 'https://nsearchives.nseindia.com'
const P = {  // name -> (y, m, d) => url
  'S6 price band changes': (y, m, d) => `${A}/content/equities/eq_band_changes_${d}${m}${y}.csv`,
  'S6 security-wise price bands (sec_list)': () => `${A}/content/equities/sec_list.csv`,
  'S6 ASM long-term list': () => `${A}/content/equities/asm_lt.csv`,
  'S8 short selling (archives)': (y, m, d) => `${A}/archives/equities/shortSelling/ShortSelling_${d}${m}${y}.csv`,
  'S8 short selling (content)': (y, m, d) => `${A}/content/equities/shortselling_${d}${m}${y}.csv`,
  'S1 bulk deals today': () => `${A}/content/equities/bulk.csv`,
  'S1 block deals today': () => `${A}/content/equities/block.csv`,
  'S1 bulk deals archive (dated)': (y, m, d) => `${A}/archives/equities/bulkdeals/bulk_${d}${m}${y}.csv`,
  'MTO delivery (old format)': (y, m, d) => `${A}/archives/equities/mto/MTO_${d}${m}${y}.DAT`,
  'F&O ban list (dated)': (y, m, d) => `${A}/archives/fo/sec_ban/fo_secban_${d}${m}${y}.csv`,
  'F&O participant OI (dated)': (y, m, d) => `${A}/content/nsccl/fao_participant_oi_${d}${m}${y}.csv`,
  'F&O participant volume (dated)': (y, m, d) => `${A}/content/nsccl/fao_participant_vol_${d}${m}${y}.csv`,
  'Corporate bhavcopy PR zip (dated)': (y, m, d) => `${A}/archives/equities/bhavcopy/pr/PR${d}${m}${y.slice(2)}.zip`,
  'Index close all (dated)': (y, m, d) => `${A}/content/indices/ind_close_all_${d}${m}${y}.csv`,
}
const lines = [`route probe ${ist.toISOString().slice(0, 16)} IST`]
for (const [name, f] of Object.entries(P)) {
  for (const day of (f.length ? days : [days[0]])) {
    const [y, m, d] = day.split('-'); const u = f(y, m, d)
    let s = ''
    try { const r = await fetch(u, { headers: UA, signal: AbortSignal.timeout(25_000) }); const b = Buffer.from(await r.arrayBuffer())
      s = `${r.status} ${b.length}b ${JSON.stringify(b.subarray(0, 80).toString('latin1'))}` } catch (e) { s = `ERR ${e.message}` }
    lines.push(`${name} | ${day} | ${u} | ${s}`); await new Promise((res) => setTimeout(res, 800))
  }
}
fs.writeFileSync(out, lines.join('\n') + '\n')
