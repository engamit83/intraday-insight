// V1: JS engine score == Python score on the 1,000-row fixture
import fs from 'node:fs'
import { loadEngine } from './engine.mjs'
const e = loadEngine(new URL('./engine-0915.json', import.meta.url).pathname)
const [head, ...lines] = fs.readFileSync(new URL('./v1_fixture.csv', import.meta.url).pathname, 'utf8').trim().split('\n')
const cols = head.split(','); let maxd = 0
for (const ln of lines) { const v = ln.split(','); const row = Object.fromEntries(cols.map((c, i) => [c, v[i] === '' ? NaN : +v[i]])); maxd = Math.max(maxd, Math.abs(e.score(row) - row.pred)) }
console.log(`V1 rows ${lines.length} max |JS - Python| = ${maxd.toExponential(2)} -> ${maxd < 1e-9 ? 'PASS' : 'FAIL'}`)
process.exit(maxd < 1e-9 ? 0 : 1)
