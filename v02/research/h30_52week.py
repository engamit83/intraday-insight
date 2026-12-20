# V0.2 H30 - 52-week high/low break with heavy volume (spec frozen in v02/REGISTER.md, 84ded91, before this ran).
# Usage: python3 -I h30_52week.py DATA_DIR NEWS_CSV   (DATA_DIR must also hold 2021/ as warm-up history only)
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np, pandas as pd
from common import load_daily, universe, grids, clean_bars, orb15, report, COST
from h17_candles import manage
from events import build
DD, NEWS = sys.argv[1], sys.argv[2]
D = load_daily(DD)
W = pd.read_pickle(os.path.join(DD, '2021', 'daily.pkl'))[['sym', 'day', 'close']]
W = W[~W.sym.str.startswith('NIFTY') & (W.sym != 'INDIAVIX') & ~W.sym.str.contains(' ')]
A = pd.concat([W, D[['sym', 'day', 'close']]]).sort_values(['sym', 'day'])
g = A.groupby('sym').close
A['H250'] = g.transform(lambda x: x.shift(1).rolling(250, min_periods=240).max())
A['L250'] = g.transform(lambda x: x.shift(1).rolling(250, min_periods=240).min())
D = D.merge(A[['sym', 'day', 'H250', 'L250']], on=['sym', 'day'], how='left')
U = universe(D); U = U[(U.day <= '2026-11-09') & U.H250.notna() & (U.rvol15 >= 2.0)]
ev = build(NEWS, D.day.unique())
U = U[~pd.Series(list(zip(U.sym, U.day)), index=U.index).isin(ev['results'])]
G = grids(DD)
print('candidate stock-days (universe, rvol15>=2, 52w history, non-results):', len(U))

# H30a intraday break
C = U[(U.open > U.L250) & (U.open < U.H250)]; out = []; skipped = 0
for r in C.itertuples():
    hi, lo, cl = (np.asarray(x[r.row], dtype=np.float64) for x in G[r.yr])
    hi, lo = clean_bars(hi, lo, cl, r.atr20)
    if hi[:15].max() > r.H250 or lo[:15].min() < r.L250: skipped += 1; continue
    side = 0
    for m in range(15, 225):
        if hi[m] > r.H250: side, e, m0 = 1, max(r.H250, cl[m - 1]), m; break
        if lo[m] < r.L250: side, e, m0 = -1, min(r.L250, cl[m - 1]), m; break
    if side == 0: continue
    d = 0.5 * r.atr20 * e; px = manage(hi, lo, cl, side, e, m0, d)
    out.append((r.day, r.yr, r.sym, side, m0, (side * (px - e) - COST * e) / d))
Ta = pd.DataFrame(out, columns=['day', 'yr', 'sym', 'side', 'm0', 'R'])
print(f'H30a: {len(C)} stock-days inside the 52w range, {skipped} skipped (level crossed before 09:30)')
report('H30a intraday 52-week break, heavy volume', Ta)
for s, nm in ((1, 'BUY (52w high)'), (-1, 'SELL (52w low)')):
    x = Ta[Ta.side == s]
    if len(x) > 1: print(f'  {nm}: n {len(x)} meanR {x.R.mean():+.3f} t {x.R.mean() / x.R.std() * np.sqrt(len(x)):+.2f}')

# H30b gap beyond the extreme -> ORB15 in that direction only
Gp = U[(U.open > U.H250) | (U.open < U.L250)].copy(); Gp['want'] = np.where(Gp.open > Gp.H250, 1, -1)
Tb = orb15(Gp, G, clean=True)
if len(Tb):
    w = Gp.set_index(['day', 'sym']).want
    Tb = Tb[Tb.side.values == np.array([w.get((d, s), 0) for d, s in zip(Tb.day, Tb.sym)])]
print(f'H30b: {len(Gp)} gap stock-days')
report('H30b gap beyond the 52-week extreme, ORB15 that way', Tb)
for s, nm in ((1, 'BUY (gap above high)'), (-1, 'SELL (gap below low)')):
    x = Tb[Tb.side == s]
    if len(x) > 1: print(f'  {nm}: n {len(x)} meanR {x.R.mean():+.3f} t {x.R.mean() / x.R.std() * np.sqrt(len(x)):+.2f}')
os.makedirs('/home/claude/v02data/h30', exist_ok=True)
Ta.to_csv('/home/claude/v02data/h30/H30a_trades.csv', index=False); Tb.to_csv('/home/claude/v02data/h30/H30b_trades.csv', index=False)
