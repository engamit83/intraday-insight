// AMIT 2 Jan 14:00: "try to get the defination of enough buyers and sellers from the test ... if at 1 price buyers n sellers are less we take another price where buyers and sellers are more?"
// Same 10-rule program (s1-rules10.mjs, patched copy in the temp folder), all other rules unchanged. Written before the run:
//  N = at least N buyers AND N sellers (orders at all 5 prices) at 09:15:30, else the next nearest strike (max 3 strikes). MOST = of the 3 nearest good strikes take the one with most buyers+sellers.
//  Judge: better than our rule in total AND on at least 3 of 4 days, neighbours good too. REF must equal the live report.
import fs from 'node:fs'; import path from 'node:path'; import os from 'node:os'; import { fileURLToPath, pathToFileURL } from 'node:url'
const here = path.dirname(fileURLToPath(import.meta.url)), app = path.join(here, '..', 'app')
let s = fs.readFileSync(path.join(app, 's1-rules10.mjs'), 'utf8'); const rep = (a, b) => { if (s.split(a).length !== 2) throw new Error('patch: ' + a); s = s.replace(a, () => b) }
rep("'./s1-live.mjs'", JSON.stringify(pathToFileURL(path.join(app, 's1-live.mjs')).href))
rep('if (o) { t.b =', 'if (o) { t.nb = [20, 23, 26, 29, 32].reduce((x, i) => x + (+p[i] || 0), 0); t.na = [35, 38, 41, 44].reduce((x, i) => x + (+p[i] || 0), 0) + (+(p[47] ?? "").split(",")[0] || 0); t.b =')
rep('q.aq >= lot * minLots\n', 'q.aq >= lot * minLots && q.nb >= CFG.nb && q.na >= CFG.ns\n')
rep('if (ok) { o = { k, c, q, gap }; break }', 'if (ok) { if (!o || q.nb + q.na > o.q.nb + o.q.na) o = { k, c, q, gap }; if (!CFG.most) break }')
rep('const e = o.c.t[i];', 'r.nb = o.q.nb; r.ns = o.q.na; r.away = order.indexOf(o.k); const e = o.c.t[i];')
s += '\nexport const CFG = { nb: 0, ns: 0, most: false }\n'
const f = path.join(os.tmpdir(), 'r10-patched.mjs'); fs.writeFileSync(f, s); const M = await import(pathToFileURL(f).href)
const [U, ...files] = process.argv.slice(2), V = [['our rule', 0, 0, 0], ['6+6', 6, 6, 0], ['7+7', 7, 7, 0], ['8+8', 8, 8, 0], ['10+10', 10, 10, 0], ['6 buyers', 6, 0, 0], ['7 buyers', 7, 0, 0], ['8 buyers', 8, 0, 0], ['10 buyers', 10, 0, 0], ['MOST', 0, 0, 1]], tot = {}
for (const jf of files) {
  const J = JSON.parse(fs.readFileSync(jf, 'utf8')), d = J.day, prev = new Map(J.res.all.filter((r) => r.prevC).map((r) => [r.name, r.prevC])), lots = new Map()
  const cf = [`${U}/${d}/contracts-${d}.csv`, `${U}/2026-12-30/contracts-2026-12-30.csv`].find((x) => fs.existsSync(x)); for (const l of fs.readFileSync(cf, 'utf8').trim().split(/\r?\n/).slice(1)) { const p = l.split(','); lots.set(p[2], +p[6]) }
  const D = await M.loadTicks(`${U}/${d}/ticks-${d}.csv.gz`)
  for (const [n, nb, ns, most] of V) { Object.assign(M.CFG, { nb, ns, most: !!most }); const r = M.runDay(D, prev, lots), T = (a) => a.filter((x) => x.status === 'trade')
    for (const [k, a] of [['5+5', T([...r.losers.top, ...r.gainers.top])], ['all', T(r.all)]]) { const t = (tot[n] ??= {})[k] ??= { n: 0, w: 0, s: 0, d: [], tr: [] }; t.n += a.length; t.w += a.filter((x) => x.net > 0).length; const q = a.reduce((x, y) => x + y.net, 0); t.s += q; t.d.push(q); t.tr.push(...a.map((x) => `${x.name} ${x.opt} ${x.nb}/${x.ns} ${x.net}`)) } }
  const ref = J.res.all.filter((x) => x.status === 'trade'); console.log(d, 'live report', ref.length, ref.reduce((a, b) => a + b.net, 0), '| REF here', tot['our rule'].all.d.at(-1))
}
for (const k of ['5+5', 'all']) { console.log(k); for (const [n, t] of Object.entries(tot)) console.log(`  ${n.padEnd(10)} ${t[k].n} trades ${t[k].w} won ${t[k].s} | per day ${t[k].d.join(' ')}`) }
for(const [n,t] of Object.entries(tot)) if(['our rule','6 buyers','7 buyers','8 buyers'].includes(n)) for(const ty of ['PE','CE']){const l=t.all.tr.map(x=>x.split(' ')).filter(x=>x[1].endsWith(ty)).map(x=>+x[3]);console.log(n,ty,l.length,l.filter(x=>x>0).length,l.reduce((a,b)=>a+b,0))}
console.log('5+5 our rule:', tot['our rule']['5+5'].tr.join(' ; ')); console.log('5+5 MOST:', tot.MOST['5+5'].tr.join(' ; ')); console.log('5+5 6+6:', tot['6+6']['5+5'].tr.join(' ; '))
