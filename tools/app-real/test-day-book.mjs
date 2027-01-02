import assert from 'node:assert/strict'
import { OrderDesk } from './order-desk.mjs'
import { PaperBroker } from './paper-broker.mjs'
import { KiteBroker } from './kite-broker.mjs'
import { dayTotals, closeOut, COST_PCT } from './day-book.mjs'
let n = 0; const eq = (a, b, m) => { assert.deepEqual(a, b, m); n++ }, wait = async () => {}
// V0's real paper trades 23 Dec - 1 Jan (from the app's table): day, stock, side, in, out, shares, the live engine's own net result
const REAL = [['2026-12-23', 'FIRSTCRY', 'BUY', 171.69, 169.35, 194, -489], ['2026-12-23', 'WAAREEENER', 'BUY', 1960.09, 1942.31, 17, -338], ['2026-12-23', 'ANURAS', 'BUY', 1331.77, 1341.93, 75, 656],
  ['2026-12-23', 'DMART', 'BUY', 3472.69, 3459.31, 38, -649], ['2026-12-23', 'FSL', 'SELL', 304.84, 300.91, 218, 786], ['2026-12-23', 'FIRSTCRY', 'BUY', 171.56, 170.7, 194, -202], ['2026-12-23', 'IREDA', 'BUY', 120.77, 119.81, 552, -601],
  ['2026-12-24', 'COROMANDEL', 'BUY', 2104.42, 2095.58, 25, -277], ['2026-12-24', 'COROMANDEL', 'BUY', 2121.62, 2111.48, 15, -186], ['2027-01-01', 'FORCEMOT', 'BUY', 27750.55, 28114.38, 1, 334]]
const prefs = (day, o = {}) => ({ max_loss_rs: 1e6, max_trades: 100, max_capital_rs: 1e7, real_on_date: day, stopped_on: null, ...o })
// a PRETEND second broker stands in for the real one, so the limits are really used
const mk = (script) => { const real = new PaperBroker({ script }); return { real, d: new OrderDesk({ paper: new PaperBroker(), real }) } }
const at = (day) => Date.parse(`${day}T10:00:00+05:30`)
const enter = (d, [day, sym, side, price, , qty], i, { prices, ...lim } = {}) => d.enter({ id: `${day}|${sym}|${i}`, sym, side, qty, price, now: at(day), prefs: prefs(day, lim), today: dayTotals({ state: d.dump(), day, prices }) })
{ const { real, d } = mk(); let i = 0
  for (const t of REAL) {
    const k = i++, id = `${t[0]}|${t[1]}|${k}`
    eq((await enter(d, t, k)).state, 'open', t[1]); eq((await closeOut(d, id, { price: () => t[4], wait })).done, true, `${t[1]} closed`)
    eq(Math.abs(dayTotals({ state: d.dump().filter(([x]) => x === id), day: t[0] }).netRs - t[6]) <= 1, true, `${t[1]}: same result as the live engine`)
  }
  for (const day of new Set(REAL.map((t) => t[0]))) { const x = dayTotals({ state: d.dump(), day }), l = REAL.filter((t) => t[0] === day); eq([x.trades, x.capitalInUse], [l.length, 0], day); eq(Math.abs(x.netRs - l.reduce((s, t) => s + t[6], 0)) <= l.length, true, `${day} total`) }
  eq(real.n, 20, '10 trades = 20 orders'); for (const t of REAL) eq(real.net(t[1]), 0, 'flat') }
{ // limits on the real 23 Dec: after FIRSTCRY + WAAREEENER (-827) a Rs 800 loss limit stops the day
  const { d } = mk(), why = []; let i = 0
  for (const t of REAL.slice(0, 7)) { const k = i++, r = await enter(d, t, k, { max_loss_rs: 800 }); why.push(r.state === 'blocked' ? r.why : 'ok'); if (r.state === 'open') await closeOut(d, `${t[0]}|${t[1]}|${k}`, { price: () => t[4], wait }) }
  eq(why, ['ok', 'ok', ...Array(5).fill('daily loss limit reached')], 'loss limit') }
{ const { d } = mk(), day = '2026-12-23', T = (s, q = 10, p = 100) => [day, s, 'BUY', p, 0, q]; await enter(d, T('A'), 1)
  eq(dayTotals({ state: d.dump(), day }), null, 'open trade without a price = unknown'); eq((await enter(d, T('B'), 2)).why, 'the day so far is unknown', 'unknown blocks a new trade')
  eq(dayTotals({ state: d.dump(), day, prices: { A: 90 } }), { netRs: +(-100 - 1000 * COST_PCT / 100).toFixed(2), trades: 1, capitalInUse: 1000 }, 'an open loss counts')
  eq((await enter(d, T('C'), 3, { max_loss_rs: 100, prices: { A: 90 } })).why, 'daily loss limit reached', 'open loss stops new trades'); eq((await enter(d, T('D'), 4, { max_capital_rs: 1900, prices: { A: 100 } })).why, 'capital limit would be passed', 'capital')
  eq((await enter(d, T('F'), 5, { max_trades: 1, prices: { A: 100 } })).why, 'daily trade limit reached', 'trades'); eq(dayTotals({ state: d.dump(), day: '2026-12-24' }), { netRs: 0, trades: 0, capitalInUse: 0 }, 'next day starts at zero') }
{ const base = { mode: 'real', state: 'entering', side: 'BUY', want: 10, price: 100, held: 0, out: 0 }, f = (x) => dayTotals({ state: [['2026-12-23|A|1', { ...base, ...x }], ['2026-12-23|P|1', { mode: 'paper', state: 'open' }]], day: '2026-12-23' })
  eq(f({}), { netRs: 0, trades: 1, capitalInUse: 1000 }, 'an order on its way already counts; paper trades do not'); eq(f({ state: 'check' }), null, 'unclear order = unknown'); eq(f({ state: 'not-filled' }).trades, 0, 'never filled = no trade') }
