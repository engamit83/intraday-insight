// V0.4 FULL-DAY OPTION RECORDER (Amit 29 Dec 2026 17:19: "save every tick for all stocks for these options for whole day, so tomorrow other strategy comes we can test it like live").
// RECORD ONLY: no trades, no orders. A separate program: it never touches s1-live.mjs or its files.
// S1 records 09:00-09:40 (ticks-DAY.csv.gz). This one takes over at 09:39:50 (10 s overlap) until 15:30:30, SAME columns:
//   v04\data\live\DAY\opt-ticks-DAY-HH.csv.gz (one file per hour), contracts-DAY.csv (all contracts of the expiry), day-recorder-DAY.log
// Zerodha allows 3 connections: V0 = 1, V0.4 = 1 (S1 first, then this one; 3 only during the 10 s overlap).
// Strikes: ATM +/-2 of yesterday's close, of today's open and of the price now; every 5 min new strikes are added when the price moves; none is dropped.
// Drop / silence -> reconnect. Login missing -> waits until 15:00. Disk below 10 GB free -> stops, so V0's own recording is never at risk.
import fs from 'node:fs'
import path from 'node:path'
import zlib from 'node:zlib'
import { createRequire } from 'node:module'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { istDay, parseInstruments, nearestStrikes, chooseExpiry } from './s1-live.mjs'
const here = path.dirname(fileURLToPath(import.meta.url)), T = (h, m, s = 0) => h * 3600 + m * 60 + s, sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const HEAD = 'recv_ms,token,symbol,ltp,ltq,atp,vol,tot_buy,tot_sell,open,high,low,prev_close,ltt,oi,oi_high,oi_low,ex_ts,' + Array.from({ length: 5 }, (_, i) => `b${i + 1}q,b${i + 1}p,b${i + 1}n`).join(',') + ',' + Array.from({ length: 5 }, (_, i) => `a${i + 1}q,a${i + 1}p,a${i + 1}n`).join(',') + '\n'
const LIMIT = 2990, BAND = 2, MINFREE = 10e9

// same fields and order as s1-live.mjs
export function parsePacket(p) {
  const len = p.length; if (len < 44) return null
  const f = [p.readInt32BE(8), p.readInt32BE(12) / 100, p.readInt32BE(16), p.readInt32BE(20), p.readInt32BE(24), p.readInt32BE(28) / 100, p.readInt32BE(32) / 100, p.readInt32BE(36) / 100, p.readInt32BE(40) / 100]
  const ext = len >= 64 ? [p.readInt32BE(44), p.readInt32BE(48), p.readInt32BE(52), p.readInt32BE(56), p.readInt32BE(60)] : ['', '', '', '', '']
  const dep = []; if (len >= 184) for (let d = 0; d < 10; d++) { const q = 64 + d * 12; dep.push(p.readInt32BE(q), p.readInt32BE(q + 4) / 100, p.readInt16BE(q + 8)) }
  return { tok: p.readInt32BE(0), ltp: p.readInt32BE(4) / 100, rest: [...f, ...ext, ...dep] }
}

