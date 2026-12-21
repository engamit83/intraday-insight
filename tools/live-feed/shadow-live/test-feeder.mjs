// test-feeder.mjs - imitates the live feed for testing shadow-live.mjs: copies a recorded ticks .csv.gz into <dir>\ticks-DAY.csv in chunks
// (like the feed appending), drops the live sip-state-DAY.json in once the ticks pass 09:20:30 (like the live engine), ends with an END line.
// node test-feeder.mjs DAY ticks.csv.gz state.json outDataDir [linesPerChunk] [msBetweenChunks]
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib'; import readline from 'node:readline'
const [day, gz, st, dir, per = '20000', ms = '20'] = process.argv.slice(2)
fs.mkdirSync(dir, { recursive: true }); const out = path.join(dir, `ticks-${day}.csv`); fs.writeFileSync(out, '')
let buf = [], stateDone = false
const sleep = (t) => new Promise((r) => setTimeout(r, t))
const rl = readline.createInterface({ input: fs.createReadStream(gz).pipe(zlib.createGunzip()) })
for await (const line of rl) {
  buf.push(line)
  if (buf.length >= +per) { // cut mid-line on purpose sometimes: the reader must handle half-written lines
    const txt = buf.join('\n') + '\n'; const cut = Math.floor(txt.length * 0.7)
    fs.appendFileSync(out, txt.slice(0, cut)); await sleep(+ms); fs.appendFileSync(out, txt.slice(cut)); buf = []
    if (!stateDone && line.slice(0, 8) >= '09:20:30') { fs.copyFileSync(st, path.join(dir, `sip-state-${day}.json`)); stateDone = true }
    await sleep(+ms) }
}
fs.appendFileSync(out, buf.join('\n') + '\n' + 'END\n')
if (!stateDone) fs.copyFileSync(st, path.join(dir, `sip-state-${day}.json`))
console.log('feeder done', day)
