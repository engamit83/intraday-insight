// test-both-lines.mjs (28 Dec, owner 13 Dec 21:37): the feed uses whichever broker is logged in. Fake Zerodha + fake Sharekhan + fake gateway;
// nothing real is contacted. Run: node test-both-lines.mjs [FEED=other-feed.mjs]
import http from 'node:http'
import os from 'node:os'
import path from 'node:path'
import fs from 'node:fs'
import { spawn } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { WebSocketServer } from 'ws'
const here = path.dirname(fileURLToPath(import.meta.url)), FEED = process.env.FEED || 'feed.mjs'
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const K1 = 'FAKE-KITE-ONE-111', K2 = 'FAKE-KITE-TWO-222', SH = 'FAKE-SHAREKHAN-333'
function full(token, ltp, vol) { const p = Buffer.alloc(184); p.writeInt32BE(token, 0); p.writeInt32BE(Math.round(ltp * 100), 4); p.writeInt32BE(vol, 16); p.writeInt32BE(5000, 20); p.writeInt32BE(7000, 24); p.writeInt32BE(119000, 40); return p }
function frame(ps) { const h = Buffer.alloc(2); h.writeInt16BE(ps.length, 0); return Buffer.concat([h, ...ps.flatMap((p) => { const l = Buffer.alloc(2); l.writeInt16BE(p.length, 0); return [l, p] })]) }

