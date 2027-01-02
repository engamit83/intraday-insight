// The app's feed light and "old numbers" note at any clock time - run: node --experimental-strip-types tools/app-tests/test-app-signals.mjs
import assert from 'node:assert/strict'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'
import { HOLIDAYS, feedState, isMarketOpenNow } from '../../src/lib/market.ts'
import { HOLIDAYS as W } from '../../supabase/functions/v0-watch/rules.ts'
// v0.ts without its database import (only the pure functions are used)
const tmp = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'v0-')), 'v0.ts')
fs.writeFileSync(tmp, fs.readFileSync(new URL('../../src/lib/v0.ts', import.meta.url), 'utf8').replace(/^import .*$/m, '')); const { staleNote } = await import(tmp)
let n = 0; const eq = (a, b, m) => { assert.deepEqual(a, b, m); n++ }
const at = (t, d = '2027-01-04') => Date.parse(`${d}T${t}:00+05:30`), iso = (t, d) => new Date(at(t, d)).toISOString(), F = (t, post, d) => feedState(at(t, d), post && iso(post, d))
eq([...HOLIDAYS].sort(), [...W].sort(), 'same holidays as the phone alerts')
eq([F('09:14'), F('09:16'), F('09:21', '09:21'), F('09:24'), F('09:25'), F('13:10', '13:07'), F('13:09', '13:07'), F('15:29'), F('15:30', '15:29')], ['closed', 'waiting', 'live', 'waiting', 'off', 'off', 'live', 'off', 'closed'], 'feed light')
eq([F('11:00', null, '2027-01-26'), F('11:00', null, '2027-01-02'), isMarketOpenNow(at('11:00', '2027-01-26')), isMarketOpenNow(at('11:00'))], ['closed', 'closed', false, true], 'holiday + Saturday')
const S = (now, upd, d = '2027-01-01', nd = d) => staleNote(d, iso(upd, d), at(now, nd))
eq([S('13:10', '13:07'), S('09:22', '09:21'), S('15:45', '15:31'), S('15:45', '15:15'), S('11:00', '15:31', '2027-01-01', '2027-01-04')], [null, null, null, null, null], 'fresh or complete = no note')
assert.match(S('13:20', '13:07'), /since 01:07/); n++; assert.match(S('15:45', '13:07'), /may be incomplete/); n++; assert.match(S('11:00', '13:07', '2027-01-01', '2027-01-04'), /may be incomplete/); n++
console.log(`app-signals ${n}/${n} OK`)
