// paper-broker.mjs - a pretend broker with the same 3 calls a real adapter (Zerodha, Sharekhan ...) will have later (APP-BUILD step 8).
// PAPER ONLY: no network, no login, no money. It fills at the price it is given, or misbehaves on purpose (opts.script) so the order desk can be tested.
//   place({ tag, sym, side, qty, price }) -> { id }   may throw 'timeout' although the order WAS taken - as real brokers do
//   find(tag)                             -> { id, status: 'open' | 'filled' | 'rejected', filled, avg } or null
//   cancel(id)
export class PaperBroker {
  constructor({ script = {} } = {}) { this.orders = new Map(); this.script = script; this.n = 0 }
  async place(o) {
    const how = this.script[o.tag] ?? 'fill'
    if (how === 'down') throw new Error('timeout') // never reached the broker
    const rec = { id: `P${++this.n}`, tag: o.tag, sym: o.sym, side: o.side, qty: o.qty, status: 'filled', filled: o.qty, avg: o.price }
    if (how === 'reject') Object.assign(rec, { status: 'rejected', filled: 0, avg: null })
    if (typeof how === 'object') Object.assign(rec, { status: 'open', filled: how.partial, avg: how.partial ? o.price : null })
    this.orders.set(o.tag, rec)
    if (how === 'lost-reply') throw new Error('timeout')
    return { id: rec.id }
  }
  async find(tag) { const r = this.orders.get(tag); return r ? { ...r } : null }
  async cancel(id) { for (const r of this.orders.values()) if (r.id === id && r.status === 'open') r.status = r.filled ? 'filled' : 'rejected' }
  net(sym) { let q = 0; for (const r of this.orders.values()) if (r.sym === sym) q += r.side === 'BUY' ? r.filled : -r.filled; return q }
}
