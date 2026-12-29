"""S1 early time exit what-if on past trades (Amit 29 Dec 15:48). Same trades, only the last-sale time changes. 1-minute candles = hint.
Usage: python3 s1-time-exit.py TRADES.json DATA_DIR   (TRADES.json = S1 FINAL closed trades + 'file' = option csv path)"""
import csv, json, sys, math, collections
T = json.load(open(sys.argv[1])); B = sys.argv[2] + '/'
def costs(b, s): brk = 40; ex = (b + s) * .0003503; se = (b + s) * 1e-6; return brk + s * .0015 + ex + se + (brk + ex + se) * .18 + b * .00003
def candles(f, day): return {r[0][11:16]: tuple(map(float, r[1:6])) for r in list(csv.reader(open(B + f)))[1:] if r[0][:10] == day}
C = [candles(t['file'], t['day']) for t in T]
def run(M, slip):
    out = []
    for t, c in zip(T, C):
        H, L, lot = float(t['H']), float(t['L']), float(t['lot']); c16 = c['09:16']; raw = c16[0] if c16[0] > H else H
        en, tg = round(raw * (1 + slip), 2), round(raw * 1.10, 2); x = why = None
        if c16[2] <= L: x, why = L, 'stop'
        for m in range(17, M):
            k = c.get(f'09:{m}')
            if why or not k: continue
            if k[2] <= L: x, why = (k[0] if k[0] < L else L), 'stop'
            elif k[1] >= tg: x, why = (k[0] if k[0] > tg else tg), 'target'
        if not why:
            k = c.get(f'09:{M}'); last = [c[f'09:{m}'] for m in range(16, M) if f'09:{m}' in c]
            x, why = (k[0] if k else last[-1][3]), 'time'
        ex = round(x * (1 - slip), 2); out.append((t['day'], why, (ex - en) * lot - costs(en * lot, ex * lot)))
    return out
def st(o):
    d = collections.defaultdict(float)
    for a, _, n in o: d[a] += n
    return round(sum(n for *_, n in o)), sum(n > 0 for *_, n in o), sum(v < 0 for v in d.values()), len(d), round(min(d.values()))
for slip in (.005, .01):
    base = run(30, slip); print(f'--- slippage {slip*100}%')
    for M in (18, 19, 20, 21, 22, 23, 24, 25, 30):
        o = run(M, slip); n, w, ld, nd, wd = st(o); h1 = sum(x[2] for x in o if x[0] <= '2026-12-08'); h2 = sum(x[2] for x in o if x[0] > '2026-12-08')
        df = [a[2] - b[2] for a, b in zip(o, base)]; mu = sum(df) / len(df); se = math.sqrt(sum((v - mu) ** 2 for v in df) / (len(df) - 1) / len(df))
        L = [x[2] for x in o if x[2] <= 0]; W = [x[2] for x in o if x[2] > 0]
        print(f"09:{M} net {n:7d} wins {w}/{len(o)} losing days {ld}/{nd} worst day {wd} | half1 {h1:7.0f} half2 {h2:7.0f} | vs 09:30 {sum(df):7.0f} ({mu/se if se else 0:+.1f} SE) | avg win {sum(W)/len(W):.0f} loss {sum(L)/len(L):.0f} |", dict(collections.Counter(x[1] for x in o)))
o20, b = run(20, .005), run(30, .005)
ch = [(t['name'], t['day'], t['side'], round(x[2]), round(y[2]), y[1]) for t, x, y in zip(T, o20, b) if x[1] == 'time']
print('trades sold at 09:20:', len(ch), 'net then', sum(c[3] for c in ch), '| same trades held to the end', sum(c[4] for c in ch)); ch.sort(key=lambda c: c[3] - c[4]); print('helped least', ch[:3]); print('helped most', ch[-3:])
