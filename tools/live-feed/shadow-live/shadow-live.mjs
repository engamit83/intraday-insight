// shadow-live.mjs - ALL V0 SHADOWS ON LIVE TICKS (owner 21 Dec 10:34: "I want all shadows to work on live ticks from tomorrow").
// A SEPARATE program: it never touches the live engine (20-day freeze). It only READS
//   <live>\data\ticks-DAY.csv       (the live ticks file the feed is writing)
//   <live>\data\sip-state-DAY.json  (the live 09:20 picks - every shadow uses the SAME picks, exactly like the evening replay)
//   <live>\data\sip-baseline.json
// and writes only under its own folder:  <out>\shadow-DAY.json (summary every 30 s), <out>\shadow-DAY.log, <out>\work\DAY\<shadow>\
// Each shadow = the replay engine (sip-engine-rp.mjs) with one rule switched on - the same settings as the evening replay
// (tools/research/dec2026/rp-exit-variants.mjs default run), so live shadow = evening replay, tick for tick.
// Shadows: REF (= live rules, must equal the live trades), exit shadows OLD / T07 / BT15 (simple stop) / R2S / FXNOW,
//          entry shadows NOC (old rule without C) / C2 (late entry when breadth reaches 40/60, <= 1% past the break) / E2 (Nifty500 exception).
// Usage:  node shadow-live.mjs [--live D:\intraday\live-feed] [--out <this folder>] [--day YYYY-MM-DD] [--test]
//   --test: the ticks file is a recording being copied in; the program stops at the file's END marker instead of the clock.
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url'
import { SipEngine, SIP_RULES } from './sip-engine-rp.mjs'

const HERE = path.dirname(fileURLToPath(import.meta.url))
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d }
const TEST = process.argv.includes('--test')
const OWNP = !process.argv.includes('--forced-picks') // 27 Dec: own picks by default; --forced-picks = old way (undo)
const LIVE = arg('--live', 'D:\\intraday\\live-feed'); const OUT = arg('--out', HERE)
const nowIst = () => new Date(Date.now() + 5.5 * 3600e3)
const DAY = arg('--day', nowIst().toISOString().slice(0, 10))
const DATA = path.join(LIVE, 'data')
const TICKS = arg('--ticks', path.join(DATA, `ticks-${DAY}.csv`)); const STATE = arg('--state', path.join(DATA, `sip-state-${DAY}.json`))
const BASE = arg('--baseline', path.join(DATA, 'sip-baseline.json')); const IND = arg('--ind', path.join(HERE, 'nifty500-industry.csv'))
fs.mkdirSync(OUT, { recursive: true })
const LOG = path.join(OUT, `shadow-${DAY}.log`); const SUM = path.join(OUT, `shadow-${DAY}.json`)
const log = (s) => { const l = `[${nowIst().toISOString().slice(11, 19)}] ${s}`; console.log(l); try { fs.appendFileSync(LOG, l + '\r\n') } catch {} }
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const secIst = () => { const d = nowIst(); return d.getUTCHours() * 3600 + d.getUTCMinutes() * 60 + d.getUTCSeconds() }

// ---- the shadows: SAME settings as rp-exit-variants.mjs default run (keep in sync) ----
const SIMPLE = { smartExit: false, fastDropR: 99, stallMin: 99999, protectAt: 99, trailStart: 1.5 }
const OLD = { protectAt: 0.8, beAt: 0, warnLossOnly: false, noProfitTight: false, trailStart: 1, trailSteps: [] }
// 23 Dec (owner 16:22): GRID = every ENTRY rule x every EXIT rule (4 x 6 = 24 engines), names ENTRY.EXIT; C.STEP = the live rules (must equal live)
const ENTRIES = { C: {}, NOC: { breadthBuyMin: 0, breadthSellMax: 100 }, C2: { c2Max: 1.0 }, E2: { exc: 'E2' } }
const EXITS = { STEP: {}, OLD, T07: { trailSteps: [], trailDist: 0.7 }, SIMPLE: { ...SIMPLE, beAt: 0, trailSteps: [] }, R2S: { ...OLD, r2Signs: true, indFile: IND }, FXNOW: { ...OLD, fastExitNow: true } }
const EN = { C: 'C (live entry)', NOC: 'old rule without C', C2: 'C2 late entry', E2: 'E2 Nifty500 exception' }
const XN = { STEP: 'live exits', OLD: 'old exits', T07: '0.7R trail', SIMPLE: 'simple stop', R2S: 'rule-2 signs exit', FXNOW: 'exit at once on fast drop' }
const V = {}, NAME = {}
for (const [en, eo] of Object.entries(ENTRIES)) for (const [xn, xo] of Object.entries(EXITS)) { V[`${en}.${xn}`] = { ...xo, ...eo }; NAME[`${en}.${xn}`] = `${EN[en]} + ${XN[xn]}` }

