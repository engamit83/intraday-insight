// test-sip.mjs - offline checks of the stocks-in-play engine (synthetic ticks)
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'
import { SipEngine, SIP_RULES } from './sip-engine.mjs'
let pass = 0, fail = 0; const ok = (c, m) => { c ? pass++ : (fail++, console.log('FAIL', m)) }
const day = '2026-10-23', at = (h, m, s = 0) => Date.parse(`${day}T${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}+05:30`)
const base = { first5: { UP: [1000, 1000], DN: [1000], LOW: [1000], ILLQ: [1000], NOHIST: [] }, turnover: { UP: [100], DN: [100], LOW: [100], ILLQ: [5], NOHIST: [100] }, days: ['2026-10-22'] }
function mk() { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'sipt-')); return { dir, e: new SipEngine({ dataDir: dir, baseline: JSON.parse(JSON.stringify(base)) }) } }
function feedOR(e, sym, open, hi, lo, close, vol) {
  e.onTick(sym, { price: open, cum: 50000 }, at(9, 15, 1))
  e.onTick(sym, { price: hi, cum: 50000 + vol / 3 }, at(9, 16))
  e.onTick(sym, { price: lo, cum: 50000 + vol / 2 }, at(9, 17))
  e.onTick(sym, { price: close, cum: 50000 + vol }, at(9, 19, 50))
  // 30 Dec: a flat NIFTY too. Without it the trap filter (0.2%) takes the average of the fake stocks as "the market" and rightly skips these trades.
  if (!e.or.get('NIFTY')) e.onTick('NIFTY', { price: 24000 }, at(9, 19, 51))
}
{ // selection: rvol, direction, liquidity, history, ranking
  const { e } = mk()
  feedOR(e, 'UP', 100, 102, 99.5, 101.5, 8000)   // rvol 8, BUY
  feedOR(e, 'DN', 200, 200.5, 196, 197, 5000)   // rvol 5, SELL
  feedOR(e, 'LOW', 50, 51, 49, 50.5, 2000)      // rvol 2 -> out
  feedOR(e, 'ILLQ', 50, 51, 49, 50.5, 9000)     // turnover 5 cr -> out
  feedOR(e, 'NOHIST', 50, 51, 49, 50.5, 9000)   // no baseline -> out
  const ev = e.onTimer(at(9, 20, 0))
  const pk = ev.find((x) => x.kind === 'picks')?.picks ?? []
  ok(pk.length === 2 && pk[0].sym === 'UP' && pk[0].dir === 'BUY' && pk[1].sym === 'DN' && pk[1].dir === 'SELL', 'picks UP BUY then DN SELL only')
  ok(Math.abs(pk[0].rvol - 8) < 0.01, 'rvol computed from opening-range volume')
  // entry: no entry at the level itself, entry beyond it at the offer + slippage
  ok(e.onTick('UP', { price: 102, bid: 101.95, ask: 102.05 }, at(9, 21)).length === 0, 'no entry at exactly the OR high')
  const en = e.onTick('UP', { price: 102.1, bid: 102.05, ask: 102.15 }, at(9, 22)).find((x) => x.kind === 'entry')
  ok(en && Math.abs(en.trade.entry - 102.15 * 1.0002) < 0.011, 'BUY fills at the offer + 0.02%')
  ok(en && en.trade.riskPct === 1.5, 'stop clamped to 1.5% when the range is wider')
  ok(en && en.trade.qty === Math.floor(1000 / (en.trade.entry * 0.015)), 'size = Rs1,000 risk')
  // exit rule of 12 Dec (owner): at +1R stop to entry + costs; from +1.5R stop 1R behind the best, 0.7R from +2R, 0.5R from +3R
  const t = e.trades.get('UP'); const go = (R, mm) => { const p = t.entry + R * t.risk; e.onTick('UP', { price: p, bid: p, ask: p }, at(10, mm)); return (t.stop - t.entry) / t.risk }
  const cost = t.entry * (SIP_RULES.costPct + 2 * SIP_RULES.slipPct) / 100 / t.risk
  ok(Math.abs(go(0.9, 0) + 1) < 0.02, 'no profit lock below +1R')
  ok(Math.abs(go(1.2, 1) - cost) < 0.02, 'at +1R the stop moves to entry + costs')
  ok(Math.abs(go(1.6, 2) - 0.6) < 0.02, 'from +1.5R the stop is 1R behind the best price')
  ok(Math.abs(go(2.1, 3) - 1.4) < 0.02, 'from +2R 0.7R behind')
  ok(Math.abs(go(3.2, 4) - 2.7) < 0.02, 'from +3R 0.5R behind')
  const ex = e.onTick('UP', { price: t.stop - 0.01, bid: t.stop - 0.02, ask: t.stop }, at(10, 30)).find((x) => x.kind === 'exit')
  ok(ex && ex.trade.reason === 'trail' && ex.trade.netRs > 0, 'trail exit keeps profit')
  // SELL entry after 10:15 is not allowed
  ok(e.onTick('DN', { price: 195, bid: 194.9, ask: 195.1 }, at(10, 16)).length === 0, 'no new entry after 10:15')
}
{ // stop loss + 15:15 square-off + CSV + baseline update
  const { dir, e } = mk()
  feedOR(e, 'UP', 100, 100.6, 99.9, 100.5, 8000); feedOR(e, 'DN', 200, 200.5, 196, 197, 5000)
  e.onTimer(at(9, 20))
  const en = e.onTick('UP', { price: 100.7, bid: 100.69, ask: 100.71 }, at(9, 25)).find((x) => x.kind === 'entry')
  ok(en && en.trade.riskPct > 0.8 && en.trade.riskPct < 0.85, 'stop at the other side of the range when 0.5-2%')
  const st = e.onTick('UP', { price: 99.8, bid: 99.79, ask: 99.81 }, at(9, 40)).find((x) => x.kind === 'exit')
  ok(st && st.trade.reason === 'stop' && st.trade.R < -1 && st.trade.R > -1.4, 'stop loss about -1R after costs')
  e.onTick('DN', { price: 195.9, bid: 195.85, ask: 195.95 }, at(9, 50))
  const sq = e.onTimer(at(15, 15, 0)).find((x) => x.kind === 'exit')
  ok(sq && sq.trade.reason === 'squareoff', '15:15 square-off')
  ok(fs.readFileSync(path.join(dir, `sip-trades-${day}.csv`), 'utf8').trim().split('\n').length === 3, 'trades written to the CSV')
  ok(e.updateBaseline() && JSON.parse(fs.readFileSync(path.join(dir, 'sip-baseline.json'))).first5.UP.length === 3, 'baseline updated with today')
  ok(!e.updateBaseline(), 'baseline updated only once a day')
  // restart in the middle of the day keeps picks and trades
  const e2 = new SipEngine({ dataDir: dir, baseline: base })
  e2.onTimer(at(11, 0)); ok(e2.picks?.length === 2 && e2.closed.length === 2, 'restart restores picks and trades')
}
{ // late start -> skip the day
  const { e } = mk()
  e.onTick('UP', { price: 100, cum: 1 }, at(9, 17)); e.onTick('UP', { price: 101, cum: 9000 }, at(9, 19))
  const ev = e.onTimer(at(9, 20))
  ok(ev[0]?.kind === 'note' && /after 09:15/.test(ev[0].text) && e.picks.length === 0, 'feed started late -> no picks')
}
{ // smart warning on a trade that has been >= +1R: recorded, but since 12 Dec (owner) it never tightens a winner
  const { e } = mk()
  feedOR(e, 'DN', 200, 200.5, 196, 197, 5000); e.onTimer(at(9, 20))
  const en = e.onTick('DN', { price: 195.9, bid: 195.85, ask: 195.95, cum: 100000 }, at(9, 21)).find((x) => x.kind === 'entry')
  const t = e.trades.get('DN')
  // run down to +2R, then three 1-minute bars up on rising volume with higher lows (structure + volume) and aggressive buyers
  let cum = 100000, i = 22
  for (const p of [195, 194, 193, 192.5, 192.2, 192]) { cum += 1000; e.onTick('DN', { price: p, cum }, at(9, i)); e.onTick('DN', { price: p - 0.05, cum: cum + 500 }, at(9, i, 30)); i++ }
  const best = t.best
  let ev = []
  for (const p of [192.6, 193.4, 194.2, 195]) { cum += 30000; ev.push(...e.onTick('DN', { price: p - 0.1, cum }, at(9, i))); ev.push(...e.onTick('DN', { price: p, cum: cum + 20000 }, at(9, i, 30))); i++ }
  ev.push(...e.onTick('DN', { price: 195, cum: cum + 100 }, at(9, i)))
  const w = ev.find((x) => x.kind === 'warn')
  ok(en && best >= 1 && best < 1.5 && w && !w.tightened, 'smart warning on a winner is recorded but does not tighten')
  ok(Math.abs(t.stop - t.entry * (1 - (SIP_RULES.costPct + 2 * SIP_RULES.slipPct) / 100)) < 0.02, 'its stop stays at entry + costs')
}
{ // rule 7: trend back in our favour -> trail 1R again, stop never moves down
  const { e } = mk()
  feedOR(e, 'DN', 200, 200.5, 196, 197, 5000); e.onTimer(at(9, 20))
  e.onTick('DN', { price: 195.9, bid: 195.85, ask: 195.95, cum: 100000 }, at(9, 21))
  const t = e.trades.get('DN')
  t.best = 2; t.tight = true; t.stop = +(t.entry - 1.7 * t.risk).toFixed(2); const floor = t.stop
  e.sw.signsFor = () => ({ score: 0, signs: {}, R: 1.8, best: 2 })   // no warning signs on the next closed bar
  const ev = [...e.onTick('DN', { price: t.entry - 1.8 * t.risk, cum: 100100 }, at(9, 40)), ...e.onTick('DN', { price: t.entry - 1.8 * t.risk, cum: 100200 }, at(9, 41))]
  ok(ev.some((x) => x.kind === 'untight') && !t.tight, 'trend back in favour -> back to 1R trailing')
  ok(t.stop === floor, 'stop does not move down when switching back to 1R')
  e.onTick('DN', { price: t.entry - 3.5 * t.risk, cum: 100300 }, at(9, 41, 20))
  ok(Math.abs(t.stop - (t.entry - 3 * t.risk)) < 0.02, 'then trails 0.5R behind the new best (+3.5R)')
}
{ // PROPOSAL B: a stock that opened > 1% beyond yesterday's close in the trade direction is skipped (shadow list)
  const b2 = JSON.parse(JSON.stringify(base)); b2.lastClose = { UP: 98, DN: 199 }
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'sipg-')); const e = new SipEngine({ dataDir: dir, baseline: b2 })
  feedOR(e, 'UP', 100, 102, 99.5, 101.5, 8000)   // opened 100 vs close 98 = +2.04% gap with a BUY -> skip
  feedOR(e, 'DN', 200, 200.5, 196, 197, 5000)    // opened 200 vs close 199 = gap AGAINST a SELL -> keep
  const pk = e.onTimer(at(9, 20)).find((x) => x.kind === 'picks')?.picks ?? []
  ok(pk.length === 1 && pk[0].sym === 'DN' && e.gapSkipped.length === 1 && e.gapSkipped[0].sym === 'UP', 'gap-chaser skipped, reversal kept')
}
{ // RE-ENTRY with base-sign confirmation: after a stop-out, back inside the range, break again + 3 favour signs -> one re-entry
  const { e } = mk()
  feedOR(e, 'UP', 100, 100.6, 99.9, 100.5, 8000); e.onTimer(at(9, 20))
  e.onTick('UP', { price: 100.7, bid: 100.69, ask: 100.71, cum: 60000 }, at(9, 21))
  e.onTick('UP', { price: 99.8, bid: 99.79, ask: 99.81, cum: 61000 }, at(9, 22))           // stopped out
  ok(e.trades.get('UP').exit && e.trades.get('UP').best < 1, 'first trade stopped out')
  e.onTick('UP', { price: 100.4, cum: 62000 }, at(9, 23))                                  // back inside the range -> re-armed
  e.sw.favourFor = () => ({ score: 4, signs: { flow: true, book: false, volume: true, vwap: true, lows: true, market: false } })
  const ev = e.onTick('UP', { price: 100.8, bid: 100.79, ask: 100.81, cum: 70000 }, at(9, 30))
  const re = ev.find((x) => x.kind === 'entry')
  ok(re && re.reentry && e.trades.get('UP').re === 1, 're-entry when the price breaks again and the base signs confirm')
  e.trades.get('UP').exit = 99; e.trades.get('UP').best = 0; e.trades.get('UP').rearmed = true
  ok(e.onTick('UP', { price: 100.9, cum: 71000 }, at(9, 40)).every((x) => x.kind !== 'entry'), 'only one re-entry per stock')
}
{ // no confirmation -> no re-entry
  const { e } = mk()
  feedOR(e, 'UP', 100, 100.6, 99.9, 100.5, 8000); e.onTimer(at(9, 20))
  e.onTick('UP', { price: 100.7, bid: 100.69, ask: 100.71, cum: 60000 }, at(9, 21)); e.onTick('UP', { price: 99.8, cum: 61000 }, at(9, 22)); e.onTick('UP', { price: 100.4, cum: 62000 }, at(9, 23))
  e.sw.favourFor = () => ({ score: 1, signs: { flow: false, book: false, volume: false, vwap: true, lows: false, market: false } })
  ok(e.onTick('UP', { price: 100.8, cum: 70000 }, at(9, 30)).every((x) => x.kind !== 'entry'), 'weak signs -> no re-entry')
}
{ // owner 25 Oct 16:35: 3 of 6 is enough (aggressive buyers NOT a must) - 5 signs without flow -> re-entry
  const { e } = mk()
  feedOR(e, 'UP', 100, 100.6, 99.9, 100.5, 8000); e.onTimer(at(9, 20))
  e.onTick('UP', { price: 100.7, bid: 100.69, ask: 100.71, cum: 60000 }, at(9, 21)); e.onTick('UP', { price: 99.8, cum: 61000 }, at(9, 22)); e.onTick('UP', { price: 100.4, cum: 62000 }, at(9, 23))
  e.sw.favourFor = () => ({ score: 5, signs: { flow: false, book: true, volume: true, vwap: true, lows: true, market: true } })
  ok(e.onTick('UP', { price: 100.8, bid: 100.79, ask: 100.81, cum: 70000 }, at(9, 30)).some((x) => x.kind === 'entry'), '5 signs without aggressive buyers -> re-entry allowed')
}
{ // circuit safety (proposal, off by default): BUY skipped when the upper circuit is less than 2% away
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'sipc-')); const e = new SipEngine({ dataDir: dir, baseline: JSON.parse(JSON.stringify(base)), rules: { ...SIP_RULES, circuitSafety: true } })
  feedOR(e, 'UP', 100, 100.6, 99.9, 100.5, 8000); e.onTimer(at(9, 20))
  ok(e.onTick('UP', { price: 100.7, bid: 100.69, ask: 100.71, cum: 60000, upCkt: 101.5, loCkt: 90 }, at(9, 21)).every((x) => x.kind !== 'entry'), 'no BUY with the upper circuit 0.8% away')
  ok(e.onTick('UP', { price: 100.7, bid: 100.69, ask: 100.71, cum: 60100, upCkt: 110, loCkt: 90 }, at(9, 22)).some((x) => x.kind === 'entry'), 'BUY when the circuit is far')
}
{ // SIZE BY QUALITY: gap against us + rvol >= 10 (owner 8 Nov 23:45) -> 1.5x risk; gapped 0-1% our way -> 0.5x
  const b2 = JSON.parse(JSON.stringify(base)); b2.lastClose = { UP: 101, DN: 199.5 }
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'sipq-')); const e = new SipEngine({ dataDir: dir, baseline: b2 })
  feedOR(e, 'UP', 100, 100.6, 99.9, 100.5, 12000)  // opened 100 vs close 101 = gap AGAINST a BUY, rvol 12 -> 1.5x
  feedOR(e, 'DN', 200, 200.5, 196, 197, 5000)      // opened 200 vs close 199.5 = +0.25% our way? no: SELL, opened ABOVE close = against, but rvol 5 -> 1x
  e.onTimer(at(9, 20))
  const en = e.onTick('UP', { price: 100.7, bid: 100.69, ask: 100.71, cum: 60000 }, at(9, 21)).find((x) => x.kind === 'entry')
  ok(en && en.trade.sizeMult === 1.5 && Math.abs(en.trade.qty * en.trade.risk - 1500) < en.trade.risk + 1, 'strong setup gets 1.5x risk (Rs1,500)')
  const en1 = e.onTick('DN', { price: 195.9, bid: 195.85, ask: 195.95, cum: 60000 }, at(9, 21)).find((x) => x.kind === 'entry')
  ok(en1 && en1.trade.sizeMult === 1, 'same setup with less than 10x volume gets 1x')
  const b3 = JSON.parse(JSON.stringify(base)); b3.lastClose = { UP: 99.5 }
  const e3 = new SipEngine({ dataDir: fs.mkdtempSync(path.join(os.tmpdir(), 'sipq3-')), baseline: b3 })
  feedOR(e3, 'UP', 100, 100.6, 99.9, 100.5, 8000); e3.onTimer(at(9, 20))   // opened 100 vs close 99.5 = +0.5% our way -> 0.5x
  const en3 = e3.onTick('UP', { price: 100.7, bid: 100.69, ask: 100.71, cum: 60000 }, at(9, 21)).find((x) => x.kind === 'entry')
  ok(en3 && en3.trade.sizeMult === 0.5, 'weaker setup (gapped 0-1% our way) gets 0.5x risk')
}
{ // RULE C (owner 20 Dec 00:03): no BUY when breadth < 40%, no SELL when breadth > 60% at the break
  const go = (up, sym, tick) => { const { e } = mk(); feedOR(e, 'UP', 100, 100.6, 99.9, 100.5, 8000); feedOR(e, 'DN', 200, 200.5, 196, 197, 5000); e.onTimer(at(9, 20)); e.bN = 1000; e.bCount = up * 10
    return e.onTick(sym, tick, at(9, 21)).some((x) => x.kind === 'entry') }
  const buy = { price: 100.7, bid: 100.69, ask: 100.71 }, sell = { price: 195.9, bid: 195.85, ask: 195.95 }
  ok(!go(35, 'UP', buy) && go(45, 'UP', buy), 'BUY blocked at 35% up, taken at 45%')
  ok(!go(65, 'DN', sell) && go(55, 'DN', sell), 'SELL blocked at 65% up, taken at 55%')
}
console.log(`${pass}/${pass + fail} stocks-in-play checks passed`); process.exit(fail ? 1 : 0)
