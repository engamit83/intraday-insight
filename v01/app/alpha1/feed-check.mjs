// feed-check.mjs - V6 feed-continuity check (spec v01/discovery/V6-FEED-CHECK-SPEC.md, Copilot R-033 Q3). Runs after the close; reads only, writes data\feed-check-DAY.json.
// Usage: node feed-check.mjs DAY [ticks file]   exit code 0 = clean, 1 = not clean (gap in a critical window, ranking incomplete or day truncated), 2 = cannot check.
// v2 (Copilot R-034): separate verdicts for session / ranking / candidates / open trades, so a cut-off day without a stock list can never look healthy.
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib'; import readline from 'node:readline'; import { fileURLToPath } from 'node:url'
const here = path.dirname(fileURLToPath(import.meta.url)), V0 = process.env.V0_DIR ?? path.join(here, '..', '..', '..', '..', 'live-feed'), OUT = process.env.OUT_DIR ?? path.join(here, '..')
const LIM = { market: 15, symbol: 60, cover: 0.95, first: '09:15:05', last: '15:29:45' }
const DAY = process.argv[2] ?? new Date(Date.now() + 330 * 60_000).toISOString().slice(0, 10)
const sec = (t) => +t.slice(0, 2) * 3600 + +t.slice(3, 5) * 60 + +t.slice(6), tm = (s) => new Date(s * 1000).toISOString().slice(11, 19)
try {
  const tf = process.argv[3] ?? [path.join(V0, 'data', `ticks-${DAY}.csv`), path.join(V0, 'data', `ticks-${DAY}.csv.gz`)].find((f) => fs.existsSync(f)); if (!tf) throw new Error('no tick file')
  const list = JSON.parse(fs.readFileSync(path.join(OUT, 'data', `alpha1-list-${DAY}.json`), 'utf8')).list.map((x) => x.sym)
  const sf = fs.readFileSync(path.join(OUT, 'data', `alpha1-shadow-${DAY}.csv`), 'utf8').trim().split('\n'), h = sf[0].split(',')
  const trades = sf.slice(1).filter(Boolean).map((l) => Object.fromEntries(l.split(',').map((v, i) => [h[i], v])))
  const S = sec('09:15:00'), E = sec('15:30:00'), RK = sec('09:15:30')
  const syms = new Set(), early = new Set(), last = new Map(), marks = trades.flatMap((t) => [['entry', t.symbol, sec(t.entry_time)], ['exit', t.symbol, sec(t.exit_time)]]), ages = []
  const mk = [], sy = []; let prev = S, first = null, n = 0, head = true
  let input = fs.createReadStream(tf); if (tf.endsWith('.gz')) input = input.pipe(zlib.createGunzip())
  for await (const ln of readline.createInterface({ input, crlfDelay: Infinity })) {
    if (head) { head = false; continue }
    const i = ln.indexOf(','), t = sec(ln.slice(0, i)); if (!(t >= S) || t > E) continue
    const s = ln.slice(i + 1, ln.indexOf(',', i + 1)); n++; first ??= t; syms.add(s); if (t <= RK) early.add(s)
    if (t - prev >= LIM.market) mk.push([prev, t]); prev = Math.max(prev, t)
    if (list.includes(s)) { const p = last.get(s) ?? S; if (t - p >= LIM.symbol) sy.push([s, p, t]); for (const m of marks) if (m[1] === s && Math.abs(m[2] - t) < 0.002) ages.push({ what: m[0], sym: s, at: tm(t), previous_tick_s: +(t - p).toFixed(1) }); last.set(s, t) }
  }
  if (E - prev >= LIM.market) mk.push([prev, E]); for (const s of list) { const p = last.get(s) ?? S; if (E - p >= LIM.symbol) sy.push([s, p, E]) }
  const win = [['ranking', null, S, RK]]
  for (const s of list) { const t = trades.find((x) => x.symbol === s); if (!t) win.push(['waiting for entry', s, S, sec('13:00:00')]); else win.push(['before entry', s, S, sec(t.entry_time)], ['open trade', s, sec(t.entry_time), sec(t.exit_time)]) }
  const hits = []
  for (const [why, s, a, b] of win) { for (const [x, y] of mk) if (x < b && y > a) hits.push({ window: why, sym: s, gap: 'market', from: tm(x), to: tm(y), s: Math.round(y - x) })
    for (const [q, x, y] of sy) if (q === s && x < b && y > a && !mk.some(([c, d]) => c < y && d > x)) hits.push({ window: why, sym: s, gap: 'symbol', from: tm(x), to: tm(y), s: Math.round(y - x) }) }
  const cover = syms.size ? early.size / syms.size : 0; if (cover < LIM.cover) hits.push({ window: 'ranking', gap: 'coverage', value: +cover.toFixed(3) }); if (!(first <= sec(LIM.first))) hits.push({ window: 'ranking', gap: 'late start', from: first === null ? null : tm(first) })
  const lastT = prev, truncated = n === 0 || lastT < sec(LIM.last), H = (w) => hits.some((x) => x.window === w)
  const parts = { session: truncated ? 'TRUNCATED' : mk.length ? 'GAPS' : 'COMPLETE', ranking: H('ranking') ? 'FAIL' : 'OK',
    candidates: !list.length ? 'NONE LISTED' : H('waiting for entry') || H('before entry') ? 'GAP' : 'OK', open_trades: !trades.length ? 'NO TRADES' : H('open trade') ? 'GAP' : 'OK' }
  const noList = !list.length && mk.length > 0, clean = !truncated && !hits.length && !noList, verdict = truncated ? 'TRUNCATED DAY' : hits.length ? 'GAP IN WINDOW' : noList ? 'GAPS, NO LIST' : mk.length ? 'GAP OUTSIDE' : 'FEED OK'
  const out = { day: DAY, clean, verdict, parts, last_tick: tm(lastT), limits: LIM, ticks: n, symbols: syms.size, cover_091530: +cover.toFixed(3), market_gaps: mk.map(([a, b]) => ({ from: tm(a), reconnected: tm(b), s: Math.round(b - a) })), symbol_gaps: sy.map(([s, a, b]) => ({ sym: s, from: tm(a), to: tm(b), s: Math.round(b - a) })), listed: list, hits, uncertain_trades: [...new Set(hits.filter((x) => x.window === 'open trade' || x.window === 'before entry').map((x) => x.sym))], tick_age: ages }
  fs.writeFileSync(path.join(OUT, 'data', `feed-check-${DAY}.json`), JSON.stringify(out, null, 1)); console.log(`[feed-check ${DAY}] ${clean ? 'CLEAN' : 'NOT CLEAN'} (${verdict}) | ${Object.entries(parts).map(([k, v]) => `${k}: ${v}`).join(', ')} | market gaps ${out.market_gaps.map((g) => `${g.from}-${g.reconnected}`).join(' ') || 'none'} | in window ${hits.map((x) => `${x.sym ?? 'all'} ${x.window}`).join('; ') || 'none'} | symbols by 09:15:30 ${(cover * 100).toFixed(1)}%`)
  process.exitCode = clean ? 0 : 1
} catch (e) { console.log(`[feed-check ${DAY}] CANNOT CHECK - ${e.message} (day does not count)`); process.exitCode = 2 }
