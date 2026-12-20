// rpm.mjs (rebuilt 20 Dec): node rpm.mjs ticks.csv baseline.json DAY vars.json ENGINE -> {tag:{picks,sum,trades}} on stdout
// replays the REAL engine over a synthetic tick file (zmulti2.py), one engine per variant [tag, rule overrides]
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import readline from 'node:readline'
const [tf, bf, day, vf, eng] = process.argv.slice(2)
const { SipEngine, SIP_RULES } = await import(eng)
const vars = JSON.parse(fs.readFileSync(vf, 'utf8')), baseline = JSON.parse(fs.readFileSync(bf, 'utf8'))
const E = vars.map(([t, o]) => [t, new SipEngine({ dataDir: fs.mkdtempSync(path.join(os.tmpdir(), 'rpm-')), baseline, day, rules: { ...SIP_RULES, lateShadow: false, preopenShadow: false, fadeShadow: false, ...o } })])
const base = Date.parse(`${day}T00:00:00+05:30`); let first = true, lastS = -1
const rl = readline.createInterface({ input: fs.createReadStream(tf) })
for await (const line of rl) { if (first) { first = false; continue }
  const p = line.split(','); const [hh, mm, ss] = p[0].split(':'); const sec = (+hh) * 3600 + (+mm) * 60 + (+ss); const ts = base + Math.round(sec * 1000)
  const s = Math.floor(sec); if (s !== lastS) { for (let k = lastS < 0 ? s : lastS + 1; k <= s; k++) for (const [, e] of E) e.onTimer(base + k * 1000); lastS = s }
  const tick = { price: +p[2], cum: p[3] ? +p[3] : undefined, bid: p[4] ? +p[4] : undefined, bidQty: p[5] ? +p[5] : undefined, ask: p[6] ? +p[6] : undefined, askQty: p[7] ? +p[7] : undefined }
  for (const [, e] of E) e.onTick(p[1], tick, ts) }
const out = {}
for (const [t, e] of E) { e.onTimer(base + (15 * 3600 + 15 * 60) * 1000); out[t] = { picks: e.picks ?? [], sum: e.summary?.(), trades: e.closed.map((x) => ({ sym: x.sym, dir: x.dir, net: x.netRs, reason: x.reason, breadth: x.breadth, inTs: x.inTs })) } }
console.log(JSON.stringify(out))
