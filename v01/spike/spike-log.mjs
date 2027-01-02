// spike-log.mjs - V0.1 Track C tick-spike logger v1.1 (v1 + quote-age columns, detection unchanged; spec: v01/discovery/TICK-SPIKE-LOGGER-SPEC.md). MEASURE ONLY, no trading.
// node spike-log.mjs TICKFILE(.csv|.csv.gz) DAY OUT.csv [NEWS.jsonl]   Reads one finished day; writes only OUT.
import fs from 'node:fs'; import zlib from 'node:zlib'; import readline from 'node:readline'
const [tf, DAY, OUT, NEWS] = process.argv.slice(2)
if (!tf || !DAY || !OUT) { console.error('usage: spike-log.mjs TICKFILE DAY OUT [NEWS]'); process.exit(1) }
const H = [10, 30, 60, 120, 300, 900], COST = 0.10
const sec = (t) => +t.slice(0, 2) * 3600 + +t.slice(3, 5) * 60 + +t.slice(6)
const news = {}, MON = { Jan: '01', Feb: '02', Mar: '03', Apr: '04', May: '05', Jun: '06', Jul: '07', Aug: '08', Sep: '09', Oct: '10', Nov: '11', Dec: '12' }
if (NEWS && fs.existsSync(NEWS)) for (const l of fs.readFileSync(NEWS, 'utf8').split('\n')) {
  if (!l) continue
  try { const j = JSON.parse(l), it = j.item ?? {}; const m = /corporate\/([A-Z0-9&-]+)_\d{14}/.exec(it.link ?? '')
    const d = /^(\d{2})-(\w{3})-(\d{4}) (\d{2}:\d{2}:\d{2})/.exec(it.date ?? '')
    if (m && d && DAY.slice(8) === d[1] && DAY.slice(0, 4) === d[3] && MON[d[2]] === DAY.slice(5, 7)) (news[m[1]] ??= []).push([sec(d[4]), String(it.desc ?? it.title ?? '').split('|SUBJECT:').at(-1).replace(/[",\n]/g, ' ').trim().slice(0, 60)]) } catch {}
}
for (const k in news) news[k].sort((a, b) => a[0] - b[0])
let seed = 20261229; const rnd = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648)
const S = new Map(), open = [], done = []; let nifty = null, n = 0, back = 0, lastT = 0
const at = (w, t) => { let r = null; for (const x of w) { if (x[0] <= t) r = x; else break } return r }
const mk = (kind, st, sym, t, dir, mv, extra) => { const bid = st.bid, ask = st.ask, two = bid > 0 && ask >= bid
  open.push({ kind, sym, t, dir, p0: st.px, e: two ? (dir > 0 ? ask : bid) : null, mv, spread: two ? (ask / bid - 1) * 100 : null, bq: st.bq, aq: st.aq, ...extra, qa: st.qt === undefined ? null : t - st.qt, xa: [], g: [], net: [] }) }
const settle = (o, t) => { while (o.g.length < H.length && t >= o.t + H[o.g.length]) { const st = S.get(o.sym)
  o.g.push(o.dir * (st.px / o.p0 - 1) * 100); const x = o.dir > 0 ? st.bid : st.ask
  o.xa.push(st.qt === undefined ? null : o.t + H[o.g.length - 1] - st.qt); o.net.push(o.e && x > 0 ? o.dir * (x / o.e - 1) * 100 - COST : null) } }
const src = fs.createReadStream(tf), rl = readline.createInterface({ input: tf.endsWith('.gz') ? src.pipe(zlib.createGunzip()) : src })
let head = true, sweep = 0
for await (const ln of rl) {
  if (head) { head = false; continue }
  const p = ln.split(','); if (p.length < 4) continue
  const t = sec(p[0]), sym = p[1], px = +p[2]; if (!(px > 0) || !(t > 0)) continue
  n++; if (t < lastT - 1) back++; lastT = Math.max(lastT, t)
  // settle outcomes BEFORE applying this tick: the price at the horizon is the last one known then
  if (t > sweep) { for (const o of open) settle(o, t); for (let i = open.length - 1; i >= 0; i--) if (open[i].g.length === H.length) done.push(...open.splice(i, 1)); sweep = t }
  let st = S.get(sym); if (!st) S.set(sym, st = { w: [], mins: [], m: -1, mp: px, mv0: 0, last: -1e9 })
  st.px = px; if (p[3] !== '') st.vol = +p[3]
  if (p[4] !== '' && p[4] !== undefined) { st.bid = +p[4]; st.bq = +p[5]; st.ask = +p[6]; st.aq = +p[7]; st.qt = t }
  st.w.push([t, px, st.vol ?? 0]); while (st.w.length > 1 && st.w[1][0] <= t - 60) st.w.shift()
  if (sym === 'NIFTY') nifty = st
  const m = Math.floor(t / 60); if (st.m < 0) { st.m = m; st.mp = px; st.mv0 = st.vol ?? 0 }
  if (m > st.m) { st.mins.push([Math.abs(px / st.mp - 1) * 100 / (m - st.m), ((st.vol ?? 0) - st.mv0) / (m - st.m)]); st.m = m; st.mp = px; st.mv0 = st.vol ?? 0 }
  if (st.vol === undefined || px < 20 || t < 34200 || t > 54000 || t - st.last < 600 || st.mins.length < 10) continue
  const b = st.w[0]; if (t - b[0] > 90) continue
  const mv = (px / b[1] - 1) * 100; if (Math.abs(mv) < 0.6) continue
  const q = st.mins.slice(0, -1), am = q.reduce((a, x) => a + x[0], 0) / q.length, av = q.reduce((a, x) => a + x[1], 0) / q.length
  const v60 = st.vol - b[2]; if (Math.abs(mv) < 5 * am || !(av > 0) || v60 < 3 * av) continue
  st.last = t; const dir = Math.sign(mv), half = (b[1] + px) / 2
  let h = b[0]; for (const x of st.w) if (dir * (x[1] - half) <= 0) h = x[0]
  const nb = nifty && nifty.w.length ? (nifty.px / nifty.w[0][1] - 1) * 100 : null
  const f = (news[sym] ?? []).filter((x) => x[0] <= t && x[0] >= t - 600).at(-1)
  mk('spike', st, sym, t, dir, mv, { xm: Math.abs(mv) / am, xv: v60 / av, half: t - h, nb, news: f ? `${Math.round(t - f[0])}s ${f[1]}` : '' })
  const pool = [...S].filter(([s, c]) => s !== sym && c.vol !== undefined && c.px >= 20 && c.mins.length >= 10 && t - c.last > 600 && c.w.length > 1 && t - c.w.at(-1)[0] < 30 && c.px !== c.w[0][1])
  if (pool.length) { const [s, c] = pool[Math.floor(rnd() * pool.length)]; const cm = (c.px / c.w[0][1] - 1) * 100; mk('control', c, s, t, Math.sign(cm), cm, { nb }) }
}
const f = (x, d = 3) => (x === null || x === undefined || Number.isNaN(x) ? '' : typeof x === 'number' ? +x.toFixed(d) : x)
const tm = (t) => new Date(t * 1000).toISOString().slice(11, 19)
const rows = [...done, ...open].sort((a, b) => a.t - b.t || (a.kind < b.kind ? 1 : -1))
fs.writeFileSync(OUT, ['day,kind,time,symbol,dir,price,move60,x_move,x_vol,half_s,spread,bid_qty,offer_qty,nifty60,news,' + H.map((h) => `g${h}`).join(',') + ',' + H.map((h) => `n${h}`).join(',') + ',q0,' + H.map((h) => `q${h}`).join(',')]
  .concat(rows.map((o) => [DAY, o.kind, tm(o.t), o.sym, o.dir, o.p0, f(o.mv), f(o.xm, 1), f(o.xv, 1), f(o.half, 1), f(o.spread), f(o.bq, 0), f(o.aq, 0), f(o.nb), o.news ?? '', ...H.map((_, i) => f(o.g[i])), ...H.map((_, i) => f(o.net[i])), f(o.qa, 1), ...H.map((_, i) => f(o.xa[i], 1))].join(','))).join('\n') + '\n')
console.log(JSON.stringify({ day: DAY, ticks: n, symbols: S.size, backwards: back, spikes: rows.filter((r) => r.kind === 'spike').length, controls: rows.filter((r) => r.kind === 'control').length, lastTick: tm(lastT) }))
