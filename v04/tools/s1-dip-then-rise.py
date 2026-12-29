"""After entry: did the option fall to the buy price or below and THEN rise to +5% / +10%? (Amit 29 Dec 16:19). Past = 1-min candles (hint): only dips whose order is certain are counted."""
import csv, json, sys, gzip, collections
T = json.load(open(sys.argv[1])); B = sys.argv[2] + '/'; LIVE = sys.argv[3]
def candles(f, d): return {r[0][11:16]: tuple(map(float, r[1:6])) for r in list(csv.reader(open(B + f)))[1:] if r[0][:10] == d}
rows = []
for t in T:
    c = candles(t['file'], t['day']); H, L = float(t['H']), float(t['L']); raw = max(c['09:16'][0], H); p = lambda x: 100 * (x / raw - 1)
    low = p(c['09:16'][3]); hit5 = hit10 = None; stop = c['09:16'][2] <= L; sure = low; poss = p(c['09:16'][2]); path = [(16, low)]
    if not stop:
        for m in range(17, 30):
            k = c.get(f'09:{m}')
            if not k: continue
            if hit5 is None:
                sure = min(sure, p(k[0])); poss = min(poss, p(k[2]))
            if k[2] <= L: stop = True; sure = min(sure, p(L)) if hit5 is None else sure; break
            if hit5 is None:
                if k[1] >= raw * 1.05: hit5 = m
                else: sure = min(sure, p(k[2]))
            if k[1] >= raw * 1.10: hit10 = m; break
    rows.append((t['name'], t['day'], sure, poss, hit5, hit10, stop, float(t['net'])))
def tab(l, name):
    n = len(l); print(f"{name:34s} trades {n:3d} | later +5%: {sum(r[4] is not None for r in l):3d} | later +10%: {sum(r[5] is not None for r in l):3d} | net Rs {round(sum(r[7] for r in l))}")
print('PAST', len(rows))
dip = [r for r in rows if r[2] <= 0]; no = [r for r in rows if r[2] > 0]
tab(no, 'no certain dip to the buy price'); tab(dip, 'dipped to the buy price or below')
for a, b in ((0, -5), (-5, -10), (-10, -20), (-20, -100)): tab([r for r in rows if b < r[2] <= a], f'  lowest {a}% to {b}%')
w = [r for r in rows if r[5]]; print('of', len(w), 'that reached +10%:', sum(r[2] <= 0 for r in w), 'certain dips,', sum(r[3] <= 0 for r in w), 'possible dips; deepest certain', round(min(r[2] for r in w), 1))
f5 = [r for r in rows if r[4]]; print('of', len(f5), 'that reached +5%:', sum(r[2] <= 0 for r in f5), 'certain,', sum(r[3] <= 0 for r in f5), 'possible')
R = {r['optTs']: r for r in csv.DictReader(open(LIVE + '/s1-all-2026-12-29.csv')) if r['status'] == 'closed'}; P = collections.defaultdict(list)
sec = lambda h: sum(int(a) * b for a, b in zip(h.split(':'), (3600, 60, 1))); hm = lambda s: f'{s//3600:02d}:{s//60%60:02d}:{s%60:02d}'
with gzip.open(LIVE + '/ticks-2026-12-29.csv.gz', 'rt') as f:
    next(f)
    for line in f:
        p = line.split(',', 18)
        if p[2] in R:
            r = R[p[2]]; s = (int(p[17]) + 19800) % 86400
            if sec(r['entrySec']) < s <= sec(r['exitSec']): P[p[2]].append((s, 100 * (float(p[3]) / float(r['entry']) - 1)))
print('LIVE 29 Dec (exact, vs our buy price)')
for o, r in sorted(R.items(), key=lambda z: -float(z[1]['net'])):
    q = P[o]; i = next((i for i, z in enumerate(q) if z[1] >= 5), None); pre = q if i is None else q[:i]; lo = min(pre, key=lambda z: z[1]) if pre else None
    print(f"{r['name']:11s} gap {r['spreadPctEntry']:>5s}% | lowest before +5%: {('%+.1f%% at %s' % (lo[1], hm(lo[0]))) if lo else 'n/a':22s} | +5% {hm(q[i][0]) if i is not None else 'never':8s} | {r['exitWhy']:10s} net {float(r['net']):7.0f}")
# how sure is the -10% line? + what a -10% maximum stop would have done (two bounds: entry-minute low counted as after / before the entry)
w = [r for r in rows if r[5]]; print('winners (+10%) whose hidden in-minute low was <= -10%:', sum(r[3] <= -10 for r in w), 'of', len(w))
def costs(b, s): brk = 40; ex = (b + s) * .0003503; se = (b + s) * 1e-6; return brk + s * .0015 + ex + se + (brk + ex + se) * .18 + b * .00003
def sim(cap, entry_min, slip=.005):
    tot = 0; n = 0; cut = 0; h = [0, 0]; days = collections.defaultdict(float)
    for t in T:
        c = candles(t['file'], t['day']); H, L0, lot = float(t['H']), float(t['L']), float(t['lot']); raw = max(c['09:16'][0], H); L = max(L0, raw * (1 - cap)) if cap else L0
        en, tg = round(raw * (1 + slip), 2), round(raw * 1.10, 2); x = None
        if c['09:16'][2] <= (L if entry_min else L0): x = L
        elif cap and c['09:16'][3] <= L: x = L
        for m in range(17, 30):
            k = c.get(f'09:{m}')
            if x is not None or not k: continue
            if k[2] <= L: x = min(k[0], L)
            elif k[1] >= tg: x = max(k[0], tg)
        if x is None: k = c.get('09:30'); x = k[0] if k else [c[f'09:{m}'] for m in range(16, 30) if f'09:{m}' in c][-1][3]
        ex = round(x * (1 - slip), 2); v = (ex - en) * lot - costs(en * lot, ex * lot); tot += v; days[t['day']] += v; h[t['day'] > '2026-12-08'] += v
        if float(t['net']) > 0 and v < 0: cut += 1
    return round(tot), 'winners turned to loss', cut, 'losing days', sum(v < 0 for v in days.values()), 'halves', [round(z) for z in h]
print('live rule      ', sim(None, True))
print('stop max -10%, worst case', sim(.10, True)); print('stop max -10%, best case ', sim(.10, False))
