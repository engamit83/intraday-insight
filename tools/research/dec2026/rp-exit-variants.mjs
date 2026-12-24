// node rp.mjs DAY ticks.gz state.json baseline.json  -> per-variant day net (+ per-trade with V=1)
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import zlib from 'node:zlib'; import readline from 'node:readline'
import { SipEngine, SIP_RULES } from './sip-engine-rp.mjs'
const [day, tf, sf, bf] = process.argv.slice(2)
const st = JSON.parse(fs.readFileSync(sf, 'utf8')); const fp = (st.picks ?? []).map(({ book0, brokeAt, breadthSkip, skipWhy, ...p }) => p) // 21 Dec: live-only flags (C skip) must not leak into replays
const SIMPLE = { smartExit: false, fastDropR: 99, stallMin: 99999, protectAt: 99, trailStart: 1.5 }
const COMB = { protectAt: 99, noProfitTight: true, warnLossOnly: true, trailStart: 1.5 }
const IND = process.env.IND_FILE || new URL('../../data/nifty500-industry.csv', import.meta.url).pathname
// 12 Dec (owner): + C with breakeven at +1R, + rule-2 signs, + exit at once on every fast drop (re-entry rule as normal)
// 14 Dec: LIVE = new exit (owner 12 Dec 23:23). Shadows: OLD = the exits that ran live until 11 Dec; T07 = 0.7R gap (owner: '.7 rule as shadow');
// SIMPLE = simple stop (owner 2 Dec standing comparison); R2S = rule-2 stock signs; FXNOW = exit at once on every fast drop (+ re-entry).
const OLD = { protectAt: 0.8, beAt: 0, warnLossOnly: false, noProfitTight: false, trailStart: 1, trailSteps: [] }
const V = { REF: {}, OLD, T07: { trailSteps: [], trailDist: 0.7 }, BT15: { ...SIMPLE, beAt: 0, trailSteps: [] }, R2S: { ...OLD, r2Signs: true, indFile: IND }, FXNOW: { ...OLD, fastExitNow: true } }
if (process.env.TRAIL_TEST) { const CBE = { ...COMB, beAt: 1 }; for (const k of Object.keys(V)) if (k !== 'REF') delete V[k]
  Object.assign(V, { CBE, T07: { ...CBE, trailDist: 0.7 }, T05: { ...CBE, trailDist: 0.5 }, T03: { ...CBE, trailDist: 0.3 }, STEP: { ...CBE, trailSteps: [[2, 0.7], [3, 0.5]] } }) }
if (process.env.STALL_TEST) { for (const k of Object.keys(V)) if (k !== 'REF') delete V[k]
  Object.assign(V, { NOSTALL: { stallMin: 99999 }, NOWARN: { warnNoTight: true }, NONE: { stallMin: 99999, warnNoTight: true }, BOTH: { stallWarnBoth: true }, ST5: { stallMin: 5 }, ST15: { stallMin: 15 }, ST20: { stallMin: 20 } }) }
