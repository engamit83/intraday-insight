// kite-broker.mjs - the Zerodha adapter for the order desk: the same 3 calls as paper-broker.mjs (APP-BUILD step 8).
// PAPER-TESTED ONLY, NOT CONNECTED: there is no address, key or network call in this file. The caller must hand in `call`, and the only one that exists is the
// pretend Zerodha in test-kite-broker.mjs. The live engine does not use it.
//   call(method, path, form) -> the `data` part of Zerodha's answer; throws on any error or lost reply
//   tick(sym)                -> the stock's price step, e.g. 0.05 (from Zerodha's instrument list); unknown = no order
// Every order: NSE, regular, MIS (intraday), LIMIT + IOC = filled at once at our price or better, the rest cancelled by the exchange. So no order is left waiting
// if this program stops, and no MARKET orders (Zerodha refuses them without a protection price).
import { createHash } from 'node:crypto'
// Zerodha allows 20 letters/digits in a tag; ours are longer and contain | and -, so a fixed short form of the same text is used
export const kiteTag = (tag) => createHash('sha256').update(tag).digest('hex').slice(0, 20)
// never worse than the price the engine asked for: a buy is rounded down to the price step, a sell up
export function toTick(price, step, side) {
  const n = price / step, near = Math.round(n)
  return +((Math.abs(n - near) < 1e-6 ? near : side === 'BUY' ? Math.floor(n) : Math.ceil(n)) * step).toFixed(2)
}
const DONE = new Set(['COMPLETE', 'CANCELLED', 'REJECTED']) // anything else is still on its way
const whole = (v) => { if (!Number.isInteger(v) || v < 0) throw new Error('bad quantity from Zerodha'); return v }
export class KiteBroker {
  constructor({ call, tick, looks = 5, wait = (ms) => new Promise((r) => setTimeout(r, ms)) }) { Object.assign(this, { call, tick, looks, wait }) }

  async place({ tag, sym, side, qty, price }) {
    const step = this.tick(sym)
    if (!(step > 0) || !(price > 0) || !Number.isInteger(qty) || qty <= 0 || !['BUY', 'SELL'].includes(side)) throw new Error('bad order')
    const limit = toTick(price, step, side)
    if (!(limit > 0)) throw new Error('bad order')
    const d = await this.call('POST', '/orders/regular', { exchange: 'NSE', tradingsymbol: sym, transaction_type: side, quantity: qty, product: 'MIS', order_type: 'LIMIT', validity: 'IOC', price: limit, tag: kiteTag(tag) })
    return { id: d.order_id } // only "received": whether it was filled is always asked with find()
  }
  async find(tag) {
    const t = kiteTag(tag)
    for (let i = 1; ; i++) {
      const hits = (await this.call('GET', '/orders')).filter((o) => o.tag === t || o.tags?.includes(t))
      if (hits.length > 1) throw new Error('two orders with one tag') // should be impossible: a person must look
      const o = hits[0]
      if (!o) return null
      if (DONE.has(o.status)) return this.#result(o)
      if (i >= this.looks) return { id: o.order_id, status: 'open', filled: whole(o.filled_quantity), avg: null }
      await this.wait(300)
    }
  }
  async #result(o) {
    const filled = whole(o.filled_quantity)
    if (!filled) return { id: o.order_id, status: 'rejected', filled: 0, avg: null }
    // Zerodha gives the average price for complete orders only; a part-filled one is worked out from its trades
    let avg = o.status === 'COMPLETE' ? o.average_price : null
    if (!(avg > 0)) {
      const tr = await this.call('GET', `/orders/${o.order_id}/trades`), q = tr.reduce((s, x) => s + x.quantity, 0)
      if (q !== filled) throw new Error('trades do not add up yet')
      avg = +(tr.reduce((s, x) => s + x.quantity * x.average_price, 0) / q).toFixed(4)
    }
    return { id: o.order_id, status: 'filled', filled, avg }
  }
  // "cannot be cancelled" usually means it has just been filled; the desk asks find() right after, and that answer counts
  async cancel(id) { try { await this.call('DELETE', `/orders/regular/${id}`) } catch { /* see above */ } }
}
