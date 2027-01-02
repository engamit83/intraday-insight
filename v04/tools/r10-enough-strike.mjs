// AMIT 2 Jan 2027 14:00-14:47: how many buyers / sellers are enough, next strike if too few. Uses the live program itself (../app/s1-rules10.mjs), only rule 6 changes.
// Usage: node r10-enough-strike.mjs LIVE_ROOT trades.json [...]   (yesterday's candle is taken from each day's trades file). GRID by strikes looked at too.
import fs from 'node:fs'
import { loadTicks, runDay } from '../app/s1-rules10.mjs'
const [U, ...files] = process.argv.slice(2), tot = {}, V = []; for (const b of [0, 7, 8, 9, 10, 11, 12]) for (const k of [3]) V.push([`${b} buyers, ${k === 99 ? 'all' : k} strikes`, b, k])
const D0 = process.env.OUT
for (const f of files) {
  const J = JSON.parse(fs.readFileSync(f, 'utf8')), d = J.day, prev = new Map(J.res.all.filter((r) => r.prevC).map((r) => [r.name, r.prevC])), lots = new Map()
  const cf = [`${U}/${d}/contracts-${d}.csv`, `${U}/2026-12-30/contracts-2026-12-30.csv`].find((x) => fs.existsSync(x)); for (const l of fs.readFileSync(cf, 'utf8').trim().split(/\r?\n/).slice(1)) { const p = l.split(','); lots.set(p[2], +p[6]) }
  const D = await loadTicks(`${U}/${d}/ticks-${d}.csv.gz`), R = (b, k, g = 5) => runDay(D, prev, lots, g, 1, b, k)
  for (const [n, b, k] of V) { const r = R(b, k), T = (a) => a.filter((x) => x.status === 'trade')
    for (const [w, a] of [['first loser', r.losers.top.slice(0, 1)], ['first gainer', r.gainers.top.slice(0, 1)], ['top 5 losers', r.losers.top], ['top 5 gainers', r.gainers.top], ['5+5', [...r.losers.top, ...r.gainers.top]], ['all', r.all], ['calls', r.all.filter((x) => x.side === 'CE')], ['puts', r.all.filter((x) => x.side === 'PE')]]) ((tot[w] ??= {})[n] ??= []).push(...T(a).map((x) => ({ d, n: x.net, nm: x.name, away: x.away }))) }
  if (D0) fs.writeFileSync(`${D0}/r10-trades-${d}.json`, JSON.stringify({ day: d, minBuyers: 7, res: R(7, 3), oldRes: R(0, 3), noLimit: R(0, 3, 100), byGap: [2, 3, 5, 8, 100].map((g) => [g, R(7, 3, g)]), byLots: [1, 2, 3, 5].map((m) => [m, runDay(D, prev, lots, 5, m)]) }))
}
const days = files.map((f) => JSON.parse(fs.readFileSync(f, 'utf8')).day)
for (const [w, g] of Object.entries(tot)) { console.log(w); for (const [n, l] of Object.entries(g)) console.log(`  ${n.padEnd(22)} ${l.length} trades ${l.filter((x) => x.n > 0).length} won ${l.reduce((a, b) => a + b.n, 0)} | ${days.map((d) => l.filter((x) => x.d === d).reduce((a, b) => a + b.n, 0)).join(' ')}`) }
