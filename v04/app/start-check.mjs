// v04/app/start-check.mjs (AMIT 31 Dec 09:14: must start by itself after the phone login). Windows task V04-Start-Check runs it many times each weekday morning.
// It only STARTS what is missing, never stops or changes anything: V0.4 paper program (run-hidden.vbs), full-day recorder, V0's feed (V0's own auto-feed.bat). PAPER ONLY, no orders.
import fs from 'node:fs'
import path from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { fileURLToPath } from 'node:url'
const here = path.dirname(fileURLToPath(import.meta.url)), V0 = 'D:\\intraday\\live-feed', M = (h, m) => h * 60 + m
export function decide({ min, dow, holiday, s1, rec, feed, feedLoop, s1Done }) { // min = minutes after midnight IST
  if (holiday || dow < 1 || dow > 5) return []
  const go = []
  if (min >= M(8, 51) && min <= M(9, 14) && !s1 && !s1Done) go.push('s1') // from 08:51: the normal task starts it at 08:50 (never two copies); later the first 30 seconds are gone
  else if (min >= M(9, 21) && min < M(15, 0) && !rec && !s1) go.push('rec')
  if (min >= M(8, 57) && min < M(15, 20) && min % 5 !== 0 && !feed && !feedLoop) go.push('feed') // V0's own start (09:00) and watchdog run on :00/:05 minutes
  return go
}
function selftest() {
  const b = { min: M(9, 7), dow: 4, holiday: false, s1: false, rec: false, feed: false, feedLoop: false, s1Done: false }, t = (o, want, n) => { const g = decide({ ...b, ...o }).join(); if (g !== want) { console.log(`SELFTEST FAIL ${n}: ${g}`); process.exit(1) } }
  t({}, 's1,feed', 'opened late'); t({ s1: true, rec: true, feed: true }, '', 'all running'); t({ holiday: true }, '', 'holiday'); t({ dow: 6 }, '', 'Saturday'); t({ min: M(8, 49) }, '', '08:49 the normal task is about to start it'); t({ min: M(8, 51) }, 's1', '08:51'); t({ min: M(9, 5) }, 's1', 'watchdog minute')
  t({ min: M(9, 14) }, 's1,feed', '09:14'); t({ min: M(9, 17) }, 'feed', 'too late for s1'); t({ min: M(9, 33), feed: true }, 'rec', 'recorder only'); t({ min: M(9, 33), feed: true, s1: true }, '', 's1 still working'); t({ min: M(15, 31) }, '', 'closed'); t({ feedLoop: true }, 's1', 'loop'); t({ s1Done: true, feed: true }, '', 'already recorded')
  console.log('SELFTEST OK')
}
function main() {
  if (process.argv.includes('--selftest')) return selftest()
  const now = new Date(Date.now() + 19800_000), DAY = now.toISOString().slice(0, 10), min = now.getUTCHours() * 60 + now.getUTCMinutes(), LOG = path.join(here, '..', 'data', 'live', 'start-check.log')
  const say = (s) => { fs.mkdirSync(path.dirname(LOG), { recursive: true }); fs.appendFileSync(LOG, `[${now.toISOString().slice(0, 19).replace('T', ' ')}] ${s}\n`) }
  let holiday = false; try { holiday = JSON.parse(fs.readFileSync(path.join(V0, 'data', 'nse-holidays.json'), 'utf8')).includes(DAY) } catch { /* unknown = market day */ }
  let list; try { list = execFileSync('powershell.exe', ['-NoProfile', '-Command', "Get-CimInstance Win32_Process | Where-Object { $_.Name -eq 'node.exe' -or $_.Name -eq 'cmd.exe' } | ForEach-Object { $_.Name + ' ' + $_.CommandLine }"], { encoding: 'utf8', windowsHide: true, timeout: 60_000 }).split(/\r?\n/) } catch (e) { return say('cannot read the running programs - nothing started: ' + String(e.message).slice(0, 80)) }
  const node = (f) => list.some((l) => l.startsWith('node.exe') && l.includes(f)), s = { s1: node('s1-live.mjs'), rec: node('day-recorder.mjs'), feed: list.some((l) => l.startsWith('node.exe') && /(^|[\s"\\/])feed\.mjs/.test(l)), feedLoop: list.some((l) => l.startsWith('cmd.exe') && /auto-feed\.bat|start-feed\.bat/.test(l)) }
  const go = decide({ min, dow: now.getUTCDay(), holiday, ...s, s1Done: fs.existsSync(path.join(here, '..', 'data', 'live', DAY, `s1-all-${DAY}.csv`)) })
  if (process.argv.includes('--dry')) return say(`TEST ONLY: running ${JSON.stringify(s)}, holiday ${holiday}, would start: ${go.join(', ') || 'nothing'}`)
  const run = (c, a, cwd) => spawn(c, a, { cwd, detached: true, stdio: 'ignore', windowsHide: true }).unref()
  if (go.includes('s1')) { if (!s.rec) run('wscript.exe', [path.join(here, 'run-hidden.vbs')], here); else run('cmd.exe', ['/c', 'node s1-live.mjs >> ..\\data\\live\\console.log 2>&1 & node s1-rules10.mjs >> ..\\data\\live\\rules10-console.log 2>&1'], here) } // recorder already on: do not start a second one
  if (go.includes('rec')) run('cmd.exe', ['/c', 'node day-recorder.mjs >> ..\\data\\live\\day-recorder-console.log 2>&1'], here)
  if (go.includes('feed')) run('cmd.exe', ['/c', 'start', '', '/min', path.join(V0, 'auto-feed.bat')], V0)
  if (go.length) say(`was not running, started: ${go.join(', ')}`)
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main()
