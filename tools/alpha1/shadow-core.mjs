// shadow-core.mjs - B4: Alpha #1 / Tier 2 shadow logic (PAPER, virtual trades only). The SAME class runs live (shadow-live.mjs, tailing the feed's tick file)
// and in the nightly replay (replay.mjs, reading the recorded tick file) -> replay = live by construction; V5 compares their output files.
// Rules frozen as validated (REVIEWS.md R-007): list = event (Tier 1 results / Tier 2 other catalyst) AND 09:15 engine rank <= 20;
// entry = first tick beyond the 09:15:00-09:29:59 high/low between 09:30:00 and 13:00:00, BUY at ask / SELL at bid; stop 0.5 x ATR20 (% of entry);
// trail 1R behind the best price after +1.5R; exit on the first tick through the stop at bid (BUY) / ask (SELL); square-off 15:15:00. Cost 0.195% of entry.
import { buildFeatures } from './features.mjs'
export const RULES = { rankMax: 20, rangeStart: '09:15:00', rangeEnd: '09:30:00', entryEnd: '13:00:00', squareOff: '15:15:00', rankAt: '09:15:30', stopAtr: 0.5, trailFromR: 1.5, trailGapR: 1, costPct: 0.195 }
export class Alpha1Shadow {
  constructor({ day, engine, hist, events, rules = RULES, log = () => {} }) {
    Object.assign(this, { day, engine, hist, events, r: rules, log })
    this.open = new Map(); this.ranked = null; this.list = new Map(); this.trades = []; this.notes = []
    this.t1 = new Set((events?.tier1 ?? []).map((x) => x.sym)); this.t2 = new Set((events?.tier2 ?? []).map((x) => x.sym))
  }
  rank() {
    const rows = buildFeatures(this.hist, this.open, this.day)
    const scored = rows.map((r) => ({ ...r, score: this.engine.score(r) })).sort((a, b) => b.score - a.score)
    scored.forEach((r, i) => { r.rank = i + 1 })
    this.ranked = scored
    for (const r of scored) {
      if (r.rank > this.r.rankMax) break
      const tier = this.t1.has(r.sym) ? 1 : this.t2.has(r.sym) ? 2 : 0
      if (tier) this.list.set(r.sym, { sym: r.sym, tier, rank: r.rank, score: r.score, atr: r.atr, H: -Infinity, L: Infinity, nRange: 0, trade: null })
    }
    const missingOpen = [...this.t1, ...this.t2].filter((s) => this.hist.has(s) && !this.open.has(s))
    this.log(`ranked ${scored.length} liquid stocks at ${this.r.rankAt}; list: ${[...this.list.values()].map((x) => `${x.sym}(T${x.tier},#${x.rank})`).join(' ') || 'none'}${missingOpen.length ? ` | events without an open yet: ${missingOpen.join(' ')}` : ''}`)
  }
  // t = 'HH:MM:SS.mmm' (IST), price, bid, ask (0/NaN if unknown)
  onTick(t, sym, price, bid, ask) {
    if (!(price > 0)) return
    if (t >= this.r.rangeStart && !this.open.has(sym)) this.open.set(sym, price)
    if (!this.ranked && t >= this.r.rankAt) this.rank()
    const s = this.list.get(sym); if (!s) return
    if (t < this.r.rangeEnd) { if (t >= this.r.rangeStart) { s.H = Math.max(s.H, price); s.L = Math.min(s.L, price); s.nRange++ } return }
    const tr = s.trade
    if (!tr) {
      if (t > this.r.entryEnd || s.done || !(s.nRange > 0)) return
      const up = price > s.H, dn = price < s.L
      if (!up && !dn) return
      const sg = up ? 1 : -1, q = up ? (ask > 0 ? ask : price) : (bid > 0 ? bid : price)
      const R = q * this.r.stopAtr * s.atr / 100
      s.trade = { day: this.day, tier: s.tier, sym, rank: s.rank, score: +s.score.toFixed(4), atr: +s.atr.toFixed(3), H: s.H, L: s.L, dir: up ? 'BUY' : 'SELL', inT: t, trigger: price, entry: q, quote: q, R, stop: q - sg * R, best: 0, sg }
      this.log(`ENTRY T${s.tier} ${s.trade.dir} ${sym} ${t} at ${q} (trigger ${price}, range ${s.H}-${s.L}, stop ${(s.trade.stop).toFixed(2)})`)
      return
    }
    if (tr.exit) return
    const sg = tr.sg
    if (t >= this.r.squareOff) return this.close(tr, t, sg > 0 ? (bid > 0 ? bid : price) : (ask > 0 ? ask : price), 'squareoff')
    if (sg > 0 ? price <= tr.stop : price >= tr.stop) return this.close(tr, t, sg > 0 ? Math.min(bid > 0 ? bid : price, price) : Math.max(ask > 0 ? ask : price, price), tr.best >= this.r.trailFromR ? 'trail' : 'stop')
    tr.best = Math.max(tr.best, (price - tr.entry) * sg / tr.R)
    if (tr.best >= this.r.trailFromR) { const ns = tr.entry + sg * (tr.best - this.r.trailGapR) * tr.R; if ((ns - tr.stop) * sg > 0) tr.stop = ns }
  }
  close(tr, t, px, reason) {
    Object.assign(tr, { outT: t, exit: px, reason })
    tr.Rgross = (px - tr.entry) * tr.sg / tr.R
    tr.Rnet = tr.Rgross - (this.r.costPct / 100 * tr.entry) / tr.R
    this.trades.push(tr); this.list.get(tr.sym).done = true
    this.log(`EXIT T${tr.tier} ${tr.dir} ${tr.sym} ${t} at ${px} ${reason} | ${tr.Rnet >= 0 ? '+' : ''}${tr.Rnet.toFixed(2)}R after cost`)
  }
  finish(t = '15:30:00', lastPx = new Map()) {   // close anything still open (feed ended early) at the last known price
    for (const s of this.list.values()) if (s.trade && !s.trade.exit) this.close(s.trade, t, lastPx.get(s.sym) ?? s.trade.entry, 'feed-end')
    return this.trades
  }
}
export const CSV_HEAD = 'day,tier,symbol,rank,score,atr,range_high,range_low,dir,entry_time,trigger,entry,stop0_R,exit_time,exit,reason,best_R,R_gross,R_net'
export const csvRow = (x) => [x.day, x.tier, x.sym, x.rank, x.score, x.atr, x.H, x.L, x.dir, x.inT, x.trigger, x.entry, x.R.toFixed(4), x.outT, x.exit, x.reason, x.best.toFixed(3), x.Rgross.toFixed(3), x.Rnet.toFixed(3)].join(',')
