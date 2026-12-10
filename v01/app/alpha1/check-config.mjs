// check-config.mjs - Risk #12 (operational drift): daily pre-open configuration check. Compares md5 of the frozen model + code with MANIFEST.json,
// checks the event file schema, and that the previous day's 1-minute history exists. Exit 1 + log line on any mismatch. Usage: node check-config.mjs [DAY]
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto'; import { fileURLToPath } from 'node:url'
const here = path.dirname(fileURLToPath(import.meta.url)); const V0 = process.env.V0_DIR ?? path.join(here, '..', '..', '..', '..', 'live-feed'), OUT = process.env.OUT_DIR ?? path.join(here, '..')
const DAY = process.argv[2] ?? new Date(Date.now() + 330 * 60_000).toISOString().slice(0, 10)
const md5 = (f) => crypto.createHash('md5').update(fs.readFileSync(path.join(here, f))).digest('hex')
const man = JSON.parse(fs.readFileSync(path.join(here, 'MANIFEST.json'), 'utf8')); const bad = []
for (const [f, h] of Object.entries(man.files)) { try { if (md5(f) !== h) bad.push(`${f} md5 changed`) } catch { bad.push(`${f} missing`) } }
const evf = path.join(OUT, 'data', `events-${DAY}.json`)
if (fs.existsSync(evf)) { const e = JSON.parse(fs.readFileSync(evf, 'utf8')); for (const k of man.event_schema) if (!(k in e)) bad.push(`events file lacks '${k}'`); if (e.status !== 'OK' && e.status !== 'FALLBACK') bad.push(`events status ${e.status}`) } else bad.push('events file missing')
const dayRoot = path.join(V0, 'data', 'kite', 'day'); const prior = fs.existsSync(dayRoot) ? fs.readdirSync(dayRoot).filter((d) => d < DAY).sort() : []
if (prior.length < 21) bad.push(`only ${prior.length} history days (need >= 21)`)
const line = `[${new Date().toISOString()}] alpha1 config ${DAY}: ${bad.length ? 'FAIL - ' + bad.join('; ') : 'OK'} (model ${man.files['engine-0915.json'].slice(0, 8)}, last history day ${prior.at(-1) ?? '-'})`
console.log(line); try { fs.appendFileSync((fs.mkdirSync(path.join(OUT, 'logs'), { recursive: true }), path.join(OUT, 'logs', `alpha1-${DAY}.log`)), line + '\n') } catch {}
process.exit(bad.length ? 1 : 0)
