# V0.2 H3 - big gaps without results: go / fill / trap (spec frozen in v02/REGISTER.md before this ran).
# Usage: python3 -I h3.py DATA_DIR NEWS_CSV
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np, pandas as pd
from common import load_daily, universe, grids, clean_bars, report, COST
from events import build

def manage(hi, lo, cl, side, e, m0, d):
    """stop / trail / exit from minute m0 (same rules as orb15). Returns exit price."""
    stop = e - side * d; best = e
    for m in range(m0, 360):
        if (side > 0 and lo[m] <= stop) or (side < 0 and hi[m] >= stop): return stop
        best = max(best, hi[m]) if side > 0 else min(best, lo[m])
        if side * (best - e) >= 1.5 * d:
            stop = max(stop, best - d) if side > 0 else min(stop, best + d)
    return cl[359]

def run(C, G):
    out = {'H3a': [], 'H3b': [], 'H3c': []}; traps = [0, 0]
    for r in C.itertuples():
        hi, lo, cl = (np.asarray(a[r.row], dtype=np.float64) for a in G[r.yr])
        hi, lo = clean_bars(hi, lo, cl, r.atr20)
        g = 1 if r.gap > 0 else -1
        rh, rl = hi[:15].max(), lo[:15].min(); side = 0
        for m in range(15, 225):
            if hi[m] > rh: side, e, m0 = 1, rh, m; break
            if lo[m] < rl: side, e, m0 = -1, rl, m; break
        if side == 0: continue
        d = 0.5 * r.atr20 * e
        if side == g:
            px = manage(hi, lo, cl, side, e, m0, d); out['H3a'].append((r.day, r.yr, r.sym, side, m0, (side * (px - e) - COST * e) / d))
            # trap check: a minute closes back inside the range within 15 minutes of the break (break minute included)
            traps[1] += 1
            for m in range(m0, min(m0 + 15, 360)):
                if rl <= cl[m] <= rh:
                    traps[0] += 1
                    if m < 225:
                        s2 = -g; e2 = cl[m]; d2 = 0.5 * r.atr20 * e2
                        px2 = manage(hi, lo, cl, s2, e2, m + 1, d2)
                        out['H3c'].append((r.day, r.yr, r.sym, s2, m, (s2 * (px2 - e2) - COST * e2) / d2))
                    break
        else:
            px = manage(hi, lo, cl, side, e, m0, d); out['H3b'].append((r.day, r.yr, r.sym, side, m0, (side * (px - e) - COST * e) / d))
    cols = ['day', 'yr', 'sym', 'side', 'm0', 'R']
    return {k: pd.DataFrame(v, columns=cols) for k, v in out.items()}, traps

DD, NEWS = sys.argv[1], sys.argv[2]
D = load_daily(DD); U = universe(D); U = U[U.day <= '2026-11-09']; G = grids(DD)
ev = build(NEWS, D.day.unique())
U['res'] = pd.Series(list(zip(U.sym, U.day)), index=U.index).isin(ev['results'])
U['react'] = U.gap.abs() / U.atr20
C = U[~U.res & (U.react >= 0.5)].sort_values('react', ascending=False).groupby('day').head(5)
print('candidates', len(C), 'days', C.day.nunique())
T, traps = run(C, G)
for k, t in T.items():
    report(k, t); t.to_csv(f'/home/claude/v02data/{k}_trades.csv', index=False)
print('\ntrap rate (gap-direction breaks back inside range within 15 min):', traps[0], '/', traps[1], f'= {traps[0] / max(traps[1], 1):.1%}')
