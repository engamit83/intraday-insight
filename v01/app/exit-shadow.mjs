// exit-shadow.mjs - SIMPLE-EXIT SHADOW (owner 7 Dec 13:38: "do shadow test for simple exit from now on"). PAPER, RECORD ONLY - the live engine is not touched.
// For every live paper trade (data\sip-state-DAY.json: same entry, same entry price, same first stop) it runs the SIMPLE STOP on live ticks:
//   stop = the trade's first range stop (stop0); after +1.5R the stop trails 1R behind the best price; out at 15:15.
//   no fast-drop, no stall, no smart warning, no P8.  Fills/costs exactly like the engine: exit at bid (BUY) / ask (SELL) -0.02% slip, cost 0.10628% of entry value.
// Writes data\exit-shadow-DAY.csv (one row per trade: live exit vs simple exit + the entry factors) and logs\exit-shadow-DAY.log.
// Live mode: follows data\ticks-DAY.csv while the feed runs (started by auto-feed.bat). Replay mode: node exit-shadow.mjs DAY [ticks.csv|.csv.gz] -> same rules on recorded ticks.
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib'; import readline from 'node:readline'; import { fileURLToPath } from 'node:url'
const here = path.dirname(fileURLToPath(import.meta.url))
const ist = () => new Date(Date.now() + 330 * 60_000)
const REPLAY = !!process.argv[2]
const DAY = process.argv[2] ?? ist().toISOString().slice(0, 10)
const V0 = process.env.V0_DIR ?? path.join(here, '..', '..', '..', 'live-feed')  // V0 app, READ ONLY (ticks + sip-state)
const v0Data = path.join(V0, 'data'), dataDir = path.join(here, 'data'), logDir = path.join(here, 'logs'); fs.mkdirSync(logDir, { recursive: true }); fs.mkdirSync(dataDir, { recursive: true })
const R = { trailStart: 1.5, trailGap: 1, squareOff: '15:15:00', slipPct: 0.02, costPct: 0.10628 }
const say = (s) => { const l = `[${ist().toISOString().slice(11, 19)}] ${s}`; console.log(l); try { fs.appendFileSync(path.join(logDir, `exit-shadow-${DAY}${REPLAY ? '-replay' : ''}.log`), l + '\n') } catch {} }
const hms = (ms) => new Date(ms + 330 * 60_000).toISOString().slice(11, 23)
const sims = new Map()          // key sym|inTs -> simple-exit state
function loadTrades() {
  let s; try { s = JSON.parse(fs.readFileSync(path.join(v0Data, `sip-state-${DAY}.json`), 'utf8')) } catch { return }
  const all = [...(s.trades ?? []), ...(s.closed ?? [])]
  for (const t of all) {
    if (!t.inTs || !t.entry || !t.stop0) continue
    const k = `${t.sym}|${t.inTs}`
    if (!sims.has(k)) {
      const s = { t, inT: hms(t.inTs), sg: t.dir === 'BUY' ? 1 : -1, stop: t.stop0, risk: Math.abs(t.entry - t.stop0), best: 0, exit: null }
      sims.set(k, s)
      for (const x of recent.get(t.sym) ?? []) if (x[0] > s.inT) step(s, ...x)   // ticks already read before the trade appeared in the state file
    }
    else sims.get(k).t = t        // keep the live trade info fresh (its live exit arrives later)
  }
}
const recent = new Map()        // sym -> last ~3 min of ticks (so a trade found a few seconds late misses nothing)
function onTick(time, sym, p, bid, ask) {
  let a = recent.get(sym); if (!a) recent.set(sym, a = []); a.push([time, p, bid, ask]); if (a.length > 4000) a.splice(0, 1000)
  for (const s of sims.values()) if (s.t.sym === sym) step(s, time, p, bid, ask)
}
function step(s, time, p, bid, ask) {
  {
    if (s.exit || time <= s.inT) return
    const sg = s.sg
    if (time >= R.squareOff) return close(s, sg > 0 ? (bid > 0 ? bid : p) : (ask > 0 ? ask : p), 'squareoff', time)
    if (sg > 0 ? p <= s.stop : p >= s.stop) return close(s, sg > 0 ? (bid > 0 ? Math.min(bid, p) : p) : (ask > 0 ? Math.max(ask, p) : p), s.best >= R.trailStart ? 'trail' : 'stop', time)
    const r = (p - s.t.entry) * sg / s.risk
    { const el = (Date.parse(DAY + 'T' + time + '+05:30') - s.t.inTs) / 60000; if (el <= 10) { s.b10 = Math.max(s.b10 ?? 0, r); s.w10 = Math.min(s.w10 ?? 0, r) } if (el <= 30) { s.b30 = Math.max(s.b30 ?? 0, r); s.w30 = Math.min(s.w30 ?? 0, r) } }
    if (r > s.best) { s.best = r; if (s.best >= R.trailStart) { const ns = +(s.t.entry + sg * (s.best - R.trailGap) * s.risk).toFixed(2); if ((ns - s.stop) * sg > 0) s.stop = ns } }
  }
}
function close(s, quote, reason, time) {
  const t = s.t, sg = s.sg, exit = +(quote * (1 - sg * R.slipPct / 100)).toFixed(2)
  const net = Math.round((exit - t.entry) * sg * t.qty - t.entry * t.qty * R.costPct / 100)
  Object.assign(s, { exit, reason, outT: time, net, Rnet: +(net / (s.risk * t.qty)).toFixed(2) })
  say(`SIMPLE EXIT ${t.dir} ${t.sym} (in ${s.inT.slice(0, 8)} at ${t.entry}) -> ${reason} ${time.slice(0, 8)} at ${exit}: ${net >= 0 ? '+' : ''}${net} (${s.Rnet}R)`)
}
const HEAD = 'day,symbol,dir,entry_time,entry,stop0,qty,risk_pct,rvol,gap_with,size_mult,signs,book_at_entry,breadth,re_entry,live_exit_time,live_exit,live_reason,live_net,live_R,live_best_R,simple_exit_time,simple_exit,simple_reason,simple_net,simple_R,simple_best_R,diff_simple_minus_live,live_tight,live_fastcut,live_protected,best10,worst10,best30,worst30'
function writeCsv() {
  const rows = [...sims.values()].sort((a, b) => a.t.inTs - b.t.inTs).map((s) => { const t = s.t
    return [DAY, t.sym, t.dir, s.inT.slice(0, 8), t.entry, t.stop0, t.qty, t.riskPct, t.rvol, t.gapWith, t.sizeMult, (t.signsAtEntry ?? []).join('+'), t.bookAtEntry != null ? (+t.bookAtEntry).toFixed(2) : '', t.breadth ?? '', t.re ? 1 : 0,
      t.outTs ? hms(t.outTs).slice(0, 8) : '', t.exit ?? '', t.reason ?? '', t.netRs ?? '', t.R ?? '', t.best != null ? (+t.best).toFixed(2) : '',
      s.outT ? s.outT.slice(0, 8) : '', s.exit ?? '', s.reason ?? '', s.net ?? '', s.Rnet ?? '', s.best.toFixed(2), s.net != null && t.netRs != null ? s.net - t.netRs : '', t.tight ? 1 : 0, t.fastCut ? 1 : 0, t.protected ? 1 : 0, (s.b10 ?? 0).toFixed(2), (s.w10 ?? 0).toFixed(2), (s.b30 ?? 0).toFixed(2), (s.w30 ?? 0).toFixed(2)].join(',') })
  fs.writeFileSync(path.join(dataDir, `exit-shadow-${DAY}${REPLAY ? '-replay' : ''}.csv`), [HEAD, ...rows].join('\n') + '\n')
}
function summary() {
  const done = [...sims.values()].filter((s) => s.exit != null && s.t.netRs != null)
  const L = done.reduce((a, s) => a + s.t.netRs, 0), S = done.reduce((a, s) => a + s.net, 0)
  say(`DAY ${DAY}: ${done.length} trades | OUR EXITS ${L >= 0 ? '+' : ''}${L} | SIMPLE STOP ${S >= 0 ? '+' : ''}${S} | difference ${S - L >= 0 ? '+' : ''}${S - L}`)
}
if (REPLAY) {
  loadTrades()
  const tf = process.argv[3] ?? [path.join(v0Data, `ticks-${DAY}.csv`), path.join(v0Data, `ticks-${DAY}.csv.gz`)].find((f) => fs.existsSync(f))
  let input = fs.createReadStream(tf); if (tf.endsWith('.gz')) input = input.pipe(zlib.createGunzip())
  const rl = readline.createInterface({ input, crlfDelay: Infinity }); let head = true; const last = new Map()
  for await (const ln of rl) { if (head) { head = false; continue } const p = ln.split(','); last.set(p[1], [p[0], +p[2], +p[4], +p[6]]); onTick(p[0], p[1], +p[2], +p[4], +p[6]) }
  for (const s of sims.values()) if (!s.exit) { const l = last.get(s.t.sym); if (l) close(s, s.sg > 0 ? (l[2] > 0 ? l[2] : l[1]) : (l[3] > 0 ? l[3] : l[1]), 'feed-end', l[0]) }
  writeCsv(); summary()
  // R-017 (Copilot 8 Dec): end-of-day V0.1 dashboard, built after this last replay step of the day
  try { const o = (await import('./dashboard.mjs')).buildDashboard(DAY, undefined, { runningStep: 'exit-shadow-replay' }); say(`dashboard ${DAY}: V6 ${o.v6_pass ? 'PASS' : 'FAIL'} -> data\\dashboard-${DAY}.html`) } catch (e) { say(`! dashboard failed: ${e.message}`) }
} else {
  const alive = path.join(logDir, `exit-shadow-${DAY}.alive`)
  try { if (Date.now() - fs.statSync(alive).mtimeMs < 30_000) { console.log('exit shadow already running - this copy exits'); process.exit(0) } } catch {}
  const touch = () => { try { fs.writeFileSync(alive, String(process.pid)) } catch {} }; touch(); setInterval(touch, 10_000)
  say(`simple-exit shadow started for ${DAY} (record only)`)
  let pos = 0, rest = '', header = true
  const follow = () => { let fd; try { fd = fs.openSync(path.join(v0Data, `ticks-${DAY}.csv`), 'r') } catch { return }
    try { const size = fs.fstatSync(fd).size; if (size <= pos) return; const buf = Buffer.alloc(size - pos); fs.readSync(fd, buf, 0, buf.length, pos); pos = size
      const lines = (rest + buf.toString('utf8')).split('\n'); rest = lines.pop()
      for (const l of lines) { if (header) { header = false; continue } if (!l) continue; const p = l.split(','); onTick(p[0], p[1], +p[2], +p[4], +p[6]) } } finally { fs.closeSync(fd) } }
  loadTrades(); setInterval(loadTrades, 5_000)
  setInterval(() => { try { follow(); writeCsv() } catch (e) { say(`! ${e.message}`) } }, 2_000)
  setInterval(() => { if (ist().toISOString().slice(11, 16) >= '15:32') { loadTrades(); follow(); writeCsv(); summary(); say('market closed - exit shadow stops'); process.exit(0) } }, 30_000)
}
