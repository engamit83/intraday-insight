// Night shutdown (owner 8 Dec 23:19): after 22:00, shut the laptop down ONLY when V0, V0.1 and V0.2 have all finished their night work.
// Each chat writes night\done-<v0|v01|v02>-YYYY-MM-DD when its last work of the night is done and nothing else is scheduled before morning.
// Missing any marker -> wait (checked every 15 min by the Windows task "Night-Shutdown", 22:00-05:00). Shutdown gives a 5-minute warning (cancel: shutdown /a).
import fs from 'node:fs'; import path from 'node:path'; import { execFile } from 'node:child_process'; import { fileURLToPath } from 'node:url'
const HERE = path.dirname(fileURLToPath(import.meta.url)); const LOG = path.join(HERE, 'night-shutdown.log')
const now = new Date(); const hh = now.getHours()
const ymd = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
const log = (s) => fs.appendFileSync(LOG, `[${ymd(now)} ${now.toTimeString().slice(0, 8)}] ${s}\n`)
if (hh >= 5 && hh < 22) process.exit(0)                                  // only between 22:00 and 05:00
const day = hh >= 22 ? ymd(now) : ymd(new Date(now.getTime() - 86400000)) // after midnight = previous evening's session
const flag = path.join(HERE, `shutdown-started-${day}`)
if (fs.existsSync(flag)) process.exit(0)
const need = ['v0', 'v01', 'v02'], missing = need.filter((v) => !fs.existsSync(path.join(HERE, `done-${v}-${day}`)))
if (missing.length) { log(`waiting - not finished yet: ${missing.join(', ')}`); process.exit(0) }
fs.writeFileSync(flag, now.toISOString())
log('all three finished (V0, V0.1, V0.2) - shutting down in 5 minutes (cancel: shutdown /a)')
execFile('shutdown', ['/s', '/t', '300', '/c', 'V0, V0.1 and V0.2 finished tonight - laptop shuts down in 5 minutes. To cancel: open Run and type  shutdown /a'], (e) => { if (e) log('shutdown command failed: ' + e.message) })