if (process.env.WARN_TEST) { for (const k of Object.keys(V)) if (k !== 'REF') delete V[k]; Object.assign(V, { WEXIT: { warnExit: true } }) }
if (process.env.TRAP_TEST) { for (const k of Object.keys(V)) if (k !== 'REF') delete V[k]; Object.assign(V, { NOTRAPSELL: { trapSide: 'BUY' }, NOTRAP: { trapPct: 0 }, DIRSELL: { trapDirExempt: 'SELL' }, DIRBOTH: { trapDirExempt: 'BOTH' } }); for (const k of Object.keys(V)) V[k] = { ...V[k], withBreadth: true } }
if (process.env.BR_TEST) { for (const k of Object.keys(V)) if (k !== 'REF') delete V[k]; Object.assign(V, { B5: { brChg: 5 }, B10: { brChg: 10 }, B15: { brChg: 15 }, B30: { brChg: 30 } }); for (const k of Object.keys(V)) V[k] = { ...V[k], withBreadth: true } }
if (process.env.EXBR_TEST) { for (const k of Object.keys(V)) if (k !== 'REF') delete V[k]; Object.assign(V, { X5: { exBr: 5 }, X10: { exBr: 10 }, X15: { exBr: 15 }, X30: { exBr: 30 }, X5P5: { exBr: 5, exBrPts: 5 }, X15P5: { exBr: 15, exBrPts: 5 } }); for (const k of Object.keys(V)) V[k] = { ...V[k], withBreadth: true } }
if (process.env.MKT_TEST) { for (const k of Object.keys(V)) if (k !== 'REF') delete V[k]; Object.assign(V, { M5R01: { mtT: 5, mtR: 0.1 }, M5R03: { mtT: 5, mtR: 0.3 }, M5R05: { mtT: 5, mtR: 0.5 }, M5BRK: { mtT: 5 }, M3R01: { mtT: 3, mtR: 0.1 }, M8R01: { mtT: 8, mtR: 0.1 } }); for (const k of Object.keys(V)) V[k] = { ...V[k], withBreadth: true } }
if (process.env.MKT2_TEST) { for (const k of Object.keys(V)) if (k !== 'REF') delete V[k]; const F = 9 * 3600 + 50 * 60; Object.assign(V, { A5R01: { mtT: 5, mtR: 0.1, mtFrom: F }, A5R03: { mtT: 5, mtR: 0.3, mtFrom: F }, A5R05: { mtT: 5, mtR: 0.5, mtFrom: F }, A8R01: { mtT: 8, mtR: 0.1, mtFrom: F }, A8R03: { mtT: 8, mtR: 0.3, mtFrom: F }, A8R05: { mtT: 8, mtR: 0.5, mtFrom: F }, A5R07: { mtT: 5, mtR: 0.7, mtFrom: F }, A8R07: { mtT: 8, mtR: 0.7, mtFrom: F } }); for (const k of Object.keys(V)) V[k] = { ...V[k], withBreadth: true } }
if (process.env.MXF_TEST) { for (const k of Object.keys(V)) if (k !== 'REF') delete V[k]; Object.assign(V, { M5R01: { mtT: 5, mtR: 0.1, mxLog: true } }); for (const k of Object.keys(V)) V[k] = { ...V[k], withBreadth: true } }
if (process.env.MRE_TEST) { for (const k of Object.keys(V)) if (k !== 'REF') delete V[k]; Object.assign(V, { R03: { mtT: 5, mtR: 0.3 }, R03M3: { mtT: 5, mtR: 0.3, reMkt: 3 }, R03M9: { mtT: 5, mtR: 0.3, reMkt: 9 } }); for (const k of Object.keys(V)) V[k] = { ...V[k], withBreadth: true } }
if (process.env.MRE_TEST) { for (const k of Object.keys(V)) if (k !== 'REF') delete V[k]; Object.assign(V, { E03M: { mtT: 5, mtR: 0.3, reentries: 99 }, E03: { mtT: 5, mtR: 0.3 }, E01M: { mtT: 5, mtR: 0.1, reentries: 99 }, REFM: { reentries: 99 } }); for (const k of Object.keys(V)) V[k] = { ...V[k], withBreadth: true } }
if (process.env.ABC_TEST) { for (const k of Object.keys(V)) if (k !== 'REF') delete V[k]; Object.assign(V, { A1: { m6: 'A1' }, A2: { m6: 'A2' }, B: { weakTight: true }, C: { breadthBuyMin: 40, breadthSellMax: 60 } }); for (const k of Object.keys(V)) V[k] = { ...V[k], withBreadth: true } }
if (process.env.C2_TEST) { for (const k of Object.keys(V)) if (k !== 'REF') delete V[k]; const C = { breadthBuyMin: 40, breadthSellMax: 60 }; Object.assign(V, { C, C2_10: { ...C, c2Max: 1.0 }, C2_05: { ...C, c2Max: 0.5 }, E1: { ...C, exc: 'E1' }, E2: { ...C, exc: 'E2' }, E3: { ...C, exc: 'E3' }, E4: { ...C, exc: 'E4' }, E5: { ...C, exc: 'E5' } }); for (const k of Object.keys(V)) V[k] = { ...V[k], withBreadth: true } }
// 20 Dec (owner 00:03 'do it'): DAILY ENTRY SHADOWS next to the exit shadows - NOC = old rule without C, C2 = late entry when breadth reaches 40/60 (<=1% past the break), E2 = Nifty500 exception
if (!process.env.TRAP_TEST && !process.env.BR_TEST && !process.env.EXBR_TEST && !process.env.MKT_TEST && !process.env.MKT2_TEST && !process.env.MXF_TEST && !process.env.MRE_TEST && !process.env.ABC_TEST && !process.env.C2_TEST && !process.env.TRAIL_TEST && !process.env.STALL_TEST && !process.env.WARN_TEST)
  Object.assign(V, { NOC: { breadthBuyMin: 0, breadthSellMax: 100 }, C2: { c2Max: 1.0 }, E2: { exc: 'E2' } })
