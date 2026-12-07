// offline test of events.mjs with a fake NSE (no network): checks parsing, day mapping and file output
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'ev-')); fs.mkdirSync(path.join(tmp, 'data'))
fs.writeFileSync(path.join(tmp, 'nse-holidays.json'), '["2026-12-25"]')
process.env.FEED_DIR = tmp
const H = { getSetCookie: () => ['a=b; path=/'] }
globalThis.__eventsFetch = async (url) => {
  if (url.endsWith('nseindia.com/')) return { status: 200, ok: true, headers: H, text: async () => '' }
  const body = url.includes('board') ? [{ bm_symbol: 'AAA', bm_date: '07-Dec-2026', bm_purpose: 'Financial Results' }, { bm_symbol: 'BBB', bm_date: '04-Dec-2026', bm_purpose: 'Financial Results/Dividend' }, { bm_symbol: 'CCC', bm_date: '07-Dec-2026', bm_purpose: 'Fund Raising' }]
    : [{ symbol: 'DDD', an_dt: '04-Dec-2026 18:10:00', desc: 'Press Release' }, { symbol: 'EEE', an_dt: '07-Dec-2026 08:30:00', desc: 'Outcome of Board Meeting' }, { symbol: 'FFF', an_dt: '07-Dec-2026 10:00:00', desc: 'Press Release' }]
  return { status: 200, ok: true, headers: H, text: async () => JSON.stringify(body) }
}
process.argv[2] = '2026-12-07'
await import('./events.mjs')
const j = JSON.parse(fs.readFileSync(path.join(tmp, 'data', 'events-2026-12-07.json'), 'utf8'))
const t1 = j.tier1.map((x) => x.sym).sort().join(','), t2 = j.tier2.map((x) => x.sym).sort().join(',')
const ok = j.status === 'OK' && t1 === 'AAA,BBB,EEE' && t2 === 'DDD'
console.log(`events offline test: status ${j.status} tier1 [${t1}] tier2 [${t2}] -> ${ok ? 'PASS' : 'FAIL'}`)   // FFF (10:00 today) belongs to tomorrow
process.exit(ok ? 0 : 1)
