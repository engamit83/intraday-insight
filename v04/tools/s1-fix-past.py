"""Past check of the fixes, each alone (Amit 29 Dec 16:42). 1-min candles = hint. GAP5 cannot be tested (no bid/ask in old data)."""
import csv, json, sys, collections, math
T = json.load(open(sys.argv[1])); B = sys.argv[2] + '/'
def candles(f, d): return {r[0][11:16]: tuple(map(float, r[1:6])) for r in list(csv.reader(open(B + f)))[1:] if r[0][:10] == d}
def costs(b, s): brk = 40; ex = (b + s) * .0003503; se = (b + s) * 1e-6; return brk + s * .0015 + ex + se + (brk + ex + se) * .18 + b * .00003
C = [candles(t['file'], t['day']) for t in T]
def run(slip, be=None, side=False, worst=False):
    o = []
    for t, c in zip(T, C):
        if side and ((float(t['pct']) > 0) != (t['side'] == 'CE')): o.append((t['day'], 0.0)); continue
        H, L, lot = float(t['H']), float(t['L']), float(t['lot']); raw = max(c['09:16'][0], H); en, tg = round(raw * (1 + slip), 2), round(raw * 1.10, 2); x = None; st = L
        if c['09:16'][2] <= L: x = L
        for m in range(17, 30):
            k = c.get(f'09:{m}')
            if x is not None or not k: continue
            if k[2] <= st: x = min(k[0], st)
            elif k[1] >= tg and not (worst and be and st < raw and k[2] <= raw): x = max(k[0], tg)
            elif be and k[1] >= raw * be:
                if worst and k[2] <= raw or k[3] <= raw: x = raw   # worst: any touch of the buy price in the +5% minute counts as after it
                else: st = max(st, raw)
        if x is None: k = c.get('09:30'); x = k[0] if k else [c[f'09:{m}'] for m in range(16, 30) if f'09:{m}' in c][-1][3]
        ex = round(x * (1 - slip), 2); o.append((t['day'], (ex - en) * lot - costs(en * lot, ex * lot)))
    return o
def show(n, o):
    d = collections.defaultdict(float)
    for a, v in o: d[a] += v
    print(f"{n:26s} net {round(sum(v for _, v in o)):7d} | losing days {sum(v < 0 for v in d.values())}/{len(d)} | halves {round(sum(v for a, v in o if a <= '2026-12-08'))} / {round(sum(v for a, v in o if a > '2026-12-08'))}")
for s in (.005, .01):
    print('slippage', s); show('live rule', run(s)); show('SIDE skip candle vs list', run(s, side=True)); show('BE5 best case', run(s, be=1.05)); show('BE5 worst case', run(s, be=1.05, worst=True))
