// chain.mjs - rebuild the MORNING baseline of each tick day exactly like the live engine (owner 24 Dec 00:04-00:33),
// and verify each day: the engine with that day's live rules, choosing its OWN 09:20 picks (no forced picks, no future data),
// must reproduce the live picks (sip-state) and the live trades (sip-trades incl. breadth_at_entry).
// node chain.mjs <startBaseline.json|EMPTY> <outDir> <day:include:ticksPath> ...   (include = 1 -> updateBaseline after the day, like live)
import fs from 'node:fs'; import path from 'node:path'; import os from 'node:os'; import zlib from 'node:zlib'; import readline from 'node:readline'
import { SipEngine, SIP_RULES } from './sip-engine-rp.mjs'
const [startB, outDir, ...items] = process.argv.slice(2)
fs.mkdirSync(outDir, { recursive: true })
const U = '/mnt/user-data/uploads/live-feed/data'
const OLD = { protectAt: 0.8, beAt: 0, warnLossOnly: false, noProfitTight: false, trailStart: 1, trailSteps: [] }
const NOC = { breadthBuyMin: 0, breadthSellMax: 100 }
// rules that were LIVE on each day (CLAUDE.md history); verification decides whether this is right
const era = (d) => d >= '2026-12-21' ? {} : d >= '2026-12-14' ? { ...NOC } : d >= '2026-12-03' ? { ...NOC, ...OLD } : d >= '2026-12-01' ? { ...NOC, ...OLD, reNoAgainstMkt: false }
  : d === '2026-11-18' ? { ...NOC, ...OLD, reNoAgainstMkt: false, trapPct: 2 } : { ...NOC, ...OLD, reNoAgainstMkt: false }
let B = startB === 'EMPTY' ? {} : JSON.parse(fs.readFileSync(startB, 'utf8'))
const report = []
for (const it of items) {
  const [day, inc, tf] = it.split(':')
  fs.writeFileSync(path.join(outDir, `morning-${day}.json`), JSON.stringify(B))
  const dd = fs.mkdtempSync(path.join(os.tmpdir(), 'chain-'))
  const e = new SipEngine({ dataDir: dd, baseline: JSON.parse(JSON.stringify(B)), day, rules: { ...SIP_RULES, lateShadow: false, preopenShadow: false, withBreadth: true, fadeShadow: false, ...era(day) } })
  // previous close the live feed gave at 09:15 (not in the tick file): recovered from that day's 09:20 live record (gapWith of picks + gap-skipped)
  try { const st = JSON.parse(fs.readFileSync(`${U}/sip-state-${day}.json`, 'utf8')); const lg = new Map(); for (const c of [...(st.picks ?? []), ...(st.gapSkipped ?? [])]) if (c.gapWith != null) lg.set(c.sym, c)
    const orig = e.prevCloseFor.bind(e); e.prevCloseFor = (sym) => { const c = lg.get(sym), o = e.or.get(sym); if (c && o?.open > 0) return o.open / (1 + c.gapWith * (c.dir === 'BUY' ? 1 : -1) / 100); return orig(sym) } } catch {}
  const base = Date.parse(`${day}T00:00:00+05:30`); let first = true
  const inp = tf.endsWith('.gz') ? fs.createReadStream(tf).pipe(zlib.createGunzip()) : fs.createReadStream(tf)
  for await (const line of readline.createInterface({ input: inp })) { if (first) { first = false; continue }
    const p = line.split(','); if (p.length < 3) continue; const [hh, mm, ss] = p[0].split(':'); const ts = base + Math.round(((+hh) * 3600 + (+mm) * 60 + (+ss)) * 1000)
    e.onTick(p[1], { price: +p[2], cum: p[3] ? +p[3] : undefined, bid: p[4] ? +p[4] : undefined, bidQty: p[5] ? +p[5] : undefined, ask: p[6] ? +p[6] : undefined, askQty: p[7] ? +p[7] : undefined, totBuy: p[8] ? +p[8] : undefined, totSell: p[9] ? +p[9] : undefined }, ts) }
  e.onTimer(base + (15 * 3600 + 15 * 60) * 1000)
  // verification
  let livePicks = null; try { livePicks = (JSON.parse(fs.readFileSync(`${U}/sip-state-${day}.json`, 'utf8')).picks ?? []).map((p) => `${p.sym} ${p.dir}`) } catch {}
  const myPicks = (e.picks ?? []).map((p) => `${p.sym} ${p.dir}`)
  const rd = (f) => { try { return fs.readFileSync(f, 'utf8').trim().split('\n').slice(1).map((l) => l.split(',')) } catch { return [] } }
  const key = (r) => [r[1], r[2], r[5], r[7], r[12], r[16], r[20]].join('|') // symbol, dir, reentry, entry_time, exit_time, net_rs, breadth_at_entry
  const live = rd(`${U}/sip-trades-${day}.csv`).map(key), mine = rd(path.join(dd, `sip-trades-${day}.csv`)).map(key)
  const picksOk = livePicks ? JSON.stringify([...livePicks].sort()) === JSON.stringify([...myPicks].sort()) : null
  const tradesOk = JSON.stringify(live) === JSON.stringify(mine)
  report.push({ day, include: inc === '1', picksOk, tradesOk, livePicks, myPicks, live, mine })
  console.error(`${day} picks ${picksOk} trades ${tradesOk} (live ${live.length} / mine ${mine.length})`)
  if (inc === '1') { e.updateBaseline(); B = JSON.parse(JSON.stringify(e.baseline)) }
  fs.writeFileSync(path.join(outDir, `after-${day}.json`), JSON.stringify(B))
}
fs.writeFileSync(path.join(outDir, 'report.json'), JSON.stringify(report, null, 1))
