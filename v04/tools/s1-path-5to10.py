"""Path from +5% to +10% (Amit 29 Dec 15:54). % measured on the raw buy level (past) / our buy price (live). Past = 1-min candles, hint."""
import csv, json, sys, gzip, collections
T = json.load(open(sys.argv[1])); B = sys.argv[2] + '/'; LIVE = sys.argv[3]
def candles(f, d): return {r[0][11:16]: tuple(map(float, r[1:6])) for r in list(csv.reader(open(B + f)))[1:] if r[0][:10] == d}
G = collections.Counter(); dips = []; n5 = 0; late = collections.Counter()
for t in T:
    c = candles(t['file'], t['day']); H, L = float(t['H']), float(t['L']); raw = max(c['09:16'][0], H); st = None; low = None; res = None
    if c['09:16'][2] <= L: continue
    for m in range(17, 30):
        k = c.get(f'09:{m}')
        if not k: continue
        if st is None:
            if k[2] <= L: break
            if k[1] >= raw * 1.05:
                st = m; n5 += 1
                if k[1] >= raw * 1.10: res = 'same minute'; e = m; break
            continue
        if k[2] <= L: res = 'stop'; e = m; low = min(low or 9e9, k[2]); break
        if k[1] >= raw * 1.10: res = 'later'; e = m; break
        low = min(low or 9e9, k[2])
    if st is None: continue
    if res is None: res = 'never'; e = 30
    d = None if low is None else 100 * (low / raw - 1)
    G[res] += 1; late[(res, '5% by 09:20' if st < 20 else '5% after 09:20')] += 1
    if res in ('later', 'never', 'stop'): dips.append((res, t['name'], t['day'], t['side'], f'09:{st}', f'09:{e}', None if d is None else round(d, 1)))
print('PAST reached +5%:', n5, dict(G)); print(dict(late))
for r in ('later', 'never', 'stop'):
    x = [d for d in dips if d[0] == r]; y = [d for d in x if d[6] is not None]
    print(r, len(x), '| with full candles between', len(y), '| dipped <=0% (buy level):', sum(d[6] <= 0 for d in y), '| dipped to 0-5%:', sum(0 < d[6] < 5 for d in y), '| stayed >=5%:', sum(d[6] >= 5 for d in y))
    for d in x: print('   ', *d[1:])
# live ticks
R = {r['optTs']: r for r in csv.DictReader(open(LIVE + '/s1-all-2026-12-29.csv')) if r['status'] == 'closed'}; P = collections.defaultdict(list); lv = {}
sec = lambda h: sum(int(a) * b for a, b in zip(h.split(':'), (3600, 60, 1)))
with gzip.open(LIVE + '/ticks-2026-12-29.csv.gz', 'rt') as f:
    next(f)
    for line in f:
        p = line.split(',', 18)
        if p[2] not in R: continue
        r = R[p[2]]; s = (int(p[17]) + 19800) % 86400
        if sec(r['entrySec']) < s <= sec(r['exitSec']): P[p[2]].append((s, 100 * (float(p[3]) / float(r['entry']) - 1)))
hm = lambda s: f'{s//3600:02d}:{s//60%60:02d}:{s%60:02d}'
print('LIVE 29 Dec, trades that touched +5%:')
for o, q in P.items():
    i = next((i for i, (s, x) in enumerate(q) if x >= 5), None)
    if i is None: continue
    j = next((j for j, (s, x) in enumerate(q) if x >= 10), None); seg = q[i:(j + 1 if j is not None else None)]; lo = min(seg, key=lambda z: z[1]); pre = min(q[:i + 1], key=lambda z: z[1])
    print(R[o]['name'], 'in', R[o]['entrySec'], '| lowest before 5%', round(pre[1], 1), '| +5% at', hm(q[i][0]), '| +10% at', hm(q[j][0]) if j is not None else 'never', f'| lowest after 5%: {lo[1]:+.1f}% at {hm(lo[0])}', '| end', R[o]['exitWhy'], round(float(R[o]['net'])), '| best', round(max(x for _, x in q), 1))
