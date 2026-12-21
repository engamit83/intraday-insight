// sip-engine.mjs - STOCKS IN PLAY paper strategy on live ticks (owner "do it from tomorrow", 22 Oct 2026; research: tools/backtest/v5/sip.py,
// 13-22 Oct x 494 stocks: 47 trades, 64% winners, +16.9R after costs). PAPER ONLY - no orders are ever placed.
// RE-ENTRY (owner 25 Oct 16:23 "do it"): after a losing exit (trade never reached +1R) the stock re-arms when the price is back inside the
// opening range; if it breaks the level again before 10:15 AND the base favour signs confirm (reMinSigns of 6, incl. aggressive
// buyers/sellers when reNeedFlow), enter once more with the same stop/size rules. Without confirmation: no re-entry.
// PROPOSAL B (owner 25 Oct 15:59): skip stocks that opened > 1% beyond yesterday's close IN the trade direction (gap-chasers),
// trade the top 10. Skipped gap stocks are kept in state.gapSkipped (shadow list) for the daily review.
// ENTRY BASE RULES (owner 25 Oct 15:33): a watch-list stock that breaks its level is entered only when the 6 favour signs agree
// (entryMinSigns of 6, incl. aggressive buyers/sellers when entryNeedFlow) - see smart-warn.mjs favourFor(). Otherwise wait.
// Rules (fixed, same as the research):
//  1. Opening range = 09:15:00-09:19:59. For every stock: open, high, low, last price, volume traded in those 5 minutes.
//  2. At 09:20 rank liquid stocks (median turnover >= Rs25 cr/day) by RELATIVE VOLUME = OR volume / its own average OR volume
//     (baseline file data\sip-baseline.json, last 10 days). Keep the top 10 with rvol >= 3. Direction = OR close vs open.
//  3. Entry until 10:15 when the price breaks the OR high (BUY) / OR low (SELL): fill at the offer (BUY) / bid (SELL) + 0.02% slippage.
//  4. Stop = other side of the opening range, clamped to 0.5%-1.5% of the entry (owner "do it" 23 Oct 08:49; was 2%). Top 15 (was 10). Size = Rs1,000 risk (1R).
//  5. After +1R the stop trails 1R behind the best price. Otherwise exit at 15:15. Costs 0.10628% + slippage counted.
//  6. EXIT RULE 'trailing stop + smart warning' (owner 25 Oct 14:11): when the smart warning (smart-warn.mjs) fires on a trade that
//     has been >= +1R, the trail tightens from 1R to 0.3R behind the best price. A warning before +1R = phone alert only.
//  7. (owner 25 Oct 14:43) When the trend turns back in our favour (NO warning sign on a closed 1-minute bar), a tightened trade goes
//     back to trailing 1R behind the best price. The stop NEVER moves down: the tightened stop stays as the floor until 1R behind the
//     new best is higher. Every warning is recorded in data\sip-warnings-DATE.csv for the daily review (in-loss warnings are classified
//     there: entry fault / market turned / false alarm).
//  8. (owner 25 Oct 14:55) Warning while the trade has NOT reached +1R (e.g. in loss): stop moves to 0.3R below/above the CURRENT price
//     (never down) -> if the move continues we exit with a small loss. (Claude advised 0.5R: on 22-23 Oct 0.5R = +Rs5,438, 0.3R = +Rs1,390;
//     owner chose 0.3R - each such exit is reviewed: entry fault vs sudden market turn.)
import fs from 'node:fs'
import path from 'node:path'
import { SmartWarn } from './smart-warn.mjs'
import { LateShadow } from './late-shadow.mjs'
import { FadeShadow } from './fade-shadow.mjs'
import { PreopenShadow } from './preopen-shadow.mjs'
import { BreadthShadow } from './breadth-shadow.mjs'
// 12 Dec (owner 20:14, SHADOW ONLY): rule-2 signs need each stock's industry (our own stocks = sector breadth)
let IND = null
function industry(sym, file) { if (!IND) { IND = new Map(); try { for (const l of fs.readFileSync(file, 'utf8').split(/\r?\n/).slice(1)) { const i = l.indexOf(','); if (i > 0) IND.set(l.slice(0, i).trim(), l.slice(i + 1).trim()) } } catch {} } return IND.get(sym) }

export const SIP_RULES = { orStart: 9 * 3600 + 15 * 60, orEnd: 9 * 3600 + 20 * 60, lastEntry: 10 * 3600 + 15 * 60, squareOff: 15 * 3600 + 15 * 60,
  topK: 10, maxGapWithPct: 1, minRvol: 3, minTurnoverCr: 25, stopMinPct: 0.5, stopMaxPct: 1.5, riskRs: 1000, smartExit: true, warnTightR: 0.3, lossTightR: 0.3, entryBase: false, entryMinSigns: 3, entryNeedFlow: true, reentries: 1, reNoAgainstMkt: true /* owner 2 Dec 23:43 'make this rule'; undo = false */, reMinSigns: 3, reNeedFlow: false, reNeedVolume: true, circuitSafety: true, minCircuitRoomPct: 2, qualitySize: true, slipPct: 0.02, costPct: 0.10628, baselineDays: 10, lateStartSec: 20, lateShadow: true, fadeShadow: false, preopenShadow: true, withBreadth: true, breadthBuyMin: 40, breadthSellMax: 60, /* RULE C live from 21 Dec */
  fastDropR: 0.5, fastSec: 60, stallMin: 10, stallBest: 0.5, // X3g FAST DROP + X3h STALL (owner 'do it' 27 Oct 16:43)
  protectAt: 0, protectFrac: 0.5, // P8 PROFIT PROTECT (owner 'do it' 5 Nov 21:57) - OFF from 14 Dec (owner 12 Dec 23:23 'use what u suggested as live rule'); undo = protectAt 0.8
  // 12 Dec 23:23 OWNER - NEW EXIT (live paper from 14 Dec): no profit lock at +0.8R; warnings tighten only while in loss; at +1R stop to entry (+costs);
  // from +1.5R stop 1R behind the best, 0.7R behind from +2R, 0.5R behind from +3R. 20 tick days: +25,477 vs +8,415 (old exits), losing days 8 vs 9.
  // UNDO = protectAt 0.8, beAt 0, warnLossOnly false, noProfitTight false, trailStart 1, trailSteps [] (or restore sip-engine-before-step.mjs)
  beAt: 1, warnLossOnly: true, noProfitTight: true, trailStart: 1.5, trailSteps: [[2, 0.7], [3, 0.5]],
  trapPct: 0.2, trapMode: 'skip', trapSide: 'BOTH', qsBigRvol: 10, officialOpen: true } // ENTRY RULES FROZEN (OWNER 18 Nov 10:48 'this are the best rules for entry dnt change' + 10:49 trap 'Back to 0.2%' from 19 Nov). Was for 18 Nov only: TRAP 0.2 -> 2 (OWNER 18 Nov 08:04-08:06 'change the base rule for today': skip a side only if Nifty moved >= 2% our way 09:15-09:20; 1% our way = enter). Undo: trapPct 0.2 // BASE RULES LIVE (owner 10 Nov 00:40 'remove v9 that 2 filters I want trade all days for paper trade'): V9's 2 filters removed - minRvol 10->3 (stocks in play low bar), breadth 60/40 -> 0/100 (breadth still recorded, never blocks). Undo = V9: minRvol 10, breadthBuyMin 60, breadthSellMax 40 // V9 (Claude, rule 0e, 9 Nov 01:55 IST): minRvol 3->10 + breadth 45/55->60/40. Replay 2026 (209d): -41,566/90 losing days -> +11,315/16; 2025 unseen (247d): -24,230/111 -> +850/34. Undo: minRvol 3, breadthBuyMin 45, breadthSellMax 55 // DON'T CHASE + 1.5x ONLY AT >=10x VOLUME (owner 'Do it' 8 Nov 23:45): 2026 replay 209 days -61,706 -> -41,566, losing days 125 -> 90 // P8 PROFIT PROTECT (owner 'do it' 5 Nov 21:57): at +0.8R stop locks half the best profit until +1R. Ticks 22-30 Oct: +10,165 vs +8,719, losing days 2 vs 5

const istSec = (ms) => { const d = new Date(ms + 330 * 60_000); return d.getUTCHours() * 3600 + d.getUTCMinutes() * 60 + d.getUTCSeconds() }
const istDay = (ms) => new Date(ms + 330 * 60_000).toISOString().slice(0, 10)
const istClock = (ms) => new Date(ms + 330 * 60_000).toISOString().slice(11, 19)
const istHM = (ms) => new Date(ms + 330 * 60_000).toISOString().slice(11, 16)
const mean = (a) => a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0
const median = (a) => { if (!a.length) return 0; const s = [...a].sort((x, y) => x - y); return s[Math.floor(s.length / 2)] }

