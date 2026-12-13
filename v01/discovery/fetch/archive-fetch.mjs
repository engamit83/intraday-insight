// archive-fetch.mjs - V0.1 Track C (Copilot R-023): downloads dated NSE ARCHIVE files for 2022-01-03 .. yesterday and records today-only files.
//  band  : price-band changes   content/equities/eq_band_changes_DDMMYYYY.csv      (S6)
//  poi   : F&O participant OI   content/nsccl/fao_participant_oi_DDMMYYYY.csv      (S11)
//  pvol  : F&O participant vol  content/nsccl/fao_participant_vol_DDMMYYYY.csv     (S11)
//  bulk / block : TODAY-ONLY files content/equities/bulk.csv / block.csv -> saved as YYYY-MM-DD.csv by their own Date column (S1 history from now on)
// Writes only v01\discovery\data\<source>\ + status.json per source + fo-log.txt line. Never 08:00-15:45 IST on weekdays. At most MAX files per source per run.
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url'
const here = path.dirname(fileURLToPath(import.meta.url)); const root = path.join(here, '..', 'data')
const ist = new Date(Date.now() + 330 * 60_000), hm = ist.toISOString().slice(11, 16), wd = ist.getUTCDay(), today = ist.toISOString().slice(0, 10)
if (wd && wd !== 6 && hm >= '08:00' && hm < '15:45') process.exit(0)
const MAX = +(process.argv[2] ?? 150), A = 'https://nsearchives.nseindia.com'
const UA = { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130 Safari/537.36', 'Accept-Language': 'en-US,en;q=0.9', Accept: '*/*' }
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const get = async (u) => { try { const r = await fetch(u, { headers: UA, signal: AbortSignal.timeout(25_000) }); const b = Buffer.from(await r.arrayBuffer()); return { s: r.status, b } } catch (e) { return { s: 0, e: e.message } } }
const SRC = { band: (y, m, d) => `${A}/content/equities/eq_band_changes_${d}${m}${y}.csv`, poi: (y, m, d) => `${A}/content/nsccl/fao_participant_oi_${d}${m}${y}.csv`, pvol: (y, m, d) => `${A}/content/nsccl/fao_participant_vol_${d}${m}${y}.csv` }
const days = []; for (let t = Date.parse('2022-01-03T00:00:00Z'); ; t += 864e5) { const d = new Date(t); const s = d.toISOString().slice(0, 10); if (s >= today) break; const w = d.getUTCDay(); if (w && w !== 6) days.push(s) }
const notes = []
for (const [k, f] of Object.entries(SRC)) {
  const dir = path.join(root, k); fs.mkdirSync(dir, { recursive: true }); const stf = path.join(dir, 'status.json'); const st = fs.existsSync(stf) ? JSON.parse(fs.readFileSync(stf, 'utf8')) : {}
  let n = 0, ok = 0, miss = 0, err = 0
  for (const d of [...days].reverse()) {
    if (st[d] === 'ok' || /^404:[2-9]/.test(st[d] ?? '')) continue; if (n++ >= MAX) break
    const [y, m, dd] = d.split('-'); const r = await get(f(y, m, dd))
    if (r.s === 200 && r.b.length > 20 && !r.b.subarray(0, 15).toString().includes('<!DOCTYPE')) { fs.writeFileSync(path.join(dir, `${d}.csv`), r.b); st[d] = 'ok'; ok++ }
    else if (r.s === 404 || (r.b && r.b.subarray(0, 15).toString().includes('<!DOCTYPE'))) { st[d] = `404:${+(String(st[d] ?? '').split(':')[1] ?? 0) + 1}`; miss++ } else { st[d] = `err:${r.s} ${r.e ?? ''}`; err++ }
    fs.writeFileSync(stf, JSON.stringify(st)); await sleep(700)
  }
  notes.push(`${k} ${ok} ok/${miss} nf/${err} err, total ok ${Object.values(st).filter((v) => v === 'ok').length}`)
}
for (const k of ['bulk', 'block']) {           // today-only files: record what NSE shows now, named by the file's own date
  const dir = path.join(root, k); fs.mkdirSync(dir, { recursive: true }); const r = await get(`${A}/content/equities/${k}.csv`)
  if (r.s === 200 && r.b.length > 20) { const t = r.b.toString('latin1'); const m = t.split(/\r?\n/)[1]?.match(/(\d{2})-([A-Za-z]{3})-(\d{4})/)
    const mon = { JAN: '01', FEB: '02', MAR: '03', APR: '04', MAY: '05', JUN: '06', JUL: '07', AUG: '08', SEP: '09', OCT: '10', NOV: '11', DEC: '12' }
    const name = m ? `${m[3]}-${mon[m[2].toUpperCase()]}-${m[1]}` : `asof-${today}`; fs.writeFileSync(path.join(dir, `${name}.csv`), r.b); notes.push(`${k} saved ${name}`) } else notes.push(`${k} fetch ${r.s}`)
}
fs.appendFileSync(path.join(root, 'fo-log.txt'), `[archive ${ist.toISOString().slice(0, 16)}] ${notes.join(' | ')}\n`)