// 23 Dec (owner 16:21): COMBO=1 -> every ENTRY x every EXIT (4 x 6 = 24), names ENTRY.EXIT (C = live entry, STEP = live exit)
export const ENTRIES = { C: {}, NOC: { breadthBuyMin: 0, breadthSellMax: 100 }, C2: { c2Max: 1.0 }, E2: { exc: 'E2' } }
export const EXITS = { STEP: {}, OLD, T07: { trailSteps: [], trailDist: 0.7 }, SIMPLE: { ...SIMPLE, beAt: 0, trailSteps: [] }, R2S: { ...OLD, r2Signs: true, indFile: IND }, FXNOW: { ...OLD, fastExitNow: true } }
if (process.env.COMBO) { for (const k of Object.keys(V)) delete V[k]; for (const [en, eo] of Object.entries(ENTRIES)) for (const [xn, xo] of Object.entries(EXITS)) V[`${en}.${xn}`] = { ...xo, ...eo } }
const engs = Object.fromEntries(Object.entries(V).map(([k, o]) => [k, new SipEngine({ dataDir: fs.mkdtempSync(path.join(os.tmpdir(), 'rpm-')), baseline: JSON.parse(fs.readFileSync(bf, 'utf8')), day, rules: { ...SIP_RULES, forcePicks: process.env.OWN ? null : fp, lateShadow: false, preopenShadow: false, withBreadth: true /* 20 Dec: rule C needs breadth in every replay */, fadeShadow: false, ...o } })]))
// 24 Dec (owner 00:18-00:33): OWN=1 -> every app picks its own stocks. The feed's 09:15 previous close is not in the tick file, so it is taken from
// that day's 09:20 live record (gapWith of picks + gap-skipped) - information live had at 09:20, nothing later.
if (process.env.OWN) { const lg = new Map(); for (const c of [...(st.picks ?? []), ...(st.gapSkipped ?? [])]) if (c.gapWith != null) lg.set(c.sym, c)
  for (const e of Object.values(engs)) { const orig = e.prevCloseFor.bind(e); e.prevCloseFor = (sym) => { const c = lg.get(sym), o = e.or.get(sym); return c && o?.open > 0 ? o.open / (1 + c.gapWith * (c.dir === 'BUY' ? 1 : -1) / 100) : orig(sym) } } }
const base = Date.parse(`${day}T00:00:00+05:30`); let first = true
const rl = readline.createInterface({ input: fs.createReadStream(tf).pipe(zlib.createGunzip()) })
for await (const line of rl) { if (first) { first = false; continue }
  const p = line.split(','); const [hh, mm, ss] = p[0].split(':'); const ts = base + Math.round(((+hh) * 3600 + (+mm) * 60 + (+ss)) * 1000)
  const tick = { price: +p[2], cum: p[3] ? +p[3] : undefined, bid: p[4] ? +p[4] : undefined, bidQty: p[5] ? +p[5] : undefined, ask: p[6] ? +p[6] : undefined, askQty: p[7] ? +p[7] : undefined, totBuy: p[8] ? +p[8] : undefined, totSell: p[9] ? +p[9] : undefined }
  for (const e of Object.values(engs)) e.onTick(p[1], tick, ts) }
const out = {}
for (const [k, e] of Object.entries(engs)) { e.onTimer(base + (15 * 3600 + 15 * 60) * 1000); out[k] = { picks: (e.picks ?? []).map((p) => p.sym + ' ' + p.dir).join(';'), net: Math.round(e.closed.reduce((a, t) => a + (t.netRs ?? 0), 0)), n: e.closed.length, trades: e.closed.map((t) => [t.sym, t.dir, t.reason, Math.round(t.netRs), t.inTs]), p8ev: e.p8ev ?? [], mxl: e.mxl ?? [] } }
console.log(JSON.stringify({ day, ...out }))
