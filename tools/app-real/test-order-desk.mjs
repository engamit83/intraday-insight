import assert from 'node:assert/strict'
import { OrderDesk } from './order-desk.mjs'
import { PaperBroker } from './paper-broker.mjs'
const now = Date.parse('2026-12-30T10:00:00+05:30'); let n = 0
const ON = { max_loss_rs: 2000, max_trades: 5, max_capital_rs: 100000, real_on_date: '2026-12-30', stopped_on: null }, T = { netRs: 0, trades: 0, capitalInUse: 0 }
const E = (o = {}) => ({ id: 'T1', sym: 'TCS', side: 'BUY', qty: 10, price: 100, now, prefs: null, today: T, ...o })
const eq = (a, b, m) => { assert.deepEqual(a, b, m); n++ }
const mk = (script) => { const paper = new PaperBroker({ script }), d = new OrderDesk({ paper }); return { paper, d } }
{ const { paper, d } = mk(); eq((await d.enter(E())).state, 'open', 'entry'); eq(paper.net('TCS'), 10, 'bought'); await d.enter(E()); eq(paper.n, 1, 'same signal twice = one order')
  eq((await d.exit({ id: 'T1', price: 101 })).state, 'closed', 'exit'); eq(paper.net('TCS'), 0, 'flat'); await d.exit({ id: 'T1', price: 101 }); eq(paper.n, 2, 'second exit sends nothing') }
{ const { paper, d } = mk(); await d.enter(E({ side: 'SELL' })); eq(paper.net('TCS'), -10, 'short'); await d.exit({ id: 'T1', price: 99 }); eq(paper.net('TCS'), 0, 'short closed') }
{ const { paper, d } = mk({ 'T1-in': 'reject' }); eq((await d.enter(E())).state, 'not-filled', 'rejected entry'); await d.exit({ id: 'T1', price: 1 }); eq(paper.net('TCS'), 0, 'no exit without a position') }
{ const { paper, d } = mk({ 'T1-in': { partial: 4 } }); eq((await d.enter(E())).held, 4, 'part filled, rest taken back'); await d.exit({ id: 'T1', price: 101 }); eq(paper.net('TCS'), 0, 'sells only the 4 it holds') }
{ const { paper, d } = mk({ 'T1-in': { partial: 0 } }); eq((await d.enter(E())).state, 'not-filled', 'nothing filled') ; eq(paper.net('TCS'), 0, 'flat') }
{ const { paper, d } = mk({ 'T1-in': 'lost-reply' }); eq((await d.enter(E())).state, 'open', 'reply lost but order found'); eq(paper.n, 1, 'not sent twice') }
{ const { paper, d } = mk({ 'T1-in': 'down' }); eq((await d.enter(E())).state, 'check', 'broker unreachable: unclear'); eq((await d.exit({ id: 'T1', price: 1 })).state, 'check', 'nothing sent while unclear')
  eq((await d.recheck('T1')).state, 'not-filled', 'second look: never arrived'); eq(paper.n, 0, 'no order') }
{ const { paper, d } = mk({ 'T1-out1': 'reject' }); await d.enter(E()); eq((await d.exit({ id: 'T1', price: 101 })).state, 'exit-again', 'exit rejected is shown, not hidden'); eq((await d.exit({ id: 'T1', price: 100 })).state, 'closed', 'exit again'); eq(paper.net('TCS'), 0, 'flat') }
{ const { paper, d } = mk({ 'T1-out1': { partial: 6 } }); await d.enter(E()); await d.exit({ id: 'T1', price: 101 }); const r = await d.exit({ id: 'T1', price: 99 }); eq([r.state, r.avgOut, paper.net('TCS')], ['closed', 100.2, 0], 'exit in two parts, average price') }
{ // crash right after sending: a new desk with the saved state finds the order
  const paper = new PaperBroker(); let saved; const d = new OrderDesk({ paper, save: (s) => { if (s[0][1].state === 'entering') saved = s } }); await d.enter(E())
  const d2 = new OrderDesk({ paper, state: saved }); eq((await d2.enter(E())).state, 'entering', 'restart does not order again'); eq((await d2.recheck('T1')).state, 'open', 'restart finds the position'); eq(paper.n, 1, 'one order') }
{ const { paper, d } = mk(); eq((await d.enter(E({ prefs: ON }))).why, 'no real broker connection exists', 'switch on without a connection = blocked, not paper'); eq(paper.n, 0, 'nothing sent') }
{ // a pretend broker stands in for the real one: the guard decides where an order goes
  const paper = new PaperBroker(), real = new PaperBroker(), d = new OrderDesk({ paper, real })
  await d.enter(E()); await d.enter(E({ id: 'T2', prefs: ON })); eq([paper.n, real.n], [1, 1], 'off = paper, on = the other broker')
  eq((await d.enter(E({ id: 'T3', prefs: { ...ON, stopped_on: '2026-12-30' } }))).why, 'STOP was pressed today', 'STOP blocks entries')
  await d.exit({ id: 'T2', price: 101 }); await d.exit({ id: 'T1', price: 101 }); eq([paper.net('TCS'), real.net('TCS'), paper.n, real.n], [0, 0, 2, 2], 'each position closes where it was opened, also after STOP') }
console.log(`order-desk ${n}/${n} OK`)
