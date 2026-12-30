// v04/tools/r10-past.mjs - THE 10 LOCKED RULES on PAST days, 1-minute candles = HINT ONLY (Amit 30 Dec 15:58 + 16:02). Prices only, no orders.
// Step 1 (needs today's login, once): each stock's 15-minute candles -> v04\data\s1\stocks15\SYM.csv. Step 2: test, local files only.
// LIMITS: first candle = the first MINUTE (rules 4,5,7,8 want 30 s); entry = in the 09:16 minute; no buyers/sellers in old data -> rules 1+6 = option traded >= 1 lot in the first minute;
// one minute holds both stop and target -> stop is taken. Rule 3 = yesterday's LAST 15-min candle (15:00-15:15 before 7 Dec 2026, when trading ended 15:15; then 15:15-15:30).
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { simulate } from './s1-past.mjs'
import { groupOf, groupLines } from '../app/s1-rules10.mjs'
const here = path.dirname(fileURLToPath(import.meta.url)), S1 = process.env.S1_DIR || path.join(here, '..', 'data', 's1'), C15 = path.join(S1, 'stocks15')
const V0 = process.env.V0_LIVE_FEED_DIR || 'D:\\intraday\\live-feed', sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const rd = (f) => fs.existsSync(f) ? fs.readFileSync(f, 'utf8').trim().split(/\r?\n/).slice(1).filter(Boolean).map((l) => l.split(',')) : []
const names = (EXP) => Object.entries(JSON.parse(fs.readFileSync(path.join(S1, EXP, 'manifest.json'), 'utf8')).stocks)
async function download() {
  const want = [...new Set(['2026-12-29', '2027-01-25'].flatMap((e) => names(e).map(([n]) => n)))].filter((n) => !fs.existsSync(path.join(C15, n + '.csv'))); if (!want.length) return
  fs.mkdirSync(C15, { recursive: true }); let KEY = process.env.KITE_API_KEY // read by this program only, never printed
  for (const l of fs.readFileSync(path.join(V0, '.env'), 'utf8').split(/\r?\n/)) { const m = l.match(/^\s*KITE_API_KEY\s*=\s*(.*?)\s*$/); if (m) KEY ||= m[1].replace(/^["']|["']$/g, '') }
  const H = { 'X-Kite-Version': '3', Authorization: `token ${KEY}:${JSON.parse(fs.readFileSync(path.join(V0, 'data', 'kite-token.json'), 'utf8')).access_token}` }
  const get = async (u) => { for (let i = 0; i < 4; i++) { const r = await fetch('https://api.kite.trade' + u, { headers: H, signal: AbortSignal.timeout(60_000) }).catch(() => null); if (r?.status === 403) throw new Error('403 login expired'); if (r?.ok) return r; await sleep(1500 * (i + 1)) } return null }
  const tok = new Map((await (await get('/instruments/NSE')).text()).split('\n').slice(1).map((l) => l.split(',')).filter((p) => p[9] === 'EQ').map((p) => [p[2], p[0]]))
  let n = 0; for (const s of want) { const r = tok.has(s) && await get(`/instruments/historical/${tok.get(s)}/15minute?from=2026-11-16+09:15:00&to=2026-12-29+15:30:00`), c = r ? (await r.json()).data?.candles ?? [] : []
    if (c.length) fs.writeFileSync(path.join(C15, s + '.csv'), 'time,open,high,low,close,volume\n' + c.map((x) => [x[0].slice(0, 16), ...x.slice(1, 6)].join(',')).join('\n') + '\n'); if (++n % 50 === 0) console.log(`15-min candles ${n} of ${want.length}`); await sleep(350) }
}
function load(EXP) {
  const DIR = path.join(S1, EXP), files = new Map(), all = []
  for (const f of fs.readdirSync(path.join(DIR, 'options'))) { const m = f.match(/^(.+?)(\d{2}[A-Z]{3})(\d+(?:\.\d+)?)(CE|PE)\.csv$/); if (m) { if (!files.has(m[1])) files.set(m[1], []); files.get(m[1]).push([+m[3], m[4], f]) } }
  for (const [name, info] of names(EXP)) {
    const by = (rows) => { const m = new Map(); for (const p of rows) { const d = p[0].slice(0, 10); if (!m.has(d)) m.set(d, new Map()); m.get(d).set(p[0].slice(11, 16), { o: +p[1], h: +p[2], l: +p[3], c: +p[4], v: +p[5] }) } return m }
    const day = rd(path.join(DIR, 'stocks', name + '-day.csv')), min = by(rd(path.join(DIR, 'stocks', name + '-min.csv'))), m15 = by(rd(path.join(C15, name + '.csv'))), opt = new Map()
    for (const [k, ty, f] of files.get(name) ?? []) for (const [d, m] of by(rd(path.join(DIR, 'options', f)))) { if (!opt.has(d)) opt.set(d, new Map()); const x = opt.get(d); if (!x.has(k)) x.set(k, { CE: new Map(), PE: new Map() }); x.get(k)[ty] = m }
    for (const [d, x] of opt) for (const v of x.values()) for (const t of ['CE', 'PE']) { const c = v[t].get('09:15'); if (c && c.v < info.lot) c.v = 0 } // rough rules 1+6
    for (let i = 1; i < day.length; i++) { const D = day[i][0].slice(0, 10), P = day[i - 1][0].slice(0, 10), pc = [...(m15.get(P) ?? [])].filter(([h]) => h < '15:30').sort((a, b) => a[0] < b[0] ? -1 : 1).at(-1), s15 = min.get(D)?.get('09:15'); if (!s15 || D < '2026-11-25') continue
      all.push({ D, name, pct: +(100 * (s15.c / +day[i - 1][4] - 1)).toFixed(3), prevClose: +day[i - 1][4], min: min.get(D), opt: opt.get(D) ?? new Map(), lot: info.lot, open: s15.o, pc: pc?.[1], pcAt: pc?.[0] }) }
  }
  return all
}
export function trade(x, slip) {
  const r = { day: x.D, name: x.name, pct: x.pct, rules: {}, lot: x.lot }
  if (!x.pc) return { ...r, status: 'no', reason: 'rule 3 not checked' }
  if (x.open >= x.pc.l && x.open <= x.pc.h) return { ...r, status: 'no', reason: 'rule 3' }
  const t = simulate({ prevClose: x.prevClose, min: x.min, opt: x.opt, lot: x.lot, slip }); if (t.status !== 'closed') return { ...r, ...t, status: 'no', reason: t.reason.startsWith('doji') ? 'rule 5' : /liquid|no option/.test(t.reason) ? 'rule 6' : /not broken/.test(t.reason) ? 'rule 7' : t.reason }
  const om = x.opt.get(t.strike)[t.side]; let b = 0; for (let m = 16; `09:${m}` < t.exitTime; m++) b = Math.max(b, om.get(`09:${m}`)?.h ?? 0)
  const g = { ...r, ...t, status: 'trade', stopPct: +(100 * (1 - t.L / t.entry)).toFixed(1), best: b ? +(100 * (b / t.entry - 1)).toFixed(1) : 0, why: t.exitWhy === 'target' ? '+10%' : t.exitWhy.startsWith('time') ? '09:30' : 'stop' }
  const a = x.min.get('09:16')?.o, z = x.min.get(t.exitTime)?.c; g.stockMove = a && z ? +((t.side === 'CE' ? 1 : -1) * 100 * (z / a - 1)).toFixed(2) : null
  g.group = groupOf(g); return g
}
const sum = (l) => Math.round(l.reduce((s, r) => s + r.net, 0)), av = (l) => l.length ? Math.round(sum(l) / l.length) : 0
function stat(lab, l, days) { const T = l.filter((r) => r?.status === 'trade'), w = T.filter((r) => r.net > 0), lo = T.filter((r) => r.net <= 0), d = days.map((D) => sum(T.filter((r) => r.day === D))), h = days[days.length >> 1]
  return `${lab.padEnd(34)} ${String(T.length).padStart(4)} trades on ${new Set(T.map((r) => r.day)).size} of ${days.length} days | right ${T.length ? Math.round(100 * w.length / T.length) : 0}% | Rs ${sum(T)} (first half ${sum(T.filter((r) => r.day < h))}, second ${sum(T.filter((r) => r.day >= h))}) | avg win ${av(w)}, avg loss ${av(lo)} | losing days ${d.filter((x) => x < 0).length}, worst ${Math.min(0, ...d)}` }
function run(EXP, label, from, to) {
  const all = load(EXP).filter((x) => x.D >= from && x.D <= to), days = [...new Set(all.map((x) => x.D))].sort(), L = [`===== ${label}: ${days.length} days ${days[0]} .. ${days.at(-1)}`], csv = []
  const miss = days.map((D) => { const a = all.filter((x) => x.D === D); return [D, a.filter((x) => !x.pc).length, a.length, a.filter((x) => !x.opt.size).length] }).filter(([, m, n, o]) => m > n * 0.05 || o > n * 0.2)
  const bad = new Set(miss.map(([D]) => D)); if (miss.length) L.push('LEFT OUT (inputs missing): ' + miss.map(([D, m, n, o]) => `${D} (last candle missing ${m}, options missing ${o} of ${n})`).join('; '))
  const good = days.filter((D) => !bad.has(D)); L.push(`last candle used starts at: ${[...new Set(all.map((x) => x.pcAt).filter(Boolean))].join(', ')}`, '')
  for (const slip of [0.005, 0.01]) {
    const V = { L1: [], G1: [], five: [], fiveL: [], fiveG: [], nextL: [], nextG: [], all: [] }
    for (const D of good) { const x = all.filter((r) => r.D === D).map((r) => trade(r, slip)); V.all.push(...x)
      for (const [s, one, five, next] of [[1, 'L1', 'fiveL', 'nextL'], [-1, 'G1', 'fiveG', 'nextG']]) { const l = x.filter((r) => s * r.pct < 0).sort((a, b) => s * (a.pct - b.pct)); if (l[0]) V[one].push(l[0]); V[five].push(...l.slice(0, 5)); V.five.push(...l.slice(0, 5)); const n = l.find((r) => r.status === 'trade' || r.reason === 'rule 7'); if (n) V[next].push(n) } }
    L.push(`--- price loss ${slip * 100}% on each buy and sell`, ...[['MAIN first loser', 'L1'], ['First gainer', 'G1'], ['5+5 together', 'five'], ['  5 losers', 'fiveL'], ['  5 gainers', 'fiveG'], ['TEST next loser if first fails', 'nextL'], ['TEST next gainer if first fails', 'nextG'], ['BACKGROUND all stocks', 'all']].map(([n, k]) => stat(n, V[k], good)), '')
    if (slip === 0.005) { const why = {}; for (const r of V.five) if (r.status !== 'trade') why[r.reason] = (why[r.reason] ?? 0) + 1
      const st = (l) => { const T = l.filter((r) => r.status === 'trade'); return `average stop ${(T.reduce((s, r) => s + r.stopPct, 0) / (T.length || 1)).toFixed(1)}%, stop > 10% in ${T.filter((r) => r.stopPct > 10).length} of ${T.length}` }
      L.push('5+5 stocks dropped by: ' + JSON.stringify(why), 'CON 2 (big stop): 5+5 ' + st(V.five) + ' | background ' + st(V.all), 'LOSS GROUPS 5+5:', ...groupLines(V.five), 'LOSS GROUPS BACKGROUND:', ...groupLines(V.all), '')
      const cols = ['day', 'name', 'pct', 'status', 'reason', 'side', 'strike', 'lot', 'H', 'L', 'entry', 'exit', 'exitTime', 'why', 'stopPct', 'best', 'stockMove', 'group', 'net'], tag = (r) => [V.L1.includes(r) ? 'L1' : '', V.G1.includes(r) ? 'G1' : '', V.five.includes(r) ? '5+5' : ''].filter(Boolean).join(' ')
      fs.writeFileSync(path.join(S1, `r10-past-trades-${EXP}.csv`), 'part,' + cols.join(',') + '\n' + V.all.filter((r) => r.status === 'trade' || tag(r)).map((r) => [tag(r), ...cols.map((c) => r[c] ?? '')].join(',')).join('\n') + '\n') }
  }
  return L
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) (async () => {
  await download()
  const L = ['V0.4 THE 10 RULES ON PAST DAYS - 1-minute candles, HINT ONLY (live paper decides)', '', ...run('2026-12-29', 'DECEMBER OPTIONS (nearest expiry)', '2026-11-25', '2026-12-29'), ...run('2027-01-25', 'JANUARY OPTIONS (extra, not the nearest expiry)', '2026-12-22', '2026-12-28')]
  fs.writeFileSync(path.join(S1, 'r10-past-report.txt'), L.join('\n') + '\n'); console.log(L.join('\n')); console.log('R10 PAST DONE')
})().catch((e) => { console.log('ERROR ' + e.message); fs.writeFileSync(path.join(S1, 'r10-past-report.txt'), 'ERROR ' + e.message) })
