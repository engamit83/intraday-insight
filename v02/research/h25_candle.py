# V0.2 H25 - opening-candle filter for H12 (spec frozen in v02/REGISTER.md e706360). Usage: python3 -I h25_candle.py DATA_DIR H12_TRADES_CSV
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np, pandas as pd
from common import YEARS, load_daily, grids, clean_bars, report, stats
DD, TR = sys.argv[1], sys.argv[2]
T = pd.read_csv(TR, dtype={'day': str, 'yr': str}); D = load_daily(DD); G = grids(DD)
X = T.merge(D[['day', 'sym', 'yr', 'row', 'atr20']], on=['day', 'sym', 'yr'])
loc = []
for r in X.itertuples():
    hi, lo, cl = (np.asarray(a[r.row], dtype=float) for a in G[r.yr]); hi, lo = clean_bars(hi, lo, cl, r.atr20)
    rh, rl = hi[:15].max(), lo[:15].min(); l = (cl[14] - rl) / (rh - rl) if rh > rl else 0.5
    loc.append(l if r.side > 0 else 1 - l)
X['loc'] = loc; S, K = X[X['loc'] < 0.33], X[X['loc'] >= 0.33]
report('H12 (same trades)', X); report('H25 KEPT', K); report('H25 SKIPPED', S)
c = lambda x: x[x.yr >= '2025']; tt = lambda x: x.R.mean() / x.R.std() * np.sqrt(len(x))
yrs = sum(K[K.yr == y].R.mean() > 0 for y in YEARS)
chk = {'CHECK skipped mean < 0': c(S).R.mean() < 0, 'CHECK skipped < kept': c(S).R.mean() < c(K).R.mean(),
       'CHECK kept mean > 0, t >= 2': c(K).R.mean() > 0 and tt(c(K)) >= 2, 'kept >= 4/5 years positive': yrs >= 4,
       'kept R/trade > H12 R/trade (5 yrs)': K.R.mean() > X.R.mean()}
print(f"\nCHECK 2025-26: skipped n {len(c(S))} R {c(S).R.mean():+.3f} | kept n {len(c(K))} R {c(K).R.mean():+.3f} t {tt(c(K)):+.2f} | years+ {yrs}/5 | total R H12 {X.R.sum():+.1f} kept {K.R.sum():+.1f}")
for k, v in chk.items(): print('  ', 'OK  ' if v else 'FAIL', k)
print('VERDICT:', 'PASS' if all(chk.values()) else 'FAIL')
