// order-desk.mjs - turns a trade's "enter" / "exit" into broker orders, with the order guard in front (APP-BUILD steps 7 + 8).
// PAPER ONLY today: it is not used by the live engine, no real broker adapter exists, and without one a "real" answer of the guard is blocked.
// Rules: (1) every order has a fixed tag (trade + entry/exit + try); after a lost reply the desk LOOKS for the tag before anything else, so nothing is ever sent
// twice; (2) an exit sells exactly what was really filled, in the same place the entry was made (paper stays paper, even if the switch changes meanwhile);
// (3) anything unclear -> state 'check' and no further order for that trade until recheck() has an answer from the broker.
import { decideOrder } from './order-guard.mjs'
const opp = (s) => (s === 'BUY' ? 'SELL' : 'BUY')
export class OrderDesk {
  constructor({ paper, real = null, save = () => {}, state = null }) { this.paper = paper; this.real = real; this.save = save; this.t = new Map(state ?? []) }
  dump() { return JSON.parse(JSON.stringify([...this.t])) }
  #set(id, x) { this.t.set(id, { ...this.t.get(id), ...x }); this.save(this.dump()); return this.t.get(id) }
  #broker(mode) { return mode === 'real' ? this.real : this.paper }

  async enter({ id, sym, side, qty, price, now, prefs, today }) {
    if (this.t.has(id)) return this.t.get(id) // the same signal twice = one order
    const g = decideOrder({ now, prefs, today, order: { kind: 'entry', qty, price } })
    if (g.mode === 'blocked') return this.#set(id, { state: 'blocked', why: g.why })
    if (!this.#broker(g.mode)) return this.#set(id, { state: 'blocked', why: 'no real broker connection exists' })
    this.#set(id, { sym, side, mode: g.mode, want: qty, price, held: 0, out: 0, tries: 0, state: 'entering' }) // saved BEFORE sending: a crash here is found by recheck()
    return this.#send(id, { tag: `${id}-in`, sym, side, qty, price }, 'in')
  }
  async exit({ id, price }) { // never asks the guard: a position may always be closed
    const p = this.t.get(id)
    if (!p || !['open', 'exit-again'].includes(p.state)) return p ?? null
    this.#set(id, { state: 'exiting', tries: p.tries + 1 })
    return this.#send(id, { tag: `${id}-out${p.tries + 1}`, sym: p.sym, side: opp(p.side), qty: p.held - p.out, price }, 'out')
  }
  async #send(id, order, leg) {
    this.#set(id, { last: { tag: order.tag, leg } })
    let threw = false
    try { await this.#broker(this.t.get(id).mode).place(order) } catch { threw = true }
    return this.#settle(id, threw)
  }
  async recheck(id) { return ['check', 'entering', 'exiting'].includes(this.t.get(id)?.state) ? this.#settle(id, true) : this.t.get(id) ?? null } // after a restart or a lost reply
  async #settle(id, unsure) {
    const p = this.t.get(id), b = this.#broker(p.mode), { tag, leg } = p.last
    if (!b) return this.#set(id, { state: 'check', why: 'no broker connection' })
    let r
    try {
      r = await b.find(tag)
      if (r?.status === 'open') { await b.cancel(r.id); r = await b.find(tag) } // not (fully) filled at once -> take back the rest, keep what was filled
    } catch { return this.#set(id, { state: 'check', why: 'broker does not answer' }) }
    if (r?.status === 'open') return this.#set(id, { state: 'check', why: 'order still open' })
    // "not found" right after a lost reply is not proof that the broker did not take it: one more look is needed (recheck) before it counts as not placed
    if (!r && unsure && !p.missed) return this.#set(id, { state: 'check', why: 'order not seen yet', missed: true })
    const got = r?.filled ?? 0
    if (leg === 'in') return this.#set(id, got ? { state: 'open', held: got, avgIn: r.avg, why: null, missed: false } : { state: 'not-filled', why: r ? r.status : 'never arrived', missed: false })
    const out = p.out + got
    return this.#set(id, { out, state: out >= p.held ? 'closed' : 'exit-again', avgOut: got ? +(((p.avgOut ?? 0) * p.out + r.avg * got) / out).toFixed(4) : p.avgOut ?? null, why: out >= p.held ? null : 'position not fully closed - send the exit again', missed: false })
  }
}