// closing when things go wrong
const one = async (script, px = () => 100) => { const { real, d } = mk(script), day = '2026-12-23'; await enter(d, [day, 'A', 'BUY', 100, 0, 10], 1); return { real, r: await closeOut(d, `${day}|A|1`, { price: px, wait }) } }
const X = (k) => `2026-12-23|A|1-out${k}`
{ const { real, r } = await one({ [X(1)]: 'reject', [X(2)]: { partial: 4 } }); eq([r.done, real.net('A')], [true, 0], 'refused, then part, then closed') }
{ const { real, r } = await one({ [X(1)]: 'lost-reply' }); eq([r.done, real.net('A'), real.n], [true, 0, 2], 'lost reply: sold once only') }
{ const { real, r } = await one({ [X(1)]: 'down' }); eq([r.done, real.net('A')], [true, 0], 'never arrived: sent again after looking') }
{ const { real, r } = await one(Object.fromEntries([1, 2, 3, 4, 5, 6].map((k) => [X(k), 'reject']))); eq([r.done, !!r.alarm, real.net('A')], [false, true, 10], 'always refused: alarm, not silence') }
{ const { r } = await one({}, () => undefined); eq([r.done, !!r.alarm], [false, true], 'no price at all: alarm') }
{ // pretend Zerodha in a falling stock: the order fills only if our limit is at or below the buyers' price
  const o = []; let bid = 100
  const call = async (m, p, f) => {
    if (m !== 'POST') return o
    const buy = f.transaction_type === 'BUY', ok = buy || f.price <= bid
    o.push({ order_id: `${o.length}`, tag: f.tag, status: ok ? 'COMPLETE' : 'CANCELLED', filled_quantity: ok ? f.quantity : 0, average_price: ok ? (buy ? f.price : bid) : 0 }); return { order_id: `${o.length - 1}` } }
  const d = new OrderDesk({ paper: new PaperBroker(), real: new KiteBroker({ call, tick: () => 0.05, wait }) }), day = '2026-12-23'; await enter(d, [day, 'A', 'BUY', 100, 0, 10], 1)
  const seen = () => { const last = bid; bid -= 0.08; return last } // the price falls 8 paise between seeing it and selling
  const r = await closeOut(d, `${day}|A|1`, { price: seen, wait }); eq([r.done, r.avgOut < 100, o.length > 2], [true, true, true], 'falling price: sold on a later try') }
console.log(`day-book ${n}/${n} OK`)
