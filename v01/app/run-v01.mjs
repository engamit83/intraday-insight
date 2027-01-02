// run-v01.mjs - V0.1 day supervisor (PAPER ONLY, record-only shadows; Copilot = Research Director, see v01/GOVERNANCE.md).
// Separate app from V0: reads V0 data READ ONLY (D:\intraday\live-feed\data: ticks, sip-state, kite day candles, holidays), writes only inside v01\app.
// Each NSE trading day (IST): 08:35 events.mjs (retry 09:05 if not OK) -> config check (Risk #12); 09:10 alpha1 shadow-live + exit shadow (live); 09:00 net-log (internet-drop logger);
// 15:40 alpha1 replay (V5 replay = live check) + exit-shadow replay + feed-check (V6 price-gap check, Copilot R-033 Q3). Never places orders, never touches V0 files or processes.
import fs from 'node:fs'; import path from 'node:path'; import { spawn } from 'node:child_process'; import { fileURLToPath } from 'node:url'
const here = path.dirname(fileURLToPath(import.meta.url))
const V0 = process.env.V0_DIR ?? path.join(here, '..', '..', '..', 'live-feed'); process.env.V0_DIR = V0
const logDir = path.join(here, 'logs'); fs.mkdirSync(logDir, { recursive: true })
const ist = () => new Date(Date.now() + 330 * 60_000); const DAY = () => ist().toISOString().slice(0, 10); const HM = () => ist().toISOString().slice(11, 16)
const say = (s) => { const l = `[${ist().toISOString().slice(0, 19).replace('T', ' ')}] ${s}`; console.log(l); try { fs.appendFileSync(path.join(logDir, `v01-${DAY()}.log`), l + '\n') } catch {} }
const holidays = () => { for (const f of [path.join(V0, 'nse-holidays.json'), path.join(V0, 'data', 'nse-holidays.json')]) { try { return new Set(JSON.parse(fs.readFileSync(f, 'utf8'))) } catch {} } return new Set() }
const run = (args, label) => new Promise((res) => { say(`start ${label}`); const p = spawn(process.execPath, args, { cwd: here, env: process.env, stdio: ['ignore', 'pipe', 'pipe'] })
  const out = fs.createWriteStream(path.join(logDir, `${label}-${DAY()}.out.txt`), { flags: 'a' }); p.stdout.pipe(out); p.stderr.pipe(out)
  p.on('exit', (c) => { say(`end ${label} (exit ${c})`); res(c) }) })
const done = {}
// 2 Jan 2027: when this file is replaced, a copy that is still running stops outside 08:30-16:00; the Windows task (every 15 min from 08:15) then starts the new one.
const SELF = fileURLToPath(import.meta.url), bornMtime = fs.statSync(SELF).mtimeMs
async function tick() {
  { const h = HM(); if (h < '08:30' || h > '16:00') { let m = bornMtime; try { m = fs.statSync(SELF).mtimeMs } catch {} ; if (m !== bornMtime) { say('program file changed - stopping so that the new version starts'); process.exit(0) } } }
  const d = DAY(), hm = HM(), wd = ist().getUTCDay()
  if (wd === 0 || wd === 6 || holidays().has(d)) return
  const k = (x) => `${d}:${x}`
  if (hm >= '08:35' && hm < '15:30' && !done[k('events')]) { done[k('events')] = 1; await run(['alpha1/events.mjs'], 'events'); await run(['alpha1/check-config.mjs'], 'config') }
  if (hm >= '09:05' && hm < '09:12' && !done[k('events2')]) { done[k('events2')] = 1; let ok = false; try { ok = JSON.parse(fs.readFileSync(path.join(here, 'data', `events-${d}.json`), 'utf8')).status === 'OK' } catch {}
    if (!ok) { await run(['alpha1/events.mjs'], 'events'); await run(['alpha1/check-config.mjs'], 'config') } }
  if (hm >= '09:00' && hm < '15:30' && !done[k('net')]) { done[k('net')] = 1; run(['net-log.mjs'], 'net-log') }
  if (hm >= '09:10' && hm < '15:30' && !done[k('live')]) { done[k('live')] = 1; run(['alpha1/shadow-live.mjs'], 'alpha1-live'); run(['exit-shadow.mjs'], 'exit-shadow-live') }
  if (hm >= '15:40' && !done[k('replay')]) { done[k('replay')] = 1; await run(['alpha1/replay.mjs', d], 'alpha1-replay'); await run(['exit-shadow.mjs', d], 'exit-shadow-replay'); await run(['alpha1/feed-check.mjs', d], 'feed-check'); say('day complete') }
}
// Single-instance guard (9 Dec, after V0.1 was found stopped all day): a heartbeat file is refreshed every 30 s; a second copy started while the
// heartbeat is fresh (< 120 s) exits at once and silently. Lets the Windows task "V0.1-Supervisor" re-launch V0.1 every 15 min safely (restart if it died).
const HB = path.join(logDir, 'supervisor.alive')
try { if (Date.now() - fs.statSync(HB).mtimeMs < 120_000) process.exit(0) } catch {}
const beat = () => { try { fs.writeFileSync(HB, `${process.pid} ${ist().toISOString()}`) } catch {} }
beat(); setInterval(beat, 30_000)
say(`V0.1 supervisor started (pid ${process.pid}); V0 data read-only from ${V0}`)
let busy = false; setInterval(async () => { if (busy) return; busy = true; try { await tick() } catch (e) { say(`! ${e.message}`) } busy = false }, 30_000); tick()