export async function record(o) { // everything outside is passed in, so the test can use a fake server and clock
  const { OUT, DAY, now, login, fetchFn, connect, say, free, START = T(9, 39, 50), END = T(15, 30, 30), wait = sleep, tickMs = 1000, idleMs = 60_000 } = o
  let L = login()
  while (!L && now() < T(15, 0)) { await wait(20_000); L = login() }
  if (!L) { say('No Zerodha login for today - nothing recorded.'); return 0 }
  const s1Runs = () => fs.existsSync(path.join(OUT, `ticks-${DAY}.csv.gz`))
  while (now() < START && !(now() > T(9, 21) && !s1Runs())) await wait(Math.min(5000, Math.max(50, (START - now()) * 1000))) // S1 did not record today -> start at once
  if (now() >= END) { say('Market closed - nothing to do.'); return 0 }
  if (free() < MINFREE) { say(`! Only ${(free() / 1e9).toFixed(1)} GB free on the disk - not recording.`); return 0 }
  say(`Free disk space ${(free() / 1e9).toFixed(1)} GB.`)
  const get = async (url) => { for (let i = 0; i < 6; i++) { L = login() || L; const r = await fetchFn(url, { headers: { 'X-Kite-Version': '3', Authorization: `token ${L.key}:${L.token}` }, signal: AbortSignal.timeout(60_000) }).catch(() => null); if (r?.ok) return r; await wait(2000 * (i + 1)) } throw new Error('request failed: ' + url.split('?')[0]) }
  const nfo = parseInstruments(await (await get('https://api.kite.trade/instruments/NFO')).text()), nse = parseInstruments(await (await get('https://api.kite.trade/instruments/NSE')).text())
  const eq = new Map(nse.filter((i) => i.type === 'EQ').map((i) => [i.ts, i])), opts = nfo.filter((i) => i.seg === 'NFO-OPT' && (i.type === 'CE' || i.type === 'PE') && eq.has(i.name))
  const EXP = chooseExpiry(opts.map((x) => x.expiry), DAY), chain = opts.filter((x) => x.expiry === EXP), names = [...new Set(chain.map((x) => x.name))].sort()
  fs.writeFileSync(path.join(OUT, `contracts-${DAY}.csv`), 'token,symbol,name,strike,type,expiry,lot\n' + chain.map((c) => [c.token, c.ts, c.name, c.strike, c.type, c.expiry, c.lot].join(',')).join('\n') + '\n')
  const by = new Map(names.map((n) => [n, chain.filter((c) => c.name === n)])), strikes = new Map(names.map((n) => [n, [...new Set(by.get(n).map((c) => c.strike))].sort((a, b) => a - b)]))
  const q = await (await get('https://api.kite.trade/quote?' + names.slice(0, 500).map((n) => 'i=' + encodeURIComponent('NSE:' + n)).join('&'))).json()
  const sym = new Map(), px = new Map(), stockOf = new Map()
  for (const n of names) { sym.set(eq.get(n).token, n); stockOf.set(eq.get(n).token, n) }
  let full = false
  const want = (n, price) => { const add = []; if (!(price > 0)) return add; const near = new Set(nearestStrikes(strikes.get(n), price, BAND)); for (const c of by.get(n)) if (near.has(c.strike) && !sym.has(c.token)) { if (sym.size >= LIMIT) { if (!full) say('! 3000-instrument limit reached - no more strikes added today.'); full = true; break } sym.set(c.token, c.ts); add.push(c.token) } return add }
  for (const f of [(d) => d?.ohlc?.close, (d) => d?.ohlc?.open, (d) => d?.last_price]) for (const n of names) want(n, f(q.data?.['NSE:' + n]))
  say(`${names.length} stocks + ${sym.size - names.length} options, expiry ${EXP}.`)
  // hourly files
  let gz = null, hour = null, ticks = 0, lastTick = 0; const closing = []
  const file = () => { const h = String(Math.floor(now() / 3600)).padStart(2, '0'); if (h === hour) return gz; shut(); hour = h; let f = path.join(OUT, `opt-ticks-${DAY}-${h}.csv.gz`); for (let i = 2; fs.existsSync(f); i++) f = path.join(OUT, `opt-ticks-${DAY}-${h}-${i}.csv.gz`); gz = zlib.createGzip(); const w = fs.createWriteStream(f); closing.push(new Promise((r) => { w.on('close', r); w.on('error', (e) => { say('! file problem: ' + e.message); r() }) })); gz.pipe(w); gz.write(HEAD); return gz }
  const shut = () => { if (gz) gz.end(); gz = null }
  const onMsg = (data) => {
    const buf = Buffer.isBuffer(data) ? data : Buffer.from(data); if (buf.length < 4) return
    const n = buf.readInt16BE(0), recv = Date.now(); let p = 2, out = ''
    for (let k = 0; k < n && p + 2 <= buf.length; k++) { const len = buf.readInt16BE(p); p += 2; if (len < 8 || p + len > buf.length) break; const x = parsePacket(buf.subarray(p, p + len)); p += len; if (!x) continue; if (stockOf.has(x.tok)) px.set(stockOf.get(x.tok), x.ltp); out += [recv, x.tok, sym.get(x.tok) || x.tok, x.ltp, ...x.rest].join(',') + '\n'; ticks++ }
    if (out) { lastTick = Date.now(); file().write(out) }
  }
  let tries = 0, stop = false, lastSay = -999, lastAdd = now()
  while (!stop && now() < END) {
    L = login() || L; const before = ticks
    await new Promise((done) => {
      const ws = connect(L); let over = false; lastTick = Date.now()
      const sub = (t) => { for (let i = 0; i < t.length; i += 500) { const a = t.slice(i, i + 500); ws.send(JSON.stringify({ a: 'subscribe', v: a })); ws.send(JSON.stringify({ a: 'mode', v: ['full', a] })) } }
      const fin = (why) => { if (over) return; over = true; clearInterval(timer); say(why); try { ws.terminate() } catch { /* ignore */ } done() }
      let open = false
      const timer = setInterval(() => {
        const s = now()
        if (s >= END) { stop = true; return fin('Market closed - stopping.') }
        if (Date.now() - lastTick > idleMs) return fin('! no data - reconnecting.')
        if (open && s - lastAdd >= 300) { lastAdd = s; const add = names.flatMap((n) => want(n, px.get(n))); if (add.length) { sub(add); say(`${add.length} new strikes added (price moved), total ${sym.size}.`) } }
        if (s - lastSay >= 900) { lastSay = s; say(`ticks so far ${ticks}`); if (free() < MINFREE) { stop = true; fin('! Disk nearly full - recording stopped.') } }
      }, tickMs)
      ws.on('open', () => { open = true; say('Connected to Zerodha.'); sub([...sym.keys()]) }); ws.on('message', onMsg)
      ws.on('error', (e) => fin('! connection problem: ' + String(e.message).replace(/access_token=[^&\s]+/g, 'access_token=***'))); ws.on('close', (c) => fin(`Disconnected (code ${c}).`))
    })
    if (stop) break
    tries = ticks > before ? 0 : tries + 1; await wait([3, 10, 30, 60][Math.min(tries, 3)] * 1000)
  }
  shut(); await Promise.all(closing); say(`DONE: ${ticks} ticks recorded, free disk space ${(free() / 1e9).toFixed(1)} GB.`); return ticks
}

