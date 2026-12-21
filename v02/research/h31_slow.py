# V0.2 H31 - slow reactors on results days (spec frozen in v02/REGISTER.md before this ran). Usage: python3 -I h31_slow.py DATA_DIR NEWS_CSV
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np, pandas as pd
from common import load_daily, universe, grids, clean_bars, orb15, report, stats, COST
from h17_candles import manage
from events import build
DD, NEWS = sys.argv[1], sys.argv[2]
D = load_daily(DD); U = universe(D); U = U[U.day <= '2026-11-09']; G = grids(DD)
ev = build(NEWS, D.day.unique())
U['res'] = pd.Series(list(zip(U.sym, U.day)), index=U.index).isin(ev['results'])
U['react'] = U.gap.abs() / U.atr20
T12 = orb15(U[U.res & (U.react >= 0.5)], G, clean=True); print('data check H12:', stats(T12))
C = U[U.res & (U.react < 0.5)]; out = []
for r in C.itertuples():
    hi, lo, cl = (np.asarray(x[r.row], dtype=np.float64) for x in G[r.yr])
    hi, lo = clean_bars(hi, lo, cl, r.atr20)
    mv = cl[14:225] / r.pclose - 1
    hit = np.nonzero(np.abs(mv) >= 0.5 * r.atr20)[0]
    if len(hit) == 0: continue
    m = 14 + hit[0]; side = 1 if mv[hit[0]] > 0 else -1; e = cl[m]
    if not np.isfinite(e) or e <= 0: continue
    d = 0.5 * r.atr20 * e; px = manage(hi, lo, cl, side, e, m + 1, d)
    out.append((r.day, r.yr, r.sym, side, m, (side * (px - e) - COST * e) / d))
T = pd.DataFrame(out, columns=['day', 'yr', 'sym', 'side', 'm0', 'R'])
print(f'H31: {len(C)} small-gap results stock-days, {len(T)} signals')
report('H31 slow reactors (results day, |gap| < 0.5 ATR, later 0.5 ATR reaction)', T)
for lab, x in (('BUY', T[T.side == 1]), ('SELL', T[T.side == -1]), ('signal <= 10:30', T[T.m0 <= 75]), ('signal > 10:30', T[T.m0 > 75])):
    if len(x) > 1: print(f'  {lab}: n {len(x)} meanR {x.R.mean():+.3f} t {x.R.mean() / x.R.std() * np.sqrt(len(x)):+.2f}')
os.makedirs('/home/claude/v02data/h31', exist_ok=True); T.to_csv('/home/claude/v02data/h31/H31_trades.csv', index=False)