export class SipEngine {
  constructor({ dataDir, rules = SIP_RULES, baseline = null, day = null }) {
    this.r = rules; this.dataDir = dataDir; this.day = day
    this.baseline = baseline ?? SipEngine.loadBaseline(dataDir)
    this.or = new Map()        // sym -> { open, high, low, last, v0, v1 }
    this.cum = new Map()       // sym -> latest cumulative volume and price (for the nightly baseline update)
    this.picks = null          // [{ sym, dir, rvol, high, low }]
    this.trades = new Map()    // sym -> trade
    this.closed = []
    this.firstTickSec = null
    this.status = 'waiting'
    this.sw = new SmartWarn()
    this.bookNow = new Map()
    this.ckt = new Map() // circuit limits from the feed (25 Oct)
    this.bUp = new Map(); this.bN = 0; this.bCount = 0; this.liqCache = new Map() // live market breadth (rule E6, 27 Oct)
    this.pendingNotes = []
  }
  static loadBaseline(dataDir) {
    try { return JSON.parse(fs.readFileSync(path.join(dataDir, 'sip-baseline.json'), 'utf8')) } catch { return { first5: {}, turnover: {}, days: [] } }
  }
  stateFile() { return path.join(this.dataDir, `sip-state-${this.day}.json`) }
  save() {
    try { fs.writeFileSync(this.stateFile(), JSON.stringify({ picks: this.picks, gapSkipped: this.gapSkipped ?? [], prevCloseSource: this.pcSrc ?? null, trades: [...this.trades.values()], closed: this.closed, status: this.status, or: [...this.or], skipLog: this.skipLog ?? [] })) } catch {}
  }
  restore() { // after a restart in the middle of the day: keep the picks and open trades
    try {
      const s = JSON.parse(fs.readFileSync(this.stateFile(), 'utf8'))
      this.picks = s.picks; this.closed = s.closed ?? []; this.status = s.status ?? 'waiting'
      for (const t of s.trades ?? []) this.trades.set(t.sym, t)
      for (const [k, v] of s.or ?? []) this.or.set(k, v)
      if (this.picks) this.firstTickSec = this.r.orStart
      this.seedBreadth()
      return true
    } catch { return false }
  }

