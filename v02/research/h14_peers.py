# V0.2 H14 - peer spillover of results reactions (spec frozen in v02/REGISTER.md before this ran).
# Usage: python3 -I h14_peers.py DATA_DIR NEWS_CSV INDUSTRY_CSV
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np, pandas as pd
from common import load_daily, universe, grids, clean_bars, report, COST
from events import build

def manage(hi, lo, cl, side, e, m0, d):
    stop = e - side * d; best = e
    for m in range(m0, 360):
        if (side > 0 and lo[m] <= stop) or (side < 0 and hi[m] >= stop): return stop
        best = max(best, hi[m]) if side > 0 else min(best, lo[m])
        if side * (best - e) >= 1.5 * d: stop = max(stop, best - d) if side > 0 else min(stop, best + d)
    return cl[359]

DD, NEWS, IND = sys.argv[1], sys.argv[2], sys.argv[3]
D = load_daily(DD); U = universe(D); U = U[U.day <= '2026-11-09']; G = grids(DD)
ind = pd.read_csv(IND).set_index('SYMBOL').INDUSTRY
ev = build(NEWS, D.day.unique())
U['res'] = pd.Series(list(zip(U.sym, U.day)), index=U.index).isin(ev['results'])
U['react'] = U.gap.abs() / U.atr20
U['ind'] = U.sym.map(ind)
L = U[U.res & (U.react >= 1.0) & U.ind.notna()].assign(dirn=lambda x: np.sign(x.gap))
LD = L.groupby(['day', 'ind']).dirn.agg(lambda s: s.iloc[0] if s.nunique() == 1 else 0)
LD = LD[LD != 0]
P = U[~U.res & U.ind.notna()].merge(LD.rename('ldir').reset_index(), on=['day', 'ind'])
P = P.sort_values('to20', ascending=False).groupby(['day', 'ind']).head(3)
print('leader day-industries', len(LD), '| peer candidates', len(P), 'days', P.day.nunique())
out = {'with': [], 'against': []}
for r in P.itertuples():
    hi, lo, cl = (np.asarray(a[r.row], dtype=np.float64) for a in G[r.yr])
    hi, lo = clean_bars(hi, lo, cl, r.atr20)
    rh, rl = hi[:15].max(), lo[:15].min(); side = 0
    for m in range(15, 225):
        if hi[m] > rh: side, e, m0 = 1, rh, m; break
        if lo[m] < rl: side, e, m0 = -1, rl, m; break
    if side == 0: continue
    d = 0.5 * r.atr20 * e
    R = (side * (manage(hi, lo, cl, side, e, m0, d) - e) - COST * e) / d
    out['with' if side == r.ldir else 'against'].append((r.day, r.yr, r.sym, side, m0, R))
cols = ['day', 'yr', 'sym', 'side', 'm0', 'R']
T = pd.DataFrame(out['with'], columns=cols); report('H14 peers, break WITH the leader', T); T.to_csv('/home/claude/v02data/H14_trades.csv', index=False)
A = pd.DataFrame(out['against'], columns=cols); report('read-out: peers, break AGAINST the leader', A)
