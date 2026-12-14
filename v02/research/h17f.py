# V0.2 H17f - previous-day high/low breakout with a realistic fill (spec frozen in v02/REGISTER.md before this ran). Usage: python3 -I h17f.py DATA_DIR
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np, pandas as pd
from common import load_daily, universe, grids, clean_bars, report, COST
from h17_candles import manage, prev_features, top10
DD = sys.argv[1]
D = prev_features(load_daily(DD)); U = universe(D); U = U[U.pH.notna() & U.ppH.notna()]
G = grids(DD); A = top10(U[(U.open > U.pL) & (U.open < U.pH)]); out = []; skipped = 0
for r in A.itertuples():
    hi, lo, cl = (np.asarray(x[r.row], dtype=np.float64) for x in G[r.yr])
    hi, lo = clean_bars(hi, lo, cl, r.atr20)
    if hi[:15].max() > r.pH or lo[:15].min() < r.pL: skipped += 1; continue
    side = 0
    for m in range(15, 225):
        if hi[m] > r.pH: side, e, m0 = 1, max(r.pH, cl[m - 1]), m; break
        if lo[m] < r.pL: side, e, m0 = -1, min(r.pL, cl[m - 1]), m; break
    if side == 0: continue
    d = 0.5 * r.atr20 * e; px = manage(hi, lo, cl, side, e, m0, d)
    out.append((r.day, r.yr, r.sym, side, m0, (side * (px - e) - COST * e) / d))
T = pd.DataFrame(out, columns=['day', 'yr', 'sym', 'side', 'm0', 'R'])
print('skipped (level crossed before 09:30):', skipped, 'of', len(A))
report('H17f prev-day high/low breakout, realistic fill', T); T.to_csv('/home/claude/v02data/h17/H17f_trades.csv', index=False)
