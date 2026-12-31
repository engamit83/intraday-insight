// clock tests for supabase/functions/v0-watch/rules.ts - run: node --experimental-strip-types tools/app-tests/test-v0-watch.mjs
import assert from 'node:assert/strict'
import { decide, whyNoTrade } from '../../supabase/functions/v0-watch/rules.ts'
const at = (t, d = '2026-12-30') => Date.parse(`${d}T${t}:00+05:30`)
const go = (t, { login = '08:12', post = null, d = '2026-12-30', row, off = null, back = null } = {}) => decide({ now: at(t, d), savedAt: login ? at(login, d) : null,
  dayRow: post || row ? { updated_at: new Date(at(post ?? t, d)).toISOString(), net_rs: 0, open_count: 0, closed_count: 0, ...row } : null, loginUrl: 'L', offAt: off && at(off, d), backAt: back && at(back, d) })
const key = (a) => (a ? a.key.replace(/-\d{4}-\d\d-\d\d$/, '') : null)
const cases = [
  ['08:25 before the window', go('08:25', { login: null }), null], ['08:30 no login', go('08:30', { login: null }), 'kite-off'], ['login 05:59 is dead', go('08:30', { login: '05:59' }), 'kite-off'],
  ['08:30 logged in', go('08:30'), null], ['09:15 quiet', go('09:15', { login: null }), null],
  ['09:20 no post yet (29 Dec false alert)', go('09:20'), null], ['09:25 posted 09:21', go('09:25', { post: '09:21' }), null], ['09:25 nothing', go('09:25'), 'feed-off'],
  ['13:20 last post 13:14 + 6 min', go('13:20', { post: '13:14' }), null], ['13:25 last post 13:14', go('13:25', { post: '13:14' }), 'feed-off'], ['15:25 off', go('15:25', { post: '14:00' }), 'feed-off'],
  ['15:30 closed', go('15:30', { post: '14:00' }), null], ['15:40 result', go('15:40', { row: { net_rs: -463, closed_count: 2 } }), 'day-result'], ['15:40 no day row', go('15:40'), null],
  ['back after an alert', go('13:30', { post: '13:29', off: '13:20' }), 'feed-back'], ['back is said once', go('13:35', { post: '13:34', off: '13:20', back: '13:30' }), null],
  ['second outage, back again', go('14:30', { post: '14:29', off: '14:20', back: '13:30' }), 'feed-back'], ['old update is not back', go('13:25', { post: '13:20', off: '13:20' }), null],
  ['no alert sent, nothing to undo', go('13:30', { post: '13:29' }), null], ['off again after back', go('14:20', { post: '14:10', off: '13:20', back: '13:30' }), 'feed-off'],
  ['Saturday', go('11:00', { d: '2027-01-02' }), null], ['holiday 26 Jan', go('11:00', { d: '2027-01-26' }), null],
]
for (const [n, a, want] of cases) assert.equal(key(a), want, n)
const quiet = (picks) => go('15:40', { row: { updated_at: new Date(at('15:39')).toISOString(), net_rs: 0, open_count: 0, closed_count: 0, picks } }).text
assert.equal(quiet([{ why: 'trap' }, { why: 'trap' }, { why: 'none' }, { why: 'market' }]), '📄 Today: no paper trades. 4 stocks picked: 1 market against, 2 trap filter, 1 no break.')
for (const p of [undefined, null, [], [{}, { why: 'trap' }]]) assert.equal(quiet(p), '📄 Today: no paper trades.', 'no reasons sent = nothing added')
assert.equal(whyNoTrade([{ why: 'other' }]), ' 1 stocks picked: 1 other rule.')
console.log(`v0-watch ${cases.length}/${cases.length} OK`)
