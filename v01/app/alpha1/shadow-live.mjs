// shadow-live.mjs - B4 live runner: follows the feed's data\ticks-DAY.csv (the feed itself is NOT touched) and runs the Alpha #1 / Tier 2 shadow.
// PAPER ONLY: virtual trades, no orders, no change to the live engine. Own window; one copy per day; stops 15:31.
// Needs: data\events-DAY.json (events.mjs, ~08:35), data\kite\day\<previous days> (already pulled daily), engine-0915.json (frozen).
// Writes data\alpha1-shadow-DAY.csv (trades), data\alpha1-list-DAY.json (ranked list at 09:15:30), logs\alpha1-DAY.log. Alerts: none (record only).
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url'
import { loadEngine } from './engine.mjs'; import { loadHist } from './hist.mjs'; import { Alpha1Shadow, CSV_HEAD, csvRow } from './shadow-core.mjs'
const here = path.dirname(fileURLToPath(import.meta.url))
const V0 = process.env.V0_DIR ?? path.join(here, '..', '..', '..', '..', 'live-feed')   // V0 app (READ ONLY: ticks, kite day candles, .env, holidays)
const OUT = process.env.OUT_DIR ?? path.join(here, '..')                                  // V0.1 app folder (all writes)
const ist = () => new Date(Date.now() + 330 * 60_000)
const DAY = process.env.ALPHA_DAY ?? ist().toISOString().slice(0, 10)
const v0Data = path.join(V0, 'data'), dataDir = path.join(OUT, 'data'), logDir = path.join(OUT, 'logs'); fs.mkdirSync(logDir, { recursive: true }); fs.mkdirSync(dataDir, { recursive: true })
const say = (s) => { const l = `[${ist().toISOString().slice(11, 19)}] ${s}`; console.log(l); try { fs.appendFileSync(path.join(logDir, `alpha1-${DAY}.log`), l + '\n') } catch {} }
const alive = path.join(logDir, `alpha1-${DAY}.alive`)
try { if (Date.now() - fs.statSync(alive).mtimeMs < 30_000) { console.log('alpha1 shadow already running - this copy exits'); process.exit(0) } } catch {}
const touch = () => { try { fs.writeFileSync(alive, String(process.pid)) } catch {} }; touch(); setInterval(touch, 10_000)
const engine = loadEngine(path.join(here, 'engine-0915.json'))
const { hist, days } = loadHist(path.join(v0Data, 'kite', 'day'), DAY)
const evf = path.join(dataDir, `events-${DAY}.json`)
let events = { tier1: [], tier2: [], status: 'MISSING' }
for (let i = 0; i < 40 && !fs.existsSync(evf); i++) { if (ist().toISOString().slice(11, 19) >= '09:15:20') break; await new Promise((r) => setTimeout(r, 15_000)) }
try { events = JSON.parse(fs.readFileSync(evf, 'utf8')) } catch { say('! no event list for today - shadow runs blind (all lists empty) and the day is logged as an event-pipeline failure') }
say(`alpha1 shadow ${DAY} start | engine ${engine.meta.trained_on} | history ${days.length} days (${days[0]}..${days.at(-1)}) | events ${events.status} T1 ${events.tier1.length} T2 ${events.tier2.length}`)
const sh = new Alpha1Shadow({ day: DAY, engine, hist, events, log: say })
const out = path.join(dataDir, `alpha1-shadow-${DAY}.csv`); let written = 0, listSaved = false
const last = new Map()
function follower(file, fn) {
  let pos = 0, rest = '', header = true
  return () => { let fd; try { fd = fs.openSync(file, 'r') } catch { return }
    try { const size = fs.fstatSync(fd).size; if (size <= pos) return; const buf = Buffer.alloc(size - pos); fs.readSync(fd, buf, 0, buf.length, pos); pos = size
      const lines = (rest + buf.toString('utf8')).split('\n'); rest = lines.pop(); for (const l of lines) { if (header) { header = false; continue } if (l) fn(l.split(',')) } } finally { fs.closeSync(fd) } }
}
const follow = follower(path.join(v0Data, `ticks-${DAY}.csv`), (p) => { const px = +p[2]; last.set(p[1], px); sh.onTick(p[0], p[1], px, +p[4], +p[6]) })
function flush() {
  if (!listSaved && sh.ranked) { fs.writeFileSync(path.join(dataDir, `alpha1-list-${DAY}.json`), JSON.stringify({ day: DAY, list: [...sh.list.values()].map(({ trade, ...x }) => x), top20: sh.ranked.slice(0, 20).map((r) => ({ sym: r.sym, rank: r.rank, score: +r.score.toFixed(4) })) }, null, 1)); listSaved = true }
  if (sh.trades.length > written) { const head = fs.existsSync(out) ? '' : CSV_HEAD + '\n'; fs.appendFileSync(out, head + sh.trades.slice(written).map(csvRow).join('\n') + '\n'); written = sh.trades.length }
}
setInterval(() => { try { follow(); flush() } catch (e) { say(`! ${e.message}`) } }, 2_000)
setInterval(() => { if (ist().toISOString().slice(11, 16) >= '15:31') { follow(); sh.finish('15:31:00', last); flush(); say(`stop: T1 ${sh.trades.filter((t) => t.tier === 1).length} trades, T2 ${sh.trades.filter((t) => t.tier === 2).length}`); process.exit(0) } }, 30_000)
