// net-log.mjs - V0.1 internet-drop logger (Copilot R-034 Q3.1). Market days 09:00-15:35, every 10 s. RECORD ONLY: opens plain connections, no login, no token, no data sent.
// Finds WHERE the line breaks: laptop asleep | Wi-Fi/cable | router | internet provider | name lookup (DNS) | Zerodha only. Writes logs\net-DAY.log + data\net-DAY.json.
import fs from 'node:fs'; import path from 'node:path'; import net from 'node:net'; import os from 'node:os'; import dns from 'node:dns/promises'; import { execFile } from 'node:child_process'; import { fileURLToPath, pathToFileURL } from 'node:url'
const here = path.dirname(fileURLToPath(import.meta.url)), EVERY = 10_000, END = process.env.NET_END ?? '15:35', HOST = 'ws.kite.trade', WIN = process.platform === 'win32'
const ist = () => new Date(Date.now() + 330 * 60_000), DAY = ist().toISOString().slice(0, 10)
// pure: what does one set of answers mean? p = { adapter, router: true|false|null(unknown), ip, dns, kite }
export function classify(p) {
  if (!p.adapter) return 'NO WI-FI/CABLE'
  if (p.ip) return p.dns ? (p.kite ? 'OK' : 'ZERODHA ONLY') : 'DNS ONLY'
  if (p.router === false) return 'ROUTER NOT REACHED'
  return p.router ? 'PROVIDER DOWN' : 'INTERNET DOWN (router unknown)'
}
const cmd = (f, a) => new Promise((r) => { try { execFile(f, a, { windowsHide: true, timeout: 4000 }, (e, o) => r({ ok: !e, out: String(o ?? '') })) } catch { r({ ok: false, out: '' }) } })
const tcp = (host, port, ms = 3000) => new Promise((r) => { const s = net.connect({ host, port }); const end = (v) => { s.destroy(); r(v) }; s.setTimeout(ms, () => end(false)); s.on('connect', () => end(true)); s.on('error', (e) => end(e.code === 'ECONNREFUSED' ? 'refused' : false)) })
const adapterUp = () => Object.values(os.networkInterfaces()).flat().some((i) => i && !i.internal && i.family === 'IPv4' && !i.address.startsWith('169.254.'))
const gateway = async () => { const { out } = WIN ? await cmd('route', ['print', '-4', '0.0.0.0']) : await cmd('ip', ['route', 'show', 'default']); return (WIN ? /0\.0\.0\.0\s+0\.0\.0\.0\s+(\d+\.\d+\.\d+\.\d+)/ : /via (\d+\.\d+\.\d+\.\d+)/).exec(out)?.[1] ?? null }
const ping = async (h) => (await cmd('ping', WIN ? ['-n', '1', '-w', '1000', h] : ['-c', '1', '-W', '1', h])).ok
const wifi = async () => { if (!WIN) return ''; const { out } = await cmd('netsh', ['wlan', 'show', 'interfaces']); const g = (k) => new RegExp(`^\\s*${k}\\s*:\\s*(.+)$`, 'mi').exec(out)?.[1]?.trim(); return `wifi ${g('State') ?? '-'} signal ${g('Signal') ?? '-'}` } // state + signal only, never the network's name
let gw = null, kiteIp = null, gwPings = null
async function probe() {
  const adapter = adapterUp(), res = new dns.Resolver({ timeout: 2500, tries: 1 })
  const [a, b, d] = await Promise.all([tcp('1.1.1.1', 443), tcp('8.8.8.8', 443), res.resolve4(HOST).catch(() => null)])
  if (d?.length) kiteIp = d[0]
  const kite = kiteIp ? (await tcp(kiteIp, 443)) === true : false, p = { adapter, ip: !!(a || b || kite), dns: !!d?.length, kite, router: null }
  if (!p.ip && gw) { const ok = (await ping(gw)) || !!(await tcp(gw, 80, 1500)) || !!(await tcp(gw, 53, 1500)); p.router = ok ? true : gwPings ? false : null }
  return p
}
async function main() {
  const logDir = path.join(here, 'logs'), dataDir = path.join(here, 'data'); fs.mkdirSync(logDir, { recursive: true }); fs.mkdirSync(dataDir, { recursive: true })
  const HB = path.join(logDir, 'net-log.alive'); try { if (Date.now() - fs.statSync(HB).mtimeMs < 60_000) return } catch {}
  const say = (s) => { try { fs.appendFileSync(path.join(logDir, `net-${DAY}.log`), `[${ist().toISOString().slice(11, 19)}] ${s}\n`) } catch {} }
  gw = await gateway(); gwPings = gw ? (await ping(gw)) || !!(await tcp(gw, 80, 1500)) || !!(await tcp(gw, 53, 1500)) : null
  say(`start | router ${gw ? (gwPings ? 'found and answers' : 'found but never answers (router faults cannot be told apart)') : 'not found'} | ${await wifi()}`)
  const ev = []; let state = null, since = Date.now(), last = Date.now(), n = 0, ok = 0
  const close = (t) => { if (state && state !== 'OK') ev.push({ state, from: new Date(since + 330 * 60_000).toISOString().slice(11, 19), to: new Date(t + 330 * 60_000).toISOString().slice(11, 19), s: Math.round((t - since) / 1000) }) }
  const save = () => { const by = {}; for (const e of ev) { by[e.state] ??= { times: 0, seconds: 0 }; by[e.state].times++; by[e.state].seconds += e.s }; fs.writeFileSync(path.join(dataDir, `net-${DAY}.json`), JSON.stringify({ day: DAY, checks: n, ok, now: state, by, events: ev }, null, 1)) }
  while (ist().toISOString().slice(0, 10) === DAY && ist().toISOString().slice(11, 16) < END) {
    const t0 = Date.now(); if (t0 - last > 45_000) { ev.push({ state: 'LAPTOP ASLEEP OR FROZEN', from: new Date(last + 330 * 60_000).toISOString().slice(11, 19), to: new Date(t0 + 330 * 60_000).toISOString().slice(11, 19), s: Math.round((t0 - last) / 1000) }); say(`! no check for ${Math.round((t0 - last) / 1000)} s - laptop asleep or frozen`) }
    last = t0; try { fs.writeFileSync(HB, String(process.pid)) } catch {}
    const p = await probe(), s = classify(p); n++; if (s === 'OK') ok++
    if (s !== state) { close(t0); say(`${state ?? '-'} -> ${s}${s === 'OK' ? '' : ` | ${JSON.stringify(p)} | ${await wifi()}`}`); state = s; since = t0; save(); if (s === 'OK') gw = (await gateway()) ?? gw }
    if (n % 30 === 0) save()
    await new Promise((r) => setTimeout(r, Math.max(500, EVERY - (Date.now() - t0))))
  }
  close(Date.now()); state = null; save(); say(`end | checks ${n}, ok ${ok}, drops ${ev.length}`)
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main().then(() => process.exit(0))
