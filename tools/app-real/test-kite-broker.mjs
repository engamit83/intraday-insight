// test-kite-broker.mjs - the order desk + the Zerodha adapter against a pretend Zerodha (answers shaped like kite.trade/docs/connect/v3/orders). No network.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { OrderDesk } from './order-desk.mjs'
import { KiteBroker, kiteTag, toTick } from './kite-broker.mjs'
import { PaperBroker } from './paper-broker.mjs'
let n = 0; const eq = (a, b, m) => { assert.deepEqual(a, b, m); n++ }
const now = Date.parse('2026-12-30T10:00:00+05:30'), ON = { max_loss_rs: 2000, max_trades: 5, max_capital_rs: 100000, real_on_date: '2026-12-30', stopped_on: null }, T = { netRs: 0, trades: 0, capitalInUse: 0 }
class FakeKite { // how = list, one entry per order: {fill, slow: looks until final, status, lost: reply lost, down: never arrives, stuck}
  constructor(...how) { this.how = how; this.o = []; this.log = []; this.blind = 0 }
  call = async (m, p, f) => {
    this.log.push(`${m} ${p}`)
    if (m === 'POST') { const h = this.how.shift() ?? {}; if (h.down) throw new Error('timeout')
      assert.match(f.tag, /^[A-Za-z0-9]{1,20}$/); const fill = h.fill ?? (h.status === 'REJECTED' ? 0 : f.quantity)
      this.o.push({ f, h, left: h.slow ?? 0, order_id: String(1000 + this.o.length), tag: f.tag, quantity: f.quantity, filled_quantity: fill, final: h.status ?? (fill === f.quantity ? 'COMPLETE' : 'CANCELLED'), average_price: fill === f.quantity ? f.price : 0 })
      if (h.lost) throw new Error('timeout'); return { order_id: this.o.at(-1).order_id } }
    if (m === 'DELETE') { const o = this.o.find((x) => p.endsWith(x.order_id)); if (!o.h.stuck) o.left = 0; throw new Error('Order cannot be cancelled') }
    if (p === '/orders') { if (this.blind-- > 0) throw new Error('timeout'); return this.o.map((o) => ({ ...o, status: o.h.stuck || o.left-- > 0 ? 'OPEN PENDING' : o.final })) }
    const o = this.o.find((x) => p === `/orders/${x.order_id}/trades`); const a = Math.ceil(o.filled_quantity / 2), b = o.filled_quantity - a
    return [{ quantity: a, average_price: o.f.price }, ...(b ? [{ quantity: b, average_price: o.f.price - 1 }] : [])]
  }
  net() { return this.o.reduce((s, o) => s + (o.f.transaction_type === 'BUY' ? 1 : -1) * o.filled_quantity, 0) }
}
const mk = (k) => { const paper = new PaperBroker(); return { paper, d: new OrderDesk({ paper, real: new KiteBroker({ call: k.call, tick: (s) => ({ TCS: 0.1, MRF: 1 })[s], wait: async () => {} }) }) } }
const E = (o = {}) => ({ id: '2026-12-30|TCS|1798600000000', sym: 'TCS', side: 'BUY', qty: 10, price: 100, now, prefs: ON, today: T, ...o }), ID = E().id
{ const k = new FakeKite(), { d, paper } = mk(k); eq((await d.enter(E({ prefs: null }))).mode, 'paper', 'switch off'); eq([k.log.length, paper.n], [0, 1], 'switch off: Zerodha is not even asked') }
{ const k = new FakeKite(), { d } = mk(k), r = await d.enter(E({ price: 100.07 })); eq([r.state, r.mode, r.held, r.avgIn], ['open', 'real', 10, 100], 'bought, price rounded down')
  const { tag, ...f } = k.o[0].f; eq(f, { exchange: 'NSE', tradingsymbol: 'TCS', transaction_type: 'BUY', quantity: 10, product: 'MIS', order_type: 'LIMIT', validity: 'IOC', price: 100 }, 'the order exactly'); eq(tag, kiteTag(`${ID}-in`), 'tag')
  eq((await d.exit({ id: ID, price: 101.01 })).avgOut, 101.1, 'sold, price rounded up'); eq(k.net(), 0, 'flat'); await d.enter(E()); await d.exit({ id: ID, price: 1 }); eq(k.o.length, 2, 'nothing sent twice') }
{ const k = new FakeKite({ fill: 7 }), { d } = mk(k), r = await d.enter(E()); eq([r.held, r.avgIn], [7, 99.5714], 'part filled, price from the trades'); await d.exit({ id: ID, price: 101 }); eq(k.net(), 0, 'only the 7 are sold') }
{ const k = new FakeKite({ fill: 0 }), { d } = mk(k); eq((await d.enter(E())).state, 'not-filled', 'price gone: no trade') }
{ const k = new FakeKite({ status: 'REJECTED' }), { d } = mk(k); eq((await d.enter(E())).state, 'not-filled', 'Zerodha refused') }
{ const k = new FakeKite({ slow: 3 }), { d } = mk(k); eq((await d.enter(E())).state, 'open', 'slow answer: waits'); eq(k.log.some((x) => x.startsWith('DELETE')), false, 'without cancelling') }
{ const k = new FakeKite({ slow: 8 }), { d } = mk(k); eq((await d.enter(E())).held, 10, 'cancel refused because it was filled: the position is seen') }
{ const k = new FakeKite({ stuck: true }), { d } = mk(k); eq((await d.enter(E())).state, 'check', 'never final: unclear'); eq((await d.exit({ id: ID, price: 1 })).state, 'check', 'nothing more is sent') ; k.o[0].h.stuck = false; eq((await d.recheck(ID)).state, 'open', 'found later') }
{ const k = new FakeKite({ lost: true }), { d } = mk(k); eq((await d.enter(E())).state, 'open', 'lost reply, order found'); eq(k.o.length, 1, 'sent once') }
{ const k = new FakeKite({ down: true }), { d } = mk(k); eq((await d.enter(E())).state, 'check', 'never arrived: unclear first'); eq((await d.recheck(ID)).state, 'not-filled', 'then not placed') }
{ const k = new FakeKite(), { d } = mk(k); k.blind = 1; eq((await d.enter(E())).state, 'check', 'order list not readable'); eq((await d.recheck(ID)).held, 10, 'position found again') }
{ const k = new FakeKite({}, { fill: 4 }), { d } = mk(k); await d.enter(E()); eq((await d.exit({ id: ID, price: 99 })).state, 'exit-again', 'exit part filled'); eq((await d.exit({ id: ID, price: 98 })).state, 'closed', 'rest'); eq(k.net(), 0, 'flat') }
{ const k = new FakeKite(), { d } = mk(k); await d.enter(E({ side: 'SELL', price: 100.07 })); eq([k.o[0].f.price, k.net()], [100.1, -10], 'short entry'); await d.exit({ id: ID, price: 99 }); eq(k.net(), 0, 'short closed') }
{ const k = new FakeKite(), { d } = mk(k); await d.enter(E({ sym: 'NOPE' })); eq(k.o.length, 0, 'unknown price step: no order') }
{ const k = new FakeKite(), { d } = mk(k); await d.enter(E()); k.o.push({ ...k.o[0] }); await assert.rejects(d.real.find(`${ID}-in`), /two orders/); n++ }
eq([toTick(100.3, 0.1, 'BUY'), toTick(1234.35, 0.05, 'SELL'), toTick(101.5, 1, 'BUY'), toTick(101.5, 1, 'SELL')], [100.3, 1234.35, 101, 102], 'price steps')
eq(/https?:|fetch\(|WebSocket|process\.env/.test(fs.readFileSync(new URL('./kite-broker.mjs', import.meta.url), 'utf8')), false, 'the adapter has no address, key or network of its own')
console.log(`kite-broker ${n}/${n} OK`)
