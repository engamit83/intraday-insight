import assert from 'node:assert/strict'
import { decideOrder } from './order-guard.mjs'
const now = Date.parse('2026-12-30T10:00:00+05:30')
const P = { max_loss_rs: 2000, max_trades: 5, max_capital_rs: 100000, real_on_date: '2026-12-30', stopped_on: null }
const T = { netRs: 0, trades: 0, capitalInUse: 0 }, E = { kind: 'entry', qty: 10, price: 500 }, X = { kind: 'exit', qty: 10, price: 500 }
const run = (p, t, o, n = now) => decideOrder({ now: n, prefs: p === null ? null : { ...P, ...p }, today: t === null ? null : { ...T, ...t }, order: o ?? E }).mode
const cases = [
  ['no settings row', () => run(null, {}), 'paper'], ['switch never on', () => run({ real_on_date: null }, {}), 'paper'],
  ['switched on yesterday', () => run({ real_on_date: '2026-12-29' }, {}), 'paper'], ['date in the future', () => run({ real_on_date: '2026-12-31' }, {}), 'paper'],
  ['next morning 00:01 IST', () => run({}, {}, E, Date.parse('2026-12-31T00:01:00+05:30')), 'paper'], ['same day 23:59 IST', () => run({}, {}, E, Date.parse('2026-12-30T23:59:00+05:30')), 'real'],
  ['all set', () => run({}, {}), 'real'], ['STOP blocks an entry', () => run({ stopped_on: '2026-12-30' }, {}), 'blocked'],
  ['STOP lets an exit through', () => run({ stopped_on: '2026-12-30' }, {}, X), 'real'], ['STOP of yesterday is over', () => run({ stopped_on: '2026-12-29' }, {}), 'real'],
  ['loss limit exactly', () => run({}, { netRs: -2000 }), 'blocked'], ['loss just under', () => run({}, { netRs: -1999 }), 'real'], ['loss limit, exit', () => run({}, { netRs: -5000 }, X), 'real'],
  ['trade limit', () => run({}, { trades: 5 }), 'blocked'], ['capital over', () => run({}, { capitalInUse: 95001 }), 'blocked'], ['capital exactly', () => run({}, { capitalInUse: 95000 }), 'real'],
  ['a limit missing', () => run({ max_loss_rs: null }, {}), 'blocked'], ['day unknown', () => run({}, null), 'blocked'], ['day result NaN', () => run({}, { netRs: NaN }), 'blocked'],
  ['bad quantity', () => run({}, {}, { ...E, qty: 1.5 }), 'blocked'], ['unknown kind', () => run({}, {}, { ...E, kind: 'x' }), 'blocked'],
]
for (const [n, f, want] of cases) assert.equal(f(), want, n)
console.log(`order-guard ${cases.length}/${cases.length} OK`)