async function main() {
  log(`shadow-live start day ${DAY}${TEST ? ' (TEST)' : ''} - reads ${TICKS} (read-only)`)
  if (!TEST) { const d = nowIst().getUTCDay(); if (d === 0 || d === 6) { log('weekend - nothing to do'); return }
    try { if (JSON.parse(fs.readFileSync(path.join(LIVE, 'nse-holidays.json'), 'utf8')).includes?.(DAY)) { log('NSE holiday - nothing to do'); return } } catch {} }
  // a second copy (task fired twice / double-click) must not run next to a running one
  try { const st = fs.statSync(SUM); const j = JSON.parse(fs.readFileSync(SUM, 'utf8')); if (!TEST && j.status === 'running' && Date.now() - st.mtimeMs < 90000) { log('another shadow-live is already running - this copy stops'); return } } catch {}
  // 1) wait for the live 09:20 picks (the live engine writes them into sip-state-DAY.json)
  let picks = null, gapSk = []
  for (;;) {
    try { const s = JSON.parse(fs.readFileSync(STATE, 'utf8')); if (Array.isArray(s.picks) && s.picks.length) { picks = s.picks; gapSk = s.gapSkipped ?? [] } } catch {}
    if (picks) break
    if (!TEST && secIst() > 11 * 3600) { log('no live picks by 11:00 - stopping (feed or engine did not run?)'); write({ status: 'no picks' }); return }
    await sleep(5000)
  }
  // same cleaning as the evening replay: live-only fields never leak into a shadow
  const fp = picks.map(({ book0, brokeAt, breadthSkip, skipWhy, ...p }) => p)
  log(`live picks: ${fp.map((p) => `${p.sym} ${p.dir}`).join(', ')}`)
  // 27 Dec (owner 24 Dec 00:18-00:33): every shadow app picks its OWN stocks (no forced picks). The feed's 09:15 previous close is not in the
  // ticks file, so it is taken from the live 09:20 record (gapWith of picks + gap-skipped) = what live knew at 09:20 - same as rp-exit-variants OWN=1.
  const lg = new Map(); for (const c of [...picks, ...gapSk]) if (c.gapWith != null) lg.set(c.sym, c)
  const baseline = JSON.parse(fs.readFileSync(BASE, 'utf8'))
  const work = path.join(OUT, 'work', DAY, 'run-' + Date.now()) // fresh folder each start: the engine would reload an old saved state; we always re-read the ticks from the start
  const engs = Object.fromEntries(Object.entries(V).map(([k, o]) => { const dd = path.join(work, k); fs.mkdirSync(dd, { recursive: true })
    return [k, new SipEngine({ dataDir: dd, baseline, day: DAY, rules: { ...SIP_RULES, forcePicks: OWNP ? null : fp, lateShadow: false, preopenShadow: false, withBreadth: true, fadeShadow: false, ...o } })] }))
  if (OWNP) for (const e of Object.values(engs)) { const orig = e.prevCloseFor.bind(e); e.prevCloseFor = (sym) => { const c = lg.get(sym), o = e.or.get(sym); return c && o?.open > 0 ? o.open / (1 + c.gapWith * (c.dir === 'BUY' ? 1 : -1) / 100) : orig(sym) } }
  let pickChecked = false
  const base = Date.parse(`${DAY}T00:00:00+05:30`)
  // 2) tail the live ticks file from its start (catch-up), then follow it as it grows
  let off = 0, rest = '', first = true, nTicks = 0, lastT = '', ended = false, lastSum = 0
  const seen = Object.fromEntries(Object.keys(V).map((k) => [k, { closed: 0, open: new Set() }]))
  const onLine = (line) => {
    if (first) { first = false; if (line.startsWith('time,')) return }
    if (line === 'END') { ended = true; return }
    const p = line.split(','); if (p.length < 3) return
    const [hh, mm, ss] = p[0].split(':'); const ts = base + Math.round(((+hh) * 3600 + (+mm) * 60 + (+ss)) * 1000)
    const tick = { price: +p[2], cum: p[3] ? +p[3] : undefined, bid: p[4] ? +p[4] : undefined, bidQty: p[5] ? +p[5] : undefined, ask: p[6] ? +p[6] : undefined, askQty: p[7] ? +p[7] : undefined, totBuy: p[8] ? +p[8] : undefined, totSell: p[9] ? +p[9] : undefined }
    for (const e of Object.values(engs)) e.onTick(p[1], tick, ts)
    nTicks++; lastT = p[0]
    if (OWNP && !pickChecked && engs['C.STEP'].picks) { pickChecked = true; const own = engs['C.STEP'].picks.map((x) => `${x.sym} ${x.dir}`).sort().join(', '), lv = fp.map((x) => `${x.sym} ${x.dir}`).sort().join(', ')
      log(`own picks ${own === lv ? '= live picks (check OK)' : '!= live picks - CHECK FAILED: ' + own}`) }
  }
  const events = () => { for (const [k, e] of Object.entries(engs)) { const s = seen[k]
    for (const t of e.trades.values()) { const id = `${t.sym}@${t.inTs}`; if (t && t.inTs && !t.exit && !s.open.has(id)) { s.open.add(id); log(`${k.padEnd(9)} ENTER ${t.dir} ${t.sym} @ ${t.entry ?? ''} (${new Date((t.inTs ?? 0) + 5.5 * 3600e3).toISOString().slice(11, 19)})`) } }
    while (s.closed < (e.closed ?? []).length) { const t = e.closed[s.closed++]; log(`${k.padEnd(9)} EXIT  ${t.dir} ${t.sym} ${t.reason} net ${Math.round(t.netRs)}  | ${k} day net ${Math.round(e.closed.reduce((a, x) => a + (x.netRs ?? 0), 0))}`) } } }
  const summary = (status) => { const sh = {}
    for (const [k, e] of Object.entries(engs)) sh[k] = { name: NAME[k], net: Math.round((e.closed ?? []).reduce((a, t) => a + (t.netRs ?? 0), 0)), n: (e.closed ?? []).length,
      trades: (e.closed ?? []).map((t) => [t.sym, t.dir, t.reason, Math.round(t.netRs), t.inTs]), open: [...e.trades.values()].filter((t) => t && t.inTs && !t.exit).map((t) => [t.sym, t.dir, t.entry]) }
    const grid = Object.fromEntries(Object.keys(ENTRIES).map((en) => [en, Object.fromEntries(Object.keys(EXITS).map((xn) => [xn, sh[`${en}.${xn}`].net]))]))
    write({ status, ticks: nTicks, lastTick: lastT, picks: fp.map((p) => [p.sym, p.dir]), ownPicks: OWNP ? (engs['C.STEP'].picks ?? []).map((p) => [p.sym, p.dir]) : null, grid, shadows: sh }) }
  for (;;) {
    let size = 0; try { size = fs.statSync(TICKS).size } catch {}
    if (size > off) {
      const fd = fs.openSync(TICKS, 'r'); try {
        while (off < size) { const n = Math.min(8 << 20, size - off); const b = Buffer.alloc(n); const got = fs.readSync(fd, b, 0, n, off); if (got <= 0) break; off += got
          const txt = rest + b.toString('utf8', 0, got); const lines = txt.split('\n'); rest = lines.pop()
          for (const l of lines) onLine(l.replace(/\r$/, '')); events() } } finally { fs.closeSync(fd) }
    }
    const t = secIst()
    if (Date.now() - lastSum > 30000) { summary('running'); lastSum = Date.now() }
    const tickSec = lastT ? (+lastT.slice(0, 2)) * 3600 + (+lastT.slice(3, 5)) * 60 : 0
    if (ended || (!TEST && (tickSec >= 15 * 3600 + 20 * 60 || t >= 15 * 3600 + 31 * 60))) break
    await sleep(TEST ? 50 : 1000)
  }
  if (rest && !ended) onLine(rest.replace(/\r$/, ''))
  // 3) close of day exactly like the evening replay: square-off at 15:15
  for (const e of Object.values(engs)) e.onTimer(base + (15 * 3600 + 15 * 60) * 1000)
  events(); summary('final')
  for (const [k, e] of Object.entries(engs)) log(`FINAL ${k.padEnd(9)} ${String(Math.round((e.closed ?? []).reduce((a, t) => a + (t.netRs ?? 0), 0))).padStart(7)}  trades ${(e.closed ?? []).length}  (${NAME[k]})`)
  log('GRID (entry down, exit across): ' + Object.keys(EXITS).join(' | '))
  for (const en of Object.keys(ENTRIES)) log(`  ${en.padEnd(4)} ` + Object.keys(EXITS).map((xn) => String(Math.round(engs[`${en}.${xn}`].closed.reduce((a, t) => a + (t.netRs ?? 0), 0))).padStart(7)).join(' '))
  log('shadow-live done')
}
function write(o) { try { fs.writeFileSync(SUM + '.tmp', JSON.stringify({ day: DAY, updated: nowIst().toISOString().slice(0, 19).replace('T', ' '), ...o }, null, 1)); fs.renameSync(SUM + '.tmp', SUM) } catch (e) { log('write failed ' + e.message) } }
main().catch((e) => { log('ERROR ' + (e.stack || e.message)); process.exitCode = 1 })