  // tick: { price, bid, ask, cum } ; returns events [{kind:'picks'|'entry'|'exit'|'note', ...}]
  onTick(sym, tick, ts) {
    const ev = []
    if (tick.prevClose > 0 && !this.pc?.has(sym)) (this.pc ??= new Map()).set(sym, tick.prevClose) // 6 Nov fix: backup if the pre-open was missed
    if (!this.day) { this.day = istDay(ts); this.restore() }
    if (this.r.lateShadow && this.shadow === undefined) { try { this.shadow = new LateShadow({ dataDir: this.dataDir, sw: this.sw, baseline: this.baseline, day: this.day }) } catch { this.shadow = null } }
    this.makePre()
    // R3 + S1 shadows DISCARDED by the owner 12 Nov 14:00 ('discard S1 and R3 entry rules, immediate effect'): fadeShadow false. Code kept, switched off.
    if (this.r.fadeShadow && this.fade === undefined) { try { this.fade = new FadeShadow({ dataDir: this.dataDir, day: this.day, baseline: this.baseline }) } catch { this.fade = null } } // SHADOW R3 (10 Nov, step 2): virtual trades only
    const sec = istSec(ts), p = tick.price
    if (!(p > 0)) return ev
    if (this.r.proveRs != null || this.r.noChase || this.r.breadthRise || this.r.brChg || this.r.exBr || this.r.exc) { (this.lastPx ??= new Map()).set(sym, p); if (this.bSeeded || this.r.brChg || this.r.exBr || this.r.exc) { const b = this.breadth(); if (b != null) (this.bHist ??= new Map()).set(istHM(ts), b) } } // TEST 1 Nov (off)
    if (Number.isFinite(tick.cum)) this.cum.set(sym, { cum: tick.cum, price: p })
    if (this.r.mxLog) { // TEST 19 Dec: stock-state tracking for the market-exit factor study
      const z = (this.zs ??= new Map()); let o = z.get(sym); if (!o) { o = { pv: 0, v: 0, lc: null, hi: p, lo: p, cm: new Map() }; z.set(sym, o) }
      if (Number.isFinite(tick.cum)) { if (o.lc != null && tick.cum > o.lc) { const dv = tick.cum - o.lc; o.pv += p * dv; o.v += dv } o.lc = tick.cum; o.cm.set(Math.floor(sec / 60), tick.cum); if (o.c915 == null && sec >= 9 * 3600 + 15 * 60) { o.c915 = tick.cum; o.m915 = Math.floor(sec / 60) } }
      o.hi = Math.max(o.hi, p); o.lo = Math.min(o.lo, p); o.last = p; if (o.first == null && sec >= 9 * 3600 + 15 * 60) o.first = p
      if (Number.isFinite(tick.totBuy) && Number.isFinite(tick.totSell)) { o.tb = tick.totBuy; o.ts = tick.totSell }
    }
    if (sym === 'NIFTY500') this.n500 = p
    if ((this.r.r2Signs || this.r.p8Probe) && sec >= 9 * 3600 + 15 * 60) { (this.sOpen ??= new Map()); if (!this.sOpen.has(sym)) this.sOpen.set(sym, p); (this.sLast ??= new Map()).set(sym, p) }
    if (sym === 'NIFTY' && p > 0) this.niftyPx = p // re-entry vs market rule (2 Dec): latest Nifty price, index ticks carry no volume
    if (this.r.officialOpen && sec >= 9 * 3600 + 8 * 60 && sec < this.r.orStart) (this.preOpenPx ??= new Map()).set(sym, p) // LIVE 10 Nov (owner 10:22 'go to basics and decide'): open = last pre-open price = NSE official open (99% equal on 9 Nov) - same open as history, so live = replay. Undo: officialOpen false
    if (sec >= this.r.orStart && sec < this.r.orEnd) {
      if (this.firstTickSec === null) this.firstTickSec = sec
      let o = this.or.get(sym)
      if (!o) { const op = this.r.officialOpen ? (this.preOpenPx?.get(sym) ?? p) : p; o = { open: op, high: Math.max(op, p), low: Math.min(op, p), last: p, v0: Number.isFinite(tick.cum) ? tick.cum : null, v1: null }; this.or.set(sym, o) }
      o.high = Math.max(o.high, p); o.low = Math.min(o.low, p); o.last = p; o.ticks = (o.ticks ?? 0) + 1
      if (Number.isFinite(tick.cum)) { if (o.v0 === null) o.v0 = tick.cum; o.v1 = tick.cum }
      if (this.r.smartExit || this.r.entryBase) { this.sw.onTick(sym, istHM(ts), p, tick.cum); if (tick.totBuy > 0 && tick.totSell > 0) { this.bookNow.set(sym, tick.totBuy / tick.totSell); this.sw.st(sym).book = tick.totBuy / tick.totSell } }
      this.preTick(sym, tick, ts, sec, ev)
      return ev
    }
    ev.push(...this.onTimer(ts))
    if (this.fade) { try { this.fade.onTick(sym, p, ts, sec) } catch { this.fade = null } }
    const t = this.trades.get(sym)
    if (tick.totBuy > 0 && tick.totSell > 0) this.bookNow.set(sym, tick.totBuy / tick.totSell)
    if (tick.upCkt > 0 || tick.loCkt > 0) this.ckt.set(sym, { up: tick.upCkt, lo: tick.loCkt })
    if (this.r.withBreadth) this.updBreadth(sym, p)
    if (this.r.m6) { const b = this.breadth(); if (b != null && sec >= 9 * 3600 + 15 * 60) { // TEST 19 Dec A (owner 20:17-20:21): fall/rise of >= 5 pts within 6 min of its start; decide at the end of minute 6
      const h = (this.m6h ??= []); if (!h.length || sec > h[h.length - 1][0]) h.push([sec, b]); else h[h.length - 1][1] = b; while (h.length && h[0][0] < sec - 360) h.shift()
      if (!this.m6ev) { let mx = h[0], mn = h[0]; for (const x of h) { if (x[1] > mx[1]) mx = x; if (x[1] < mn[1]) mn = x }
        if (mx[1] - b >= 5) this.m6ev = { dir: -1, start: mx[0], ref: mx[1] }; else if (b - mn[1] >= 5) this.m6ev = { dir: 1, start: mn[0], ref: mn[1] } }
      else if (sec >= this.m6ev.start + 360) { const e = this.m6ev; this.m6ev = null
        const still = e.dir < 0 ? e.ref - b >= 5 : b - e.ref >= 5
        if (still) for (const t of this.trades.values()) { if (t.exit || t.m6Exit) continue; const tg = t.dir === 'BUY' ? 1 : -1; if (tg !== -e.dir) continue
          const ph = t.ph ?? []; let p0 = null, pn = t.lastPrice; for (const x of ph) { if (x[0] <= e.start) p0 = x[1] } if (p0 == null) p0 = t.entry
          const rN = pn != null ? (pn - t.entry) * tg / t.risk : 0, fall = pn != null && (pn - p0) * tg < 0
          if (this.r.m6 === 'A1' ? fall : rN <= -0.3) t.m6Exit = true }
        this.m6h = h.filter((x) => x[0] >= sec) } } }
    if (this.r.mtT) { const b = this.breadth(); if (b != null) { // TEST 18 Dec (owner 18:52-19:05): market turn = breadth moves mtT points from its last high/low
      const m = (this.mt ??= { st: 0, hi: b, lo: b }); if (m.st >= 0) m.hi = Math.max(m.hi, b); if (m.st <= 0) m.lo = Math.min(m.lo, b)
      if (m.st >= 0 && m.hi - b >= this.r.mtT) { m.st = -1; m.lo = b } else if (m.st <= 0 && b - m.lo >= this.r.mtT) { m.st = 1; m.hi = b } } }
    if (this.r.withBreadth && this.bshadow === undefined) { try { this.bshadow = new BreadthShadow({ dataDir: this.dataDir, sw: this.sw, baseline: this.baseline, day: this.day }) } catch { this.bshadow = null } }
    if (this.bshadow) { try { this.bshadow.onTick(sym, tick, ts, istHM(ts), sec >= this.r.squareOff) } catch { this.bshadow = null } }
    if (this.r.smartExit && sec < this.r.squareOff) ev.push(...this.smart(sym, tick, ts, t))
    if (t && !t.exit) { ev.push(...this.manage(t, tick, ts, sec)); while (this.pendingNotes.length) ev.push({ kind: 'note', text: this.pendingNotes.shift() }) }
    else if (this.picks && sec < this.r.lastEntry) {
      const pk = this.picks.find((x) => x.sym === sym)
      if (pk && !t && !pk.breadthSkip) ev.push(...this.tryEntry(pk, tick, ts))
      else if (pk && t && t.exit && t.best < 1 && (t.re ?? 0) < (t.reason === 'mktexit' && this.r.reMkt ? this.r.reMkt : this.r.reentries)) { // RE-ENTRY with base-sign confirmation
        const B = pk.dir === 'BUY', lvl = B ? pk.high : pk.low
        if (!t.rearmed) { if (B ? tick.price <= lvl : tick.price >= lvl) { t.rearmed = true; this.save() } }
        else if (B ? tick.price > lvl : tick.price < lvl) {
          // RE-ENTRY vs MARKET (owner 2 Dec 23:43 'make this rule'): NO re-entry in the same direction while trading AGAINST the market AND Nifty,
          // checked at the moment of the re-entry break. Nifty against = BUY with NIFTY below its 09:15 open / SELL above it. Market against = BUY with
          // breadth < 50% of liquid stocks above their open / SELL with breadth > 50%. Both must be against; if one is unknown the other decides.
          const nO = this.or.get('NIFTY')?.open, nP = this.niftyPx, brR = this.breadth()
          const nAg = nO > 0 && nP > 0 ? (B ? nP < nO : nP > nO) : null, mAg = brR != null ? (B ? brR < 50 : brR > 50) : null
          const against = !!(this.r.reNoAgainstMkt && (nAg ?? mAg) && (mAg ?? nAg))
          if (against && !t.reAgainstNote) { t.reAgainstNote = true; this.save(); ev.push({ kind: 'note', text: `RE-ENTRY SKIPPED: ${pk.dir} ${sym} broke again but trading against the market (NIFTY ${nP ?? '?'} vs open ${nO ?? '?'}, breadth ${brR ?? '?'}% up) - paper` }) }
          const f = against ? null : this.sw.favourFor(sym, pk.dir, tick.price, pk.book0, ts)
          // RE-ENTRY RULE (owner 26 Oct 18:05): sign 3 (volume burst, on time) is a MUST + at least reMinSigns of the other 5 signs
          const others = f ? f.score - (f.signs.volume ? 1 : 0) : 0
          if (f && (this.r.reNeedVolume ? f.signs.volume && others >= this.r.reMinSigns : f.score >= this.r.reMinSigns) && (!this.r.reNeedFlow || f.signs.flow)) {
            const signs = Object.keys(f.signs).filter((k) => f.signs[k])
            const e2 = this.tryEntry({ ...pk, waited: 0 }, tick, ts, true)
            if (e2[0]?.kind === 'entry') { const nt = this.trades.get(sym); nt.re = (t.re ?? 0) + 1; nt.entrySigns = signs; e2[0].reentry = true; e2[0].signs = signs; this.save(); ev.push(...e2) } else ev.push(...e2) // 17 Nov: skip events (log only) from a blocked re-entry
          }
        }
      }
    }
    this.preTick(sym, tick, ts, sec, ev)
    // SHADOW monitor for later entries (owner 25 Oct 17:19) - records virtual trades only; can never affect live trades
    if (this.shadow && sec >= this.r.lastEntry) { try { this.shadow.onTick(sym, tick, ts, istHM(ts), sec >= this.r.squareOff) } catch (e) { this.shadow = null; ev.push({ kind: 'note', text: `late-entry shadow monitor stopped (live trading unaffected): ${e.message}` }) } }
    return ev
  }
  // 6 Nov fix: previous close = Sharekhan's (pre-open / tick 'close') -> else our saved close ONLY if saved on the previous trading day -> else none (gap check off for that stock)
  prevTradingDay(day) { const d = new Date(day + 'T12:00:00Z'); do { d.setUTCDate(d.getUTCDate() - 1) } while ([0, 6].includes(d.getUTCDay())); return d.toISOString().slice(0, 10) }
  prevCloseFor(sym) {
    const sk = this.pc?.get(sym); this.pcSrc ??= { sharekhan: 0, saved: 0, none: 0 }
    if (sk > 0) { this.pcSrc.sharekhan++; return sk }
    const savedDay = this.baseline.lastCloseDay ?? this.baseline.days?.at(-1), saved = this.baseline.lastClose?.[sym]
    if (saved > 0 && savedDay && savedDay === this.prevTradingDay(this.day)) { this.pcSrc.saved++; return saved }
    this.pcSrc.none++; return null
  }
  // PRE-OPEN virtual trades (owner 25 Oct 17:57) - monitoring only, can never affect live trades
  makePre() { if (this.r.preopenShadow && this.pre === undefined && this.day) { try { this.pre = new PreopenShadow({ dataDir: this.dataDir, sw: this.sw, baseline: this.baseline, day: this.day }) } catch { this.pre = null } } }
  onPreOpen(sym, tick, ts) { // 09:00-09:15 ticks from the feed
    if (!this.day) { this.day = istDay(ts); this.restore() }
    if (tick.prevClose > 0) (this.pc ??= new Map()).set(sym, tick.prevClose) // 6 Nov fix: Sharekhan's previous close, fresh every morning
    this.makePre()
    if (this.pre) { try { this.pre.onPre(sym, tick) } catch { this.pre = null } }
  }
  preTick(sym, tick, ts, sec, ev) {
    if (!this.pre || sec < this.r.orStart) return
    try { this.pre.onTick(sym, tick, ts, istHM(ts), sec >= this.r.squareOff) } catch (e) { this.pre = null; ev.push({ kind: 'note', text: `pre-open shadow stopped (live trading unaffected): ${e.message}` }) }
  }
  // RULE E6 TRADE WITH BREADTH (owner 26 Oct 23:45 + 27 Oct): breadth = % of liquid stocks (median turnover >= Rs25 cr) trading above their
  // 09:15 open, kept live on every tick. BUY only if breadth >= breadthBuyMin (45), SELL only if <= breadthSellMax (55); 45-55 = mixed, both allowed.
  // 9 days (1-min sim): same profit (+31.8R vs +31.7R), losing trades 12 -> 6. Skipped first entries become virtual trades (breadth-shadow.mjs).
  updBreadth(sym, p) {
    const o = this.or.get(sym); if (!o || sym.startsWith('NIFTY')) return
    let liq = this.liqCache.get(sym)
    if (liq === undefined) { liq = median(this.baseline.turnover?.[sym] ?? []) >= this.r.minTurnoverCr; this.liqCache.set(sym, liq) }
    if (!liq) return
    const up = p > o.open, prev = this.bUp.get(sym)
    if (prev === undefined) { this.bN++; if (up) this.bCount++ } else if (prev !== up) this.bCount += up ? 1 : -1
    this.bUp.set(sym, up)
  }
  breadth() { return this.bN >= 50 ? +(this.bCount / this.bN * 100).toFixed(1) : null }
  seedBreadth() { if (this.r.withBreadth) { for (const [sym, o] of this.or) if (o && o.last > 0 && !this.bUp.has(sym)) this.updBreadth(sym, o.last); this.bSeeded = true } }
  // called every second by the feed (and from onTick): selection at 09:20, square-off at 15:15
  onTimer(ts) {
    const ev = [], sec = istSec(ts)
    if (!this.day) { this.day = istDay(ts); this.restore() }
    if (this.picks === null && sec >= this.r.orEnd && sec < this.r.squareOff) {
      ev.push(...this.select(ts))
      const c = this.pcSrc ?? {} // 6 Nov fix: say where the previous close came from; warn if some stocks had no correct close
      if (c.none) ev.push({ kind: 'note', text: `⚠️ PREVIOUS CLOSE: ${c.none} stocks had no correct previous-day close (Sharekhan ${c.sharekhan ?? 0}, saved ${c.saved ?? 0}) - gap check OFF for them today - stocks in play (paper)` })
    }
    if (sec >= this.r.squareOff) for (const t of this.trades.values()) if (!t.exit) ev.push(this.close(t, t.lastPrice ?? t.entry, 'squareoff', ts))
    if (sec >= this.r.squareOff && this.shadow) { try { this.shadow.closeAll(ts) } catch {} }
    if (sec >= this.r.squareOff && this.pre) { try { this.pre.closeAll(ts) } catch {} }
    if (sec >= this.r.squareOff && this.bshadow) { try { this.bshadow.closeAll(ts) } catch {} }
    if (this.dirty && ts - (this.savedAt ?? 0) >= 10_000) { this.dirty = false; this.savedAt = ts; this.save() } // trailing-stop moves saved at most every 10 s
    return ev
  }
  select(ts) {
    this.picks = []
    if (!this.r.forcePicks && (this.firstTickSec === null || this.firstTickSec > this.r.orStart + this.r.lateStartSec)) {
      this.status = 'skipped: feed started after 09:15 (no full opening range)'; this.save()
      return [{ kind: 'note', text: `SIP: no picks today - ${this.status}` }]
    }
    const cand = [], gapSkipped = []
    for (const [sym, o] of this.or) {
      const hist = this.baseline.first5?.[sym] ?? []
      const avg = mean(hist.slice(-this.r.baselineDays)), turn = median(this.baseline.turnover?.[sym] ?? [])
      if (!(avg > 0) || turn < this.r.minTurnoverCr || o.v0 === null || o.v1 === null || o.last === o.open) continue
      const rvol = (o.v1 - o.v0) / avg
      if (rvol < this.r.minRvol) continue
      const dir = o.last > o.open ? 'BUY' : 'SELL', pc = this.prevCloseFor(sym) // 6 Nov fix (owner do it): only a CORRECT previous-day close, else no gap check
      const gapWith = pc > 0 ? +(((o.open / pc - 1) * 100) * (dir === 'BUY' ? 1 : -1)).toFixed(2) : null
      const c = { sym, dir, rvol: +rvol.toFixed(1), high: o.high, low: o.low, gapWith, orTicks: o.ticks ?? 0 }
      if (this.r.maxGapWithPct != null && gapWith != null && gapWith > this.r.maxGapWithPct) { gapSkipped.push(c); continue }
      cand.push(c)
    }
    cand.sort((a, b) => b.rvol - a.rvol)
    this.gapSkipped = gapSkipped.sort((a, b) => b.rvol - a.rvol)
    this.picks = cand.slice(0, this.r.topK).map((p) => ({ ...p, book0: this.bookNow.get(p.sym) ?? null })); if (this.r.forcePicks) this.picks = this.r.forcePicks.map((p) => ({ ...p, book0: this.bookNow.get(p.sym) ?? null })); this.status = 'picked'; this.save()
    if (this.fade) { try { this.fade.onPicks([...cand, ...gapSkipped].sort((a, b) => b.rvol - a.rvol).slice(0, this.r.topK).map((c) => { const o = this.or.get(c.sym); return { sym: c.sym, rvol: c.rvol, price: o?.last, high: o?.high, low: o?.low, rng5: o?.open > 0 ? +((o.high - o.low) / o.open * 100).toFixed(2) : null } }), ts) } catch { this.fade = null } } // SHADOW R3: same picks as replay S-RAW (before the gap filter)
    if (this.r.oneSidedHalf && this.picks.length >= 3) { const nb = this.picks.filter((p) => p.dir === 'BUY').length, share = Math.max(nb, this.picks.length - nb) / this.picks.length; this.oneSided = share >= this.r.oneSidedHalf ? (nb * 2 > this.picks.length ? 'BUY' : 'SELL') : null } // TEST 31 Oct
    if (this.r.trapPct || this.r.sectorRel) { // TEST 7 Nov: market + sector move over the first 5 minutes
      const n = this.or.get('NIFTY'); let a = 0, k = 0; const sm = new Map()
      for (const [sym, o] of this.or) { if (sym.startsWith('NIFTY') || !(median(this.baseline.turnover?.[sym] ?? []) >= this.r.minTurnoverCr) || !(o.open > 0)) continue; const mv = o.last / o.open - 1; a += mv; k++
        const sec = this.r.sectorMap?.[sym]; if (sec) { const e = sm.get(sec) ?? [0, 0]; e[0] += mv; e[1]++; sm.set(sec, e) } }
      this.mktAvg = k ? a / k * 100 : null; this.mktMove = n ? (n.last / n.open - 1) * 100 : this.mktAvg
      this.sectorMove = new Map([...sm].filter(([, e]) => e[1] >= 2).map(([sec, e]) => [sec, e[0] / e[1] * 100]))
    }
    if (this.r.mktDisHalf || this.r.mktDisSkip) { // TEST 5 Nov: market direction of the first 5 minutes (NIFTY if recorded, else average of the liquid stocks)
      const n = this.or.get('NIFTY'); let mv = n ? n.last / n.open - 1 : null
      if (mv == null) { let a = 0, k = 0; for (const [sym, o] of this.or) { if (sym.startsWith('NIFTY') || !(median(this.baseline.turnover?.[sym] ?? []) >= this.r.minTurnoverCr)) continue; a += o.last / o.open - 1; k++ } mv = k ? a / k : 0 }
      this.mktDir = Math.abs(mv) * 100 >= (this.r.mktMinPct ?? 0.05) ? (mv > 0 ? 'BUY' : 'SELL') : null
    }
    this.seedBreadth() // 27 Oct fix: breadth ready at 09:20:00 (RECLTD was entered at 09:20:00 before breadth existed)
    return [{ kind: 'picks', picks: this.picks, ts }]
  }
  // SKIP LOG (17 Nov, record only): the first time a picked stock is beyond its level but NOT entered, say why (once per stock + reason).
  // Changes no decision: returns [] exactly like before, plus one 'skip' event that the feed writes to its log (no phone alert).
  skipEv(pk, ts, why) {
    pk.skipWhy = pk.skipWhy ?? {}
    if (pk.skipWhy[why]) return []
    pk.skipWhy[why] = istHM(ts); this.skipLog = this.skipLog ?? []; this.skipLog.push({ sym: pk.sym, dir: pk.dir, why, at: istHM(ts) }); this.save()
    return [{ kind: 'skip', sym: pk.sym, dir: pk.dir, why, ts }]
  }
  tryEntry(pk, tick, ts, confirmed = false) {
    const B = pk.dir === 'BUY', sg = B ? 1 : -1, lvl = B ? pk.high : pk.low
    // TEST 8 Nov (Version 1 goal: no losing day) - day-level safety, all OFF unless set. dayNet = closed trades today (Rs)
    const dayNet = this.closed.reduce((a, t) => a + (t.netRs ?? 0), 0)
    if (this.r.dayLossStop && dayNet <= -this.r.dayLossStop) return []
    if (this.r.dayProfitStop && dayNet >= this.r.dayProfitStop) return []
    if (this.r.maxDayTrades && this.closed.length + this.trades.size >= this.r.maxDayTrades) return []
    if (this.r.maxDayLosers && this.closed.filter((t) => t.netRs < 0).length >= this.r.maxDayLosers) return []
    if (B ? tick.price <= lvl : tick.price >= lvl) { pk.brokeAt = null; return [] }  // strictly beyond the range
    // ENTRY TESTS 28 Oct (owner: entry looks weak / false breakouts at 09:20) - all OFF unless set
    if (!confirmed) {
      if (this.r.minRvolEntry && pk.rvol < this.r.minRvolEntry) return []
      if (this.r.minRangePct && (pk.high - pk.low) / pk.low * 100 < this.r.minRangePct) return []
      if (this.r.maxRangePct && (pk.high - pk.low) / pk.low * 100 > this.r.maxRangePct) return [] // TEST 5 Nov (off): skip very wide opening ranges
      if (this.r.minOrTicks && (pk.orTicks ?? 999) < this.r.minOrTicks) return []
      if (this.r.startAfterSec && istSec(ts) < this.r.startAfterSec) return []
      if (this.r.confirmSec) { if (!pk.brokeAt) { pk.brokeAt = ts; return [] } if (ts - pk.brokeAt < this.r.confirmSec * 1000) return [] }
      if (this.r.retestPct) {
        const band = lvl * this.r.retestPct / 100
        if (!pk.ranAway) { if ((tick.price - lvl) * sg > band) pk.ranAway = true; return [] }
        if ((tick.price - lvl) * sg > band) return []   // wait for the pull-back to the level
      }
    }
    if (this.r.entryBase && !confirmed) { // BASE RULES (owner 25 Oct): enter only if the favour signs agree; otherwise wait (price must still be beyond the level)
      const f = this.sw.favourFor(pk.sym, pk.dir, tick.price, pk.book0, ts)
      if (!f || f.score < this.r.entryMinSigns || (this.r.entryNeedFlow && !f.signs.flow)) { pk.waited = (pk.waited ?? 0) + 1; return this.skipEv(pk, ts, !f ? 'waiting: entry signs not ready yet' : f.score < this.r.entryMinSigns ? `waiting: only ${f.score} of ${this.r.entryMinSigns} entry signs` : 'waiting: no buyer/seller flow our way') }
      pk.entrySigns = Object.keys(f.signs).filter((k) => f.signs[k])
    }
    const quote = B ? (tick.ask > 0 ? tick.ask : tick.price) : (tick.bid > 0 ? tick.bid : tick.price)
    if (this.r.circuitSafety) { // CIRCUIT SAFETY (expert audit, proposal): skip if the circuit limit in our direction is too close (no room to profit / frozen exit)
      const c = this.ckt.get(pk.sym), lim = c ? (B ? c.up : c.lo) : 0
      if (lim > 0 && Math.abs(lim - quote) / quote * 100 < this.r.minCircuitRoomPct) { pk.circuitSkip = true; return this.skipEv(pk, ts, `circuit limit within ${this.r.minCircuitRoomPct}%`) }
    }
    const br = this.breadth()
    if (this.r.withBreadth && !this.bSeeded) return [] // 27 Oct fix: breadth not seeded yet -> wait, never enter blind
    // TEST 1 Nov (owner: enter only when the stock AND the market prove it) - all OFF unless set. Not passing = wait (can pass later until lastEntry)
    if (!confirmed && (this.r.proveRs != null || this.r.noChase || this.r.breadthRise)) {
      const so = (s, px) => { const o = this.or.get(s); return o && px > 0 ? (px / o.open - 1) * 100 : null }
      const nif = so('NIFTY', this.lastPx?.get('NIFTY')), st = so(pk.sym, tick.price)
      if (this.r.proveRs != null && (nif == null || st == null || (st - nif) * sg < this.r.proveRs)) return []
      if (this.r.noChase && nif != null && nif * sg >= this.r.noChase) return []
      if (this.r.breadthRise) {
        const m = istHM(ts), [hh, mm] = m.split(':').map(Number), t5 = hh * 60 + mm - 5, k5 = `${String(Math.floor(t5 / 60)).padStart(2, '0')}:${String(t5 % 60).padStart(2, '0')}`
        const b5 = this.bHist?.get(k5) ?? 50, ch = br != null && b5 != null ? br - b5 : null
        if (br == null || ch == null) return []
        if (B ? !(br >= this.r.breadthRise && ch > 0) : !(br <= 100 - this.r.breadthRise && ch < 0)) return []
      }
    }
    if (this.r.brChg) { // TEST 18 Dec (owner M3): breadth now vs L min ago must move our way (BUY up, SELL down); not passing = wait until lastEntry
      const m = istHM(ts), [hh, mm] = m.split(':').map(Number), tL = hh * 60 + mm - this.r.brChg, kL = `${String(Math.floor(tL / 60)).padStart(2, '0')}:${String(tL % 60).padStart(2, '0')}`
      let bL = this.bHist?.get(kL); if (bL == null && this.bHist?.size) bL = this.bHist.values().next().value
      const ch = br != null && bL != null ? br - bL : null
      if (ch == null || (B ? !(ch > 0) : !(ch < 0))) return []
    }
    const againstBreadth = this.r.withBreadth && br != null && (B ? br < this.r.breadthBuyMin : br > this.r.breadthSellMax)
    const entry = +(quote * (1 + sg * this.r.slipPct / 100)).toFixed(2)
    const opp = this.r.stopMid ? (pk.high + pk.low) / 2 : (B ? pk.low : pk.high) // TEST 5 Nov (off): stop at the middle of the opening range
    const riskPct = Math.min(Math.max(Math.abs(entry - opp) / entry * 100, this.r.stopMinPct), this.r.stopMaxPct)
    const risk = entry * riskPct / 100
    // SIZE BY QUALITY (owner 25 Oct "do it"): 1.5x risk for the strongest setup (gapped AGAINST us, then turned on >= 5x volume),
    // 0.5x for the weakest kept setup (gapped 0-1% our way), 1x otherwise. 9 days: +Rs39,900 vs +Rs31,700, worst day -600 vs -1,200.
    const mult = !this.r.qualitySize || pk.gapWith == null ? 1 : (pk.gapWith < 0 && pk.rvol >= (this.r.qsBigRvol ?? 5) && pk.gapWith >= -(this.r.qsBigMaxGap ?? 99) ? (this.r.qsBig ?? 1.5) : (pk.gapWith > 0 ? (this.r.qsSmall ?? 0.5) : 1)) // TEST 8 Nov: qsBig/qsSmall/qsBigRvol/qsBigMaxGap (defaults = live)
    if (this.r.skipDir && pk.dir === this.r.skipDir) return [] // TEST 31 Oct (pre-open contrarian: skip the crowd's side)
    if (this.r.prevMoveMax != null) { const pm = this.baseline.prevMove?.[pk.sym]; if (pm != null && pm * sg >= this.r.prevMoveMax) return [] } // TEST 7 Nov: skip if yesterday already moved >= X% our way
    if (this.r.buyMinRvol && B && pk.rvol < this.r.buyMinRvol) return [] // TEST 7 Nov: stricter buys
    const trapHit = this.r.trapPct && this.mktMove != null && Math.abs(this.mktMove) >= this.r.trapPct && this.mktMove * sg > 0 && ((this.r.trapSide ?? 'SELL') === 'BOTH' || (this.r.trapSide ?? 'SELL') === pk.dir) && !(this.r.trapDirExempt && br != null && (this.r.trapDirExempt === 'BOTH' || this.r.trapDirExempt === pk.dir) && (B ? br > 50 : br < 50)) /* TEST 14 Dec (owner 19:04): no trap when the market direction (breadth) agrees with our side */ // TEST 7 Nov: market already moved hard our way in the first 5 min
    if (trapHit && this.r.trapMode === 'skip') return this.skipEv(pk, ts, `trap filter: Nifty already ${this.mktMove > 0 ? '+' : ''}${this.mktMove.toFixed(2)}% our way 09:15-09:20 (limit ${this.r.trapPct}%)`)
    if (this.r.gapAgainstMax != null) { const n = this.or.get('NIFTY'), npc = this.prevCloseFor('NIFTY'); if (n?.open > 0 && npc > 0 && (n.open / npc - 1) * 100 * sg <= -this.r.gapAgainstMax) return [] } // TEST 9 Nov (track B, OFF): skip trades against a Nifty gap of >= X%
    if (this.r.sectorRel && this.sectorMove) { const sec = this.r.sectorMap?.[pk.sym] ?? this.sectorOf?.(pk.sym); const sm = sec ? this.sectorMove.get(sec) : null; if (sm != null && this.mktAvg != null && (sm - this.mktAvg) * sg < (this.r.sectorRelMin ?? 0)) return [] } // TEST 7 Nov: sector must be stronger (buy) / weaker (sell) than the market
    const mult2 = mult * (this.r.dirHalf === pk.dir ? 0.5 : 1) * (this.oneSided === pk.dir ? 0.5 : 1) // TEST 31 Oct
      * (trapHit && this.r.trapMode === 'half' ? 0.5 : 1) // TEST 7 Nov
      * (this.r.mktDisHalf && this.mktDir && this.mktDir !== pk.dir ? 0.5 : 1) * (this.r.mktDisSkip && this.mktDir && this.mktDir !== pk.dir ? 0 : 1) // TEST 5 Nov (off)
    if (mult2 === 0) return this.skipEv(pk, ts, 'size 0 (market-direction filter)')
    const riskRs = this.r.riskRs * mult2
    const qty = Math.max(1, Math.floor(riskRs * (this.r.untilProfitMult && this.closed.reduce((a, t) => a + (t.netRs ?? 0), 0) <= 0 ? this.r.untilProfitMult : 1) / risk)) // TEST 8 Nov: smaller size until the day is in profit
    // record the 6 favour signs at EVERY entry (owner 25 Oct 16:35: compare the trades that went up with the ones that went down)
    const fs6 = this.sw.favourFor(pk.sym, pk.dir, tick.price, pk.book0, ts)
    const signsAtEntry = fs6 ? Object.keys(fs6.signs).filter((k) => fs6.signs[k]) : []
    // ENTRY MONITOR (owner 26 Oct 18:05): would this entry pass the re-entry rule (sign 3 must + 3 of the other 5)? recorded only, not used
    const reRuleOk = !!(fs6 && fs6.signs.volume && fs6.score - 1 >= this.r.reMinSigns)
    const t = { sym: pk.sym, dir: pk.dir, rvol: pk.rvol, gapWith: pk.gapWith ?? null, riskRs, sizeMult: mult, signsAtEntry, reRuleOk, slowVolume: fs6 ? fs6.slowVolume : null, entrySigns: pk.entrySigns ?? null, waitedTicks: pk.waited ?? 0, bookAtEntry: this.bookNow.get(pk.sym) ?? null, entry, stop: +(entry - sg * risk).toFixed(2), stop0: +(entry - sg * risk).toFixed(2), risk, riskPct: +riskPct.toFixed(2), qty, best: 0, inTs: ts, lastPrice: tick.price }
    t.breadth = br
    t.weak = br != null && (B ? br < 40 : br > 60) // TEST 19 Dec B: entered strongly against the market
    let agB = againstBreadth
    if (agB && !confirmed && this.r.exc) { // TEST 19 Dec (owner 22:38): exceptions that let a strong stock in against the market
      const nO = this.or.get('NIFTY500')?.open, nP = this.n500, n5 = nO > 0 && nP > 0 ? (nP / nO - 1) * 100 * sg : null
      const so = this.or.get(pk.sym)?.open, stM = so > 0 ? (tick.price / so - 1) * 100 * sg : null
      const m = istHM(ts), [hh, mm] = m.split(':').map(Number), tL = hh * 60 + mm - 10, kL = `${String(Math.floor(tL / 60)).padStart(2, '0')}:${String(tL % 60).padStart(2, '0')}`
      let b10 = this.bHist?.get(kL); if (b10 == null && this.bHist?.size) b10 = this.bHist.values().next().value
      const ok = { E1: br != null && b10 != null && (br - b10) * sg > 0, E2: n5 != null && n5 >= 0, E3: pk.gapWith != null && pk.gapWith < 0,
        E4: tick.totBuy > 0 && tick.totSell > 0 && (B ? tick.totBuy / tick.totSell : tick.totSell / tick.totBuy) >= 1.5, E5: stM != null && n5 != null && stM > 0 && stM >= 2 * Math.abs(n5) }[this.r.exc]
      if (ok) agB = false
    }
    if (agB && !confirmed && this.r.c2Max != null) { pk.c2wait = true; return [] } // C2: wait for the market (pick stays until lastEntry)
    if (!agB && !confirmed && this.r.c2Max != null && pk.c2wait && (quote - lvl) * sg / lvl * 100 > this.r.c2Max) return [] // C2: too far past the break level
    if (agB) { // E6: not taken. First entry -> virtual trade for the monitoring list; re-entry attempt -> simply not taken now
      if (!confirmed) { pk.breadthSkip = true; try { this.bshadow?.add(t, br, ts) } catch {} this.save(); return [{ kind: 'note', text: `SIP: ${pk.dir} ${pk.sym} broke its level but NOT taken - against market breadth (${br}% of stocks up; rule: buy only >= ${this.r.breadthBuyMin}%, sell only <= ${this.r.breadthSellMax}%). Recorded as virtual trade.` }] }
      return []
    }
    this.trades.set(pk.sym, t); this.save()
    return [{ kind: 'entry', trade: t, ts }]
  }
  // smart warning on 1-minute bars (all stocks, so VWAP is the day's VWAP); on a closed bar of an open trade, evaluate
  smart(sym, tick, ts, t) {
    const m = istHM(ts)
    const closed = this.sw.onTick(sym, m, tick.price, tick.cum)
    const bk = this.bookNow.get(sym); if (bk) this.sw.st(sym).book = bk
    if (!closed || !t || t.exit) return []
    const ev = []
    if (t.tight) { // rule 7: trend back in our favour -> trail 1R again (stop stays where it is)
      const x = this.sw.signsFor({ sym, dir: t.dir, entry: t.entry, risk: t.risk, inMin: istHM(t.inTs), bookAtEntry: t.bookAtEntry ?? null })
      if (x && x.score === 0) { t.tight = false; this.save(); ev.push({ kind: 'untight', trade: t, ts }) }
    }
    const inMin = istHM(t.inTs)
    if (m <= inMin) return ev
    { // EXIT TESTS 27 Oct (off unless set): stall = no progress after stallMin minutes while in loss; absorb = heavy volume bar with no progress our way
      const sg = t.dir === 'BUY' ? 1 : -1, x = this.sw.sym.get(sym), last = x?.bars.at(-1), R = (tick.price - t.entry) * sg / t.risk
      const mins = (h) => +h.slice(0, 2) * 60 + +h.slice(3, 5)
      let cut = false
      if (this.r.stallMin && mins(m) - mins(inMin) >= this.r.stallMin && t.best < (this.r.stallBest ?? 0.5) && R < 0) cut = true
      if (cut && this.r.stallWarnBoth) { t.stallSeen = true; if (!t.warnLoss) cut = false } // 12 Dec owner test: stall acts only if a loss-warning was also seen
      if (this.r.absorbX && last && R < 0.3) {
        const pool = x.bars.filter((b) => b.m >= '09:20' && b.m < last.m).map((b) => b.v).sort((a, b) => a - b), normal = pool.length ? pool[Math.floor(pool.length / 2)] : 0
        if (normal > 0 && last.v >= this.r.absorbX * normal && (last.c - last.o) * sg <= 0 && last.m > inMin) cut = true
      }
      if (cut) { const ns = +(tick.price - sg * this.r.lossTightR * t.risk).toFixed(2); if ((ns - t.stop) * sg > 0) { const first = !t.testCut; t.stop = ns; t.testCut = true; this.save(); if (first) ev.push({ kind: 'note', text: `⚠️ STALL: ${t.dir} ${sym} no progress for ${this.r.stallMin} min and in loss - stop moved to ₹${ns} (0.3R from price) - stocks in play (paper)` }) } }
    }
    const w = this.sw.evaluate({ sym, dir: t.dir, entry: t.entry, risk: t.risk, inMin, bookAtEntry: t.bookAtEntry ?? null }, m)
    if (!w) return ev
    let tightened = false
    if (t.best < 1 && (w.price - t.entry) * (t.dir === 'BUY' ? 1 : -1) < 0) t.warnLoss = true // 12 Dec test flag
    if (t.best < 1 && !t.exit && (tick.price - t.entry) * (t.dir === 'BUY' ? 1 : -1) < 0) { // 13 Dec owner tests
      if (this.r.warnExit || (this.r.weakTight && t.weak)) { const B = t.dir === 'BUY', q = B ? (tick.bid > 0 ? Math.min(tick.bid, tick.price) : tick.price) : (tick.ask > 0 ? Math.max(tick.ask, tick.price) : tick.price); return [...ev, this.close(t, q, 'warnexit', ts)] }
      if (this.r.warnBeExit) t.beExit = true
    }
    if (t.best < 1 && this.r.lossTightR && !this.r.warnNoTight && !(this.r.stallWarnBoth && !t.stallSeen) && (!this.r.warnLossOnly || (w.price - t.entry) * (t.dir === 'BUY' ? 1 : -1) < 0)) { // rule 8: warning before +1R -> stop 0.3R from the current price (never down)
      const sg = t.dir === 'BUY' ? 1 : -1
      const ns = +(w.price - sg * this.r.lossTightR * t.risk).toFixed(2)
      if ((ns - t.stop) * sg > 0) { t.stop = ns; tightened = true; this.save() }
    }
    if (t.best >= 1 && !this.r.noProfitTight) {
      const sg = t.dir === 'BUY' ? 1 : -1
      t.tight = true
      const ns = +(t.entry + sg * (t.best - this.r.warnTightR) * t.risk).toFixed(2)
      if ((ns - t.stop) * sg > 0) { t.stop = ns; tightened = true }
      this.save()
    }
    this.logWarn(t, w, tightened)
    return [...ev, { kind: 'warn', trade: t, w, tightened, ts }]
  }
  logWarn(t, w, tightened) {
    try {
      const f = path.join(this.dataDir, `sip-warnings-${this.day}.csv`)
      const head = fs.existsSync(f) ? '' : 'day,minute,symbol,dir,price,R,best,mode,score,signs,action\n'
      fs.appendFileSync(f, head + [this.day, w.minute, t.sym, t.dir, w.price, w.R, w.best, w.mode, w.score, w.signs.join('+'), tightened ? (t.best >= 1 ? 'stop tightened 0.3R behind best' : (w.R < 0 ? 'IN LOSS: stop 0.3R from price' : 'early: stop 0.3R from price')) : 'no change'].join(',') + '\n')
    } catch {}
  }
  // 12 Dec SHADOW (owner): sector breadth = % of OUR stocks in the same industry above their first price after 09:15 (self excluded)
  secBreadth(sym) {
    if (!this.sOpen) return null
    const g = industry(sym, this.r.indFile); if (!g) return null
    let n = 0, up = 0; for (const [s, o] of this.sOpen) { if (s === sym || industry(s, this.r.indFile) !== g) continue; n++; if (this.sLast.get(s) > o) up++ }
    return n >= 2 ? up / n * 100 : null
  }
  allBreadth() { if (!this.sLast) return null; let n = 0, up = 0; for (const [s, o] of this.sOpen) { if (s.startsWith('NIFTY') || s === 'INDIAVIX') continue; n++; if (this.sLast.get(s) > o) up++ } return n >= 50 ? up / n * 100 : null }
  p8Factors(t, ts, sg) { // all measured over the last 60 s; positive = AGAINST our trade
    const w = t.vw ?? []; if (w.length < 2) return {}
    const now = w[w.length - 1], at = (sec) => { let x = null; for (const r of w) { if (r[0] <= ts - sec * 1000) x = r; else break } return x }
    const a60 = at(60) ?? w[0], a360 = at(360) ?? w[0]
    const f = {}
    if (Number.isFinite(now[1]) && Number.isFinite(a60[1]) && Number.isFinite(a360[1]) && a60[0] > a360[0]) { const mins = Math.max((a60[0] - a360[0]) / 60000, 0.5); const base = (a60[1] - a360[1]) / mins; if (base > 0) f.volX = +((now[1] - a60[1]) / base).toFixed(2) }
    const ratio = (r) => (r && r[2] > 0 && r[3] > 0) ? (sg > 0 ? r[3] / r[2] : r[2] / r[3]) : null
    const r0 = ratio(a60), r1 = ratio(now); if (r0 != null && r1 != null) { f.book = +r1.toFixed(2); f.dBook = +(r1 - r0).toFixed(2) }
    if (a60[4] != null && now[4] != null) f.dSec = +((a60[4] - now[4]) * sg).toFixed(1)
    if (a60[5] != null && now[5] != null) f.dBr = +((a60[5] - now[5]) * sg).toFixed(1)
    if (a60[6] && now[6]) f.dN500 = +((a60[6] / now[6] - 1) * 100 * sg).toFixed(3)
    if (a60[8] > 0 && now[8] >= 0) f.topX = +(now[8] / a60[8]).toFixed(2)
    return f
  }
  // rule-2 signs: volume >= 1.5x its last 5 min -> 'hold'; (volume < 1x AND sellers/buyers ratio up >= 0.2) OR sector breadth down >= 20 pts in 60 s -> 'exit'; else 'now'
  r2Decide(t, ts, sg) {
    const w = t.vw ?? []; if (w.length < 2) return 'now'
    const now = w[w.length - 1], at = (sec) => { let x = null; for (const r of w) { if (r[0] <= ts - sec * 1000) x = r; else break } return x }
    const a60 = at(60), a360 = at(360) ?? w[0]
    let volX = null
    if (a60 && Number.isFinite(now[1]) && Number.isFinite(a60[1]) && Number.isFinite(a360?.[1]) && a60[0] > a360[0]) { const mins = Math.max((a60[0] - a360[0]) / 60000, 0.5); const base = (a60[1] - a360[1]) / mins; if (base > 0) volX = (now[1] - a60[1]) / base }
    const ratio = (r) => (r && r[2] > 0 && r[3] > 0) ? (sg > 0 ? r[3] / r[2] : r[2] / r[3]) : null
    const r0 = ratio(a60), r1 = ratio(now), dR = (r0 != null && r1 != null) ? r1 - r0 : null
    const sb0 = a60?.[4], sb1 = now[4], dS = (sb0 != null && sb1 != null) ? (sb1 - sb0) * sg : null
    t.r2info = { volX, dR, dS }
    if (volX != null && volX >= 1.5) return 'hold'
    if ((volX != null && volX < 1 && dR != null && dR >= 0.2) || (dS != null && dS <= -20)) return 'exit'
    return 'now'
  }
  manage(t, tick, ts, sec) {
    const B = t.dir === 'BUY', sg = B ? 1 : -1, p = tick.price
    t.lastPrice = p
    if (sec >= this.r.squareOff) return [this.close(t, B ? (tick.bid > 0 ? tick.bid : p) : (tick.ask > 0 ? tick.ask : p), 'squareoff', ts)]
    if (B ? p <= t.stop : p >= t.stop) {
      const q = B ? (tick.bid > 0 ? Math.min(tick.bid, p) : p) : (tick.ask > 0 ? Math.max(tick.ask, p) : p)
      return [this.close(t, q, t.best >= 1 ? 'trail' : 'stop', ts)]
    }
    const r = (p - t.entry) * sg / t.risk
    if (this.r.weakTight && t.weak && r <= -0.3) { const q = B ? (tick.bid > 0 ? Math.min(tick.bid, p) : p) : (tick.ask > 0 ? Math.max(tick.ask, p) : p); return [this.close(t, q, 'weakcut', ts)] }
    if (this.r.m6) { (t.ph ??= []).push([sec, p]); if (t.ph.length > 4000) t.ph.splice(0, 2000)
      if (t.m6Exit) { const q = B ? (tick.bid > 0 ? Math.min(tick.bid, p) : p) : (tick.ask > 0 ? Math.max(tick.ask, p) : p); return [this.close(t, q, 'mkt6', ts)] } }
    if (this.r.mtT && (this.mt?.st ?? 0) === -sg && sec >= (this.r.mtFrom ?? 0)) { // market going against the trade + stock going against it -> exit at once
      const mk = Math.floor(sec / 60); (t.mLow ??= new Map()); const cur = t.mLow.get(mk); t.mLow.set(mk, cur == null ? p : (B ? Math.min(cur, p) : Math.max(cur, p)))
      let hit = false
      if (this.r.mtR != null) hit = r <= -this.r.mtR
      else { const prev = [...t.mLow.entries()].filter(([k]) => k < mk && k >= mk - 5).map(([, v]) => v); if (prev.length) hit = B ? p < Math.min(...prev) : p > Math.max(...prev) }
      if (hit) { const q = B ? (tick.bid > 0 ? Math.min(tick.bid, p) : p) : (tick.ask > 0 ? Math.max(tick.ask, p) : p)
        if (this.r.mxLog) { const o = this.zs?.get(t.sym), n5 = this.zs?.get('NIFTY500'), mk = Math.floor(sec / 60), cv = (k) => { for (let i = k; i >= k - 3; i--) if (o?.cm.has(i)) return o.cm.get(i); return null }
          const c0 = cv(mk), c5 = cv(mk - 5), c10 = cv(mk - 10), op = this.or.get(t.sym)?.open, nOp = this.or.get('NIFTY500')?.open
          ;(this.mxl ??= []).push({ sym: t.sym, dir: t.dir, inTs: t.inTs, time: istClock(ts), r: +r.toFixed(2), best: +t.best.toFixed(2), breadth: this.breadth(),
            vwapPct: o?.v ? +((p / (o.pv / o.v) - 1) * 100 * sg).toFixed(2) : null, vol5: (() => { const c3 = cv(mk - 3); if (c0 == null || c3 == null || o?.c915 == null || mk - 3 - o.m915 < 2 || c3 <= o.c915) return null; return +(((c0 - c3) / 3) / ((c3 - o.c915) / (mk - 3 - o.m915))).toFixed(2) })(),
            bs: o?.tb && o?.ts ? +(B ? o.tb / o.ts : o.ts / o.tb).toFixed(2) : null, stockPct: op ? +((p / op - 1) * 100 * sg).toFixed(2) : null,
            n500Pct: nOp && n5?.last ? +((n5.last / nOp - 1) * 100 * sg).toFixed(2) : null, fromExt: o ? +(B ? (o.hi - p) / p * 100 : (p - o.lo) / p * 100).toFixed(2) : null }) }
        return [this.close(t, q, 'mktexit', ts)] }
    } else if (this.r.mtT) { const mk = Math.floor(sec / 60); (t.mLow ??= new Map()); const cur = t.mLow.get(mk); t.mLow.set(mk, cur == null ? p : (B ? Math.min(cur, p) : Math.max(cur, p))) }
    if (this.r.exBr) { // TEST 18 Dec (owner 16:49): EXIT when breadth now vs exBr min ago moves AGAINST the trade by more than exBrPts points
      const br = this.breadth(), m = istHM(ts), [hh, mm] = m.split(':').map(Number), tL = hh * 60 + mm - this.r.exBr, kL = `${String(Math.floor(tL / 60)).padStart(2, '0')}:${String(tL % 60).padStart(2, '0')}`
      let bL = this.bHist?.get(kL); if (bL == null && this.bHist?.size) bL = this.bHist.values().next().value
      if (br != null && bL != null && (br - bL) * sg < -(this.r.exBrPts ?? 0)) { const q = B ? (tick.bid > 0 ? Math.min(tick.bid, p) : p) : (tick.ask > 0 ? Math.max(tick.ask, p) : p); return [this.close(t, q, 'brexit', ts)] }
    }
    if (this.r.warnBeExit && t.beExit && r >= 0) return [this.close(t, p, 'warnbe', ts)] // 13 Dec test: after a loss-warning, leave as soon as the price is back at entry
    if (this.r.p8Probe) { // 12 Dec owner: trade had reached +0.9R or more and now breaks back below +0.8R -> record the factors at that moment (exit price if we left now)
      if (t.best >= 0.9 && (t.prevR ?? 0) > 0.8 && r <= 0.8) {
        const q = B ? (tick.bid > 0 ? Math.min(tick.bid, p) : p) : (tick.ask > 0 ? Math.max(tick.ask, p) : p)
        ;(this.p8ev ??= []).push({ sym: t.sym, dir: t.dir, inTs: t.inTs, ts, r: +r.toFixed(2), best: +t.best.toFixed(2), quote: q, entry: t.entry, qty: t.qty, f: this.p8Factors(t, ts, sg) })
      }
      t.prevR = r
    }
    // EXIT TESTS 27 Oct (owner: exit closer to 0 loss) - all OFF unless the rule is set
    if (this.r.fastDropR) { // tick-level: price fell fastDropR R within fastSec seconds while in loss -> stop 0.3R from price
      (t.win ??= []).push([ts, p]); while (t.win.length && ts - t.win[0][0] > (this.r.fastSec ?? 60) * 1000) t.win.shift()
      const ext = sg > 0 ? Math.max(...t.win.map((x) => x[1])) : Math.min(...t.win.map((x) => x[1]))
      if (this.r.r2Signs || this.r.fastExitNow || this.r.p8Probe) { // 12 Dec SHADOW: history for the rule-2 / 0.8R signs
        (t.vw ??= []).push([ts, tick.cum, tick.totBuy, tick.totSell, this.secBreadth(t.sym), this.allBreadth(), this.n500 ?? null, B ? tick.bid : tick.ask, B ? tick.bidQty : tick.askQty]); while (t.vw.length && ts - t.vw[0][0] > 370 * 1000) t.vw.shift()
      }
      if (r < 0 && (ext - p) * sg >= this.r.fastDropR * t.risk && this.r.fastExitNow) { const q = B ? (tick.bid > 0 ? Math.min(tick.bid, p) : p) : (tick.ask > 0 ? Math.max(tick.ask, p) : p); t.fastCut = true; return [this.close(t, q, 'fastexit', ts)] }
      let r2hold = false
      if (r < 0 && (ext - p) * sg >= this.r.fastDropR * t.risk && this.r.r2Signs) {
        const act = this.r2Decide(t, ts, sg)
        if (act === 'hold') { t.r2 = 'hold'; r2hold = true }
        else if (act === 'exit') { const q = B ? (tick.bid > 0 ? Math.min(tick.bid, p) : p) : (tick.ask > 0 ? Math.max(tick.ask, p) : p); t.fastCut = true; t.r2 = 'exit'; return [this.close(t, q, 'fastsign', ts)] }
      }
      if (r < 0 && (ext - p) * sg >= this.r.fastDropR * t.risk && !r2hold) { const ns = +(p - sg * this.r.lossTightR * t.risk).toFixed(2); if ((ns - t.stop) * sg > 0) { const first = !t.fastCut; t.stop = ns; t.fastCut = true; this.save(); if (first) this.pendingNotes.push(`⚠️ FAST DROP: ${t.dir} ${t.sym} fell ${this.r.fastDropR}R within ${this.r.fastSec ?? 60}s while in loss - stop moved to ₹${ns} (0.3R from price) - stocks in play (paper)`) } }
    }
    if (this.r.beAt && r >= this.r.beAt) { const be = +(t.entry * (1 + sg * (this.r.costPct + 2 * this.r.slipPct) / 100)).toFixed(2); if ((be - t.stop) * sg > 0) t.stop = be }
    if (r > t.best) {
      t.best = r
      if (this.r.protectAt && t.best >= this.r.protectAt && t.best < 1) { // P8 LIVE 5 Nov: protect profit between +protectAt and +1R
        const keep = Math.max(this.r.protectKeepR ?? 0, (this.r.protectFrac ?? 0) * t.best)
        const ns = +(t.entry + sg * keep * t.risk).toFixed(2); if ((ns - t.stop) * sg > 0) { const first = !t.protected; t.stop = ns; t.protected = true; this.dirty = true; if (first) this.pendingNotes.push(`🔒 PROFIT PROTECT: ${t.dir} ${t.sym} reached +${this.r.protectAt}R - stop moved to ₹${ns} (keeps half the best profit) - stocks in play (paper)`) }
      }
      if (t.best >= (this.r.trailStart ?? 1)) {
        let dist = t.tight ? this.r.warnTightR : (this.r.trailDist ?? 1) // 12 Dec owner: test tighter / stepped trail gaps
        for (const [b, dd] of (this.r.trailSteps ?? [])) if (t.best >= b) dist = Math.min(dist, dd)
        const ns = +(t.entry + sg * (t.best - dist) * t.risk).toFixed(2)
        if ((ns - t.stop) * sg > 0) { t.stop = ns; this.dirty = true }
      }
    }
    return []
  }
  close(t, quote, reason, ts) {
    const sg = t.dir === 'BUY' ? 1 : -1
    const exit = +(quote * (1 - sg * this.r.slipPct / 100)).toFixed(2)
    const gross = (exit - t.entry) * sg * t.qty
    const cost = t.entry * t.qty * this.r.costPct / 100
    Object.assign(t, { exit, reason, outTs: ts, netRs: Math.round(gross - cost), R: +((gross - cost) / (t.risk * t.qty)).toFixed(2) })
    this.closed.push({ ...t }); this.save(); this.logTrade(t)
    return { kind: 'exit', trade: t, ts }
  }
  logTrade(t) {
    try {
      const f = path.join(this.dataDir, `sip-trades-${this.day}.csv`)
      const head = fs.existsSync(f) ? '' : 'day,symbol,dir,rvol,gap_with_pct,reentry,signs_at_entry,entry_time,entry,stop0,risk_pct,qty,exit_time,exit,reason,best_R,net_rs,R,tightened,sign3_burst_plus3,breadth_at_entry,early_cut\n'
      fs.appendFileSync(f, head + [this.day, t.sym, t.dir, t.rvol, t.gapWith ?? '', t.re ? 'yes' : 'no', (t.signsAtEntry ?? []).join('+'), istClock(t.inTs), t.entry, t.stop0, t.riskPct, t.qty, istClock(t.outTs), t.exit, t.reason, t.best.toFixed(2), t.netRs, t.R, t.tight ? 'yes' : 'no', t.reRuleOk ? 'yes' : 'no', t.breadth ?? '', t.fastCut ? 'fast-drop' : t.testCut ? 'stall' : ''].join(',') + '\n')
    } catch {}
  }
  summary() {
    const n = this.closed.length, net = this.closed.reduce((a, t) => a + t.netRs, 0), w = this.closed.filter((t) => t.netRs > 0).length
    let late = null, pre = null; try { late = this.shadow ? this.shadow.summary() : null } catch {}
    try { pre = this.pre ? this.pre.summary() : null } catch {}
    let bsk = null; try { bsk = this.bshadow ? this.bshadow.summary() : null } catch {}
    let fade = null; try { fade = this.fade ? this.fade.summary() : null } catch {}
    return { n, net, wins: w, picks: this.picks?.length ?? 0, status: this.status, late, pre, breadthSkipped: bsk, fade }
  }
  // after the close: add today's opening-range volume and turnover to the baseline (keeps the last 10 days)
  updateBaseline() {
    try { if (this.fade) { this.fade.closeAll((s) => this.cum.get(s)?.price, Date.now()); this.fade.endDay(this.cum) } } catch {} // SHADOW R3 daily returns
    if (!this.or.size || this.baseline.days?.includes(this.day)) return false
    const b = this.baseline; b.first5 ??= {}; b.turnover ??= {}; b.days ??= []
    for (const [sym, o] of this.or) {
      if (o.v0 !== null && o.v1 !== null && o.v1 > o.v0) (b.first5[sym] ??= []).push(o.v1 - o.v0)
      b.first5[sym] = (b.first5[sym] ?? []).slice(-this.r.baselineDays)
    }
    for (const [sym, c] of this.cum) { (b.turnover[sym] ??= []).push(+(c.cum * c.price / 1e7).toFixed(2)); b.turnover[sym] = b.turnover[sym].slice(-this.r.baselineDays) }
    b.lastClose ??= {}
    for (const [sym, c] of this.cum) b.lastClose[sym] = c.price // yesterday's close for tomorrow's gap check (Proposal B)
    b.lastCloseDay = this.day // 6 Nov fix: so a stale close is never used as 'yesterday'
    b.days.push(this.day); b.days = b.days.slice(-this.r.baselineDays); b.updated = new Date().toISOString()
    try { fs.writeFileSync(path.join(this.dataDir, 'sip-baseline.json'), JSON.stringify(b)); return true } catch { return false }
  }
}
