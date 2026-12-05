// replay.mjs - B5: run the Alpha #1 shadow on a recorded tick file (after the close, or for any past tick day). Paper/research only.
// Usage: node replay.mjs DAY [ticks file (.csv or .csv.gz)]   (FEED_DIR = the live-feed folder; default ../live-feed)
// Writes data\alpha1-replay-DAY.csv and prints the trades. V5: compare with data\alpha1-shadow-DAY.csv written live.
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib'; import readline from 'node:readline'
import { fileURLToPath } from 'node:url'
import { loadEngine } from './engine.mjs'; import { loadHist, loadHistFromSummary } from './hist.mjs'; import { Alpha1Shadow, CSV_HEAD, csvRow } from './shadow-core.mjs'
const here = path.dirname(fileURLToPath(import.meta.url))
const feedDir = process.env.FEED_DIR ?? path.join(here, '..', 'live-feed')
const DAY = process.argv[2]; const tf = process.argv[3] ?? [path.join(feedDir, 'data', `ticks-${DAY}.csv`), path.join(feedDir, 'data', `ticks-${DAY}.csv.gz`)].find((f) => fs.existsSync(f))
const engine = loadEngine(path.join(here, 'engine-0915.json'))
const { hist, days } = process.env.HIST_SUMMARY ? loadHistFromSummary(process.env.HIST_SUMMARY, DAY) : loadHist(process.env.DAY_ROOT ?? path.join(feedDir, 'data', 'kite', 'day'), DAY)
const evf = path.join(feedDir, 'data', `events-${DAY}.json`); const events = fs.existsSync(evf) ? JSON.parse(fs.readFileSync(evf, 'utf8')) : { tier1: [], tier2: [], status: 'MISSING' }
const sh = new Alpha1Shadow({ day: DAY, engine, hist, events, log: (s) => console.log(`[replay ${DAY}] ${s}`) })
console.log(`[replay ${DAY}] history days ${days.length} (${days[0]}..${days.at(-1)}), events ${events.status} T1 ${events.tier1.length} T2 ${events.tier2.length}`)
let input = fs.createReadStream(tf); if (tf.endsWith('.gz')) input = input.pipe(zlib.createGunzip())
const rl = readline.createInterface({ input, crlfDelay: Infinity }); let head = null; const last = new Map()
for await (const ln of rl) {
  if (!head) { head = ln.split(','); continue }
  const p = ln.split(','); const t = p[0], sym = p[1], px = +p[2], bid = +p[4], ask = +p[6]
  last.set(sym, px); sh.onTick(t, sym, px, bid, ask)
}
const trades = sh.finish('15:30:00', last)
fs.writeFileSync(path.join(feedDir, 'data', `alpha1-replay-${DAY}.csv`), [CSV_HEAD, ...trades.map(csvRow)].join('\n') + '\n')
for (const tier of [1, 2]) { const x = trades.filter((t) => t.tier === tier); console.log(`[replay ${DAY}] Tier ${tier}: ${x.length} trades, R after cost ${x.reduce((s, t) => s + t.Rnet, 0).toFixed(2)}`) }