async function world(opts, steps) {
  const S = { kiteOk: new Set([K1, K2]), kitePrices: true, phone: null, sh: false, ...opts }
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'both-')), tokenFile = path.join(tmp, 'kite-token.json')
  const login = (t) => fs.writeFileSync(tokenFile, JSON.stringify({ access_token: t, saved: new Date().toISOString() }))
  if (S.laptop) login(S.laptop)
  const socks = new Set(), calls = []
  const ks = http.createServer(), kw = new WebSocketServer({ noServer: true })
  ks.on('upgrade', (req, sock, head) => {
    const tok = new URL(req.url, 'http://x').searchParams.get('access_token')
    if (!S.kiteOk.has(tok)) { sock.end('HTTP/1.1 403 Forbidden\r\nContent-Length: 0\r\nConnection: close\r\n\r\n'); return }
    kw.handleUpgrade(req, sock, head, (ws) => { socks.add(ws); let n = 0
      const t = setInterval(() => { n++; if (S.kitePrices) ws.send(frame([full(738561, 1200 + n, 1000 + n)])) }, 100); ws.on('close', () => { clearInterval(t); socks.delete(ws) }) })
  }); await new Promise((r) => ks.listen(0, r))
  const sw = new WebSocketServer({ port: 0 }); await new Promise((r) => sw.on('listening', r))
  sw.on('connection', (ws) => { let n = 0; const t = setInterval(() => { n++; ws.send(JSON.stringify({ action: 'feed', data: [{ key: 'NC2885', ltp: 1200 + n, volume: 1000 + n }] })) }, 100); ws.on('close', () => clearInterval(t)) })
  const api = http.createServer((_q, res) => { res.writeHead(200); res.end('instrument_token,exchange_token,tradingsymbol,name,last_price,expiry,strike,tick_size,lot_size,instrument_type,segment,exchange\n738561,2885,RELIANCE,"R",0,,0,0.1,1,EQ,NSE,NSE\n' + 'x,'.repeat(12).repeat(900)) }); await new Promise((r) => api.listen(0, r))
  const gw = http.createServer((q, res) => { let b = ''; q.on('data', (c) => (b += c)); q.on('end', () => { const a = JSON.parse(b || '{}').action; calls.push(a)
    const out = (c, o) => { res.writeHead(c, { 'content-type': 'application/json' }); res.end(JSON.stringify(o)) }
    if (a === 'kite_token') return S.phone ? out(200, { accessToken: S.phone, savedAt: new Date().toISOString() }) : out(409, { error: 'NO_KITE_LOGIN' })
    if (a === 'token') return S.sh ? out(200, { accessToken: SH, symbols: { RELIANCE: 2885 }, unresolved: [] }) : out(409, { error: 'NO_VALID_SHAREKHAN_TOKEN' })
    out(200, { ok: true, trades: [] }) }) }); await new Promise((r) => gw.listen(0, r))
  const u = (s, p = 'http') => `${p}://127.0.0.1:${s.address().port}`
  const child = spawn(process.execPath, [FEED], { cwd: here, env: { ...process.env, SIP: '0', GATEWAY_URL: u(gw), FEED_TOKEN: 'f'.repeat(64), FEED_SOURCE: '', KITE_API_KEY: 'k1', KITE_TOKEN_FILE: tokenFile,
    KITE_WS_URL: u(ks, 'ws'), KITE_API_URL: u(api), SHAREKHAN_WS_URL: `ws://127.0.0.1:${sw.address().port}`, RECORD_DIR: tmp, TEST_IGNORE_MARKET_HOURS: '1',
    STATUS_EVERY_MS: '1000', NO_PRICE_RECONNECT_MS: '2000', BROKER_BAD_MS: '15000', UPGRADE_CHECK_MS: '1000', ...S.env } })
  let out = ''; child.stdout.on('data', (d) => (out += d)); child.stderr.on('data', (d) => (out += d))
  const W = { S, login, calls, out: () => out, seen: (t) => out.includes(t), dropKite: () => { for (const s of socks) s.terminate() }, ticks: () => fs.readdirSync(tmp).filter((n) => n.startsWith('ticks-')).reduce((a, n) => a + fs.readFileSync(path.join(tmp, n), 'utf8').split('\n').length, 0),
    until: async (t, ms) => { const e = Date.now() + ms; while (Date.now() < e) { if (out.includes(t)) return true; await sleep(100) } return false } }
  let r; try { r = await steps(W) } finally { child.kill('SIGKILL'); await sleep(100); for (const s of [ks, api, gw]) { s.closeAllConnections?.(); s.close() } sw.clients.forEach((c) => c.terminate()); sw.close(); fs.rmSync(tmp, { recursive: true, force: true }) }
  if ([K1, K2, SH].some((t) => out.includes(t))) r = 'a login token was printed'
  return r === true ? true : `${r}\n${out}`
}
const Z = 'Connected to Zerodha live feed.', X = 'Connected to Sharekhan live feed.'
const T = [
  ['only Sharekhan logged in -> Sharekhan, prices recorded, nothing uploaded', { sh: true }, async (w) => (await w.until(X, 9000)) && (await sleep(2500), w.ticks() > 5) && !w.seen(Z) && (await sleep(4000), !w.calls.includes('candles'))],
  ['only Zerodha logged in -> Zerodha, Sharekhan never asked', { laptop: K1 }, async (w) => (await w.until(Z, 9000)) && (await sleep(2500), w.ticks() > 5) && !w.calls.includes('token')],
  ['both logged in -> Zerodha first', { laptop: K1, sh: true }, async (w) => (await w.until(Z, 9000)) && !w.seen(X) && !w.calls.includes('token')],
  ['phone Zerodha login + Sharekhan -> Zerodha', { phone: K1, sh: true }, async (w) => (await w.until(Z, 9000)) && !w.seen(X)],
  ['nobody logged in -> says so, retries, takes Sharekhan when it appears', { }, async (w) => { if (!(await w.until('No Zerodha or Sharekhan login', 6000))) return 'no message'; w.S.sh = true; return w.until(X, 20000) }],
  ['on Sharekhan before 09:13, Zerodha login appears -> changes to Zerodha', { sh: true, env: { TEST_UPGRADE: '1' } }, async (w) => { if (!(await w.until(X, 9000))) return 'no sh'; w.S.phone = K1; return w.until(Z, 12000) }],
  ['on Sharekhan after 09:13, Zerodha login appears -> healthy line is NOT dropped', { sh: true, late: true }, async (w) => { if (!(await w.until(X, 9000))) return 'no sh'; w.S.phone = K1; await sleep(5000); return !w.seen(Z) }],
  ['Zerodha refuses the login -> Sharekhan', { laptop: K1, kiteOk: new Set(), sh: true }, async (w) => w.until(X, 20000)],
  ['refused laptop login, newer phone login -> Zerodha with the new one', { laptop: K1, kiteOk: new Set([K2]), phone: K2 }, async (w) => w.until(Z, 40000)],
  ['Zerodha connected but no prices twice -> Sharekhan', { laptop: K1, kitePrices: false, sh: true }, async (w) => w.until(X, 40000)],
  ['Zerodha drops for a moment -> back on Zerodha', { laptop: K1, sh: true }, async (w) => { if (!(await w.until(Z, 9000))) return 'no z'; await sleep(1500); w.dropKite(); await sleep(9000); return w.out().split(Z).length >= 3 && !w.seen(X) }],
  ['Zerodha dies in the day -> Sharekhan takes over, prices go on', { laptop: K1, sh: true }, async (w) => { if (!(await w.until(Z, 9000))) return 'no z'; await sleep(1500); w.S.kiteOk = new Set(); w.dropKite(); if (!(await w.until(X, 30000))) return 'no sh'; const a = w.ticks(); await sleep(4500); return w.ticks() > a }],
  ['FEED_SOURCE=zerodha (undo) -> never Sharekhan', { sh: true, env: { FEED_SOURCE: 'zerodha' } }, async (w) => { await sleep(7000); return w.seen('No Zerodha login for today') && !w.calls.includes('token') }],
]
const hour = new Date(Date.now() + 330 * 60_000).toISOString().slice(11, 16)
const res = await Promise.all(T.map(async ([n, o, f], i) => { await sleep(i * 250); if (o.late && hour < '09:13') return [n, 'SKIPPED (clock before 09:13)']; return [n, await world(o, f)] }))
let bad = 0; for (const [n, r] of res) { if (r === true) console.log('  ok  ' + n); else { bad++; console.log('  FAIL ' + n + '\n' + String(r).slice(0, 1800)) } }
console.log(`\n${T.length - bad} of ${T.length} checks passed.`); process.exit(bad ? 1 : 0)