async function main() {
  const V0 = path.resolve(here, '..', '..', '..', 'live-feed'), DAY = istDay(), OUT = path.join(here, '..', 'data', 'live', DAY); fs.mkdirSync(OUT, { recursive: true })
  const now = () => Math.floor(Date.now() / 1000 + 19800) % 86400
  const say = (m) => { const s = now(), l = `[${[s / 3600, s / 60 % 60, s % 60].map((x) => String(Math.floor(x)).padStart(2, '0')).join(':')}] ${m}`; console.log(l); try { fs.appendFileSync(path.join(OUT, `day-recorder-${DAY}.log`), l + '\n') } catch { /* ignore */ } }
  say('V0.4 full-day option recorder start - record only, no orders.')
  let key = process.env.KITE_API_KEY // program use only, never printed
  try { key ||= fs.readFileSync(path.join(V0, '.env'), 'utf8').match(/^\s*KITE_API_KEY\s*=\s*(.*?)\s*$/m)?.[1].replace(/^["']|["']$/g, '') } catch { /* below */ }
  if (!key) return say('KITE_API_KEY missing - stop.')
  const login = () => { try { const j = JSON.parse(fs.readFileSync(path.join(V0, 'data', 'kite-token.json'), 'utf8')); return j.access_token && Date.parse(j.saved) >= Date.parse(`${DAY}T06:00:00+05:30`) ? { key, token: j.access_token } : null } catch { return null } }
  const WS = createRequire(path.join(V0, 'package.json'))('ws')
  const connect = (l) => new WS(`wss://ws.kite.trade?api_key=${encodeURIComponent(l.key)}&access_token=${encodeURIComponent(l.token)}`)
  const free = () => { try { const s = fs.statfsSync(OUT); return s.bavail * s.bsize } catch { return Infinity } }
  for (let i = 0; i < 5; i++) { try { await record({ OUT, DAY, now, login, fetchFn: fetch, connect, say, free }); return } catch (e) { say('! ' + String(e.message).replace(/access_token=[^&\s]+/g, 'access_token=***')); await sleep(60_000) } }
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main().then(() => process.exit(0))
