// test-v0-upload.mjs - the REAL engine makes the state, the uploader turns it into reasons, the screen turns those into words.
// Run: node --experimental-strip-types test-v0-upload.mjs --lib
import assert from 'node:assert/strict'
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'
import { SipEngine, SIP_RULES } from './sip-engine.mjs'
import { buildPayload, whyOf } from './shadow-live/v0-trades-upload.mjs'
const src = fs.readFileSync(new URL('../../src/lib/v0.ts', import.meta.url), 'utf8').replace(/^import .*$/m, '')
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'v0up-')); fs.writeFileSync(path.join(tmp, 'v0.ts'), src)
const { pickReason } = await import(path.join(tmp, 'v0.ts'))
// real engine code: a pick beyond its level is stopped by the trap filter / the circuit rule / the market rule
const ts = Date.parse('2026-12-31T09:30:00+05:30')
const mk = (over) => { const e = new SipEngine({ dataDir: tmp, rules: { ...SIP_RULES, withBreadth: false }, baseline: {}, day: '2026-12-31' }); Object.assign(e, over); e.picks = [{ sym: 'AAA', dir: 'BUY', rvol: 4, high: 100, low: 99 }]; return e }
const state = (e, price) => { e.tryEntry(e.picks[0], { price, bid: price, ask: price }, ts); e.save(); return JSON.parse(fs.readFileSync(e.stateFile(), 'utf8')) }
const why = (e, price = 100.5) => buildPayload('2026-12-31', state(e, price)).picks[0].why
assert.equal(why(mk({ mktMove: 0.3 })), 'trap')
{ const e = mk({ mktMove: 0 }); e.ckt.set('AAA', { up: 101, lo: 80 }); assert.equal(why(e), 'circuit') }
{ const e = mk({ mktMove: 0 }); e.r = { ...SIP_RULES }; e.bSeeded = true; e.breadth = () => 20; assert.equal(why(e), 'market') }
assert.equal(why(mk({ mktMove: 0 }), 99.5), 'none'); assert.equal(why(mk({ mktMove: 0 })), 'traded')
assert.equal(whyOf({ sym: 'A', skipWhy: { 'size 0 (market-direction filter)': '09:30' } }, new Set()), 'other')
const at = (t) => Date.parse(`2026-12-31T${t}:00+05:30`), iso = (t) => new Date(at(t)).toISOString()
const r = (w, now, upd) => pickReason({ sym: 'A', dir: 'BUY', why: w }, '2026-12-31', iso(upd), at(now))
assert.equal(r('none', '09:50', '09:49'), 'Waiting for the break'); assert.equal(r('none', '11:00', '10:59'), 'No break by 10:15')
assert.equal(r('none', '11:00', '09:58'), 'Not known (laptop stopped sending)'); assert.equal(r('trap', '09:50', '09:49'), 'Trap filter')
assert.equal(r(undefined, '11:00', '10:59'), null)
fs.rmSync(tmp, { recursive: true, force: true })
console.log('v0 upload reasons 11/11 OK')
