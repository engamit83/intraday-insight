# V0.2 H6 (last-hour drift) + H7 (attention without news) - specs frozen in v02/REGISTER.md before this ran.
# Usage: python3 -I h6_h7.py DATA_DIR NEWS_CSV
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np, pandas as pd
from common import load_daily, universe, grids, clean_bars, orb15, report, COST
from events import build

DD, NEWS = sys.argv[1], sys.argv[2]
D = load_daily(DD); U = universe(D); G = grids(DD)

# ---- H6: rank at 14:15 by (close of 14:14 / open - 1) / ATR20
rows = []
for r in U.itertuples():
    cl = G[r.yr][2][r.row]
    c = float(cl[299])
    if not np.isfinite(c) or c <= 0: continue
    rows.append((r.Index, (c / r.open - 1) / r.atr20))
S = pd.Series(dict(rows)); U6 = U.loc[S.index].assign(st=S)
top = U6[U6.st > 0].sort_values('st', ascending=False).groupby('day').head(5).assign(dirn=1)
bot = U6[U6.st < 0].sort_values('st').groupby('day').head(5).assign(dirn=-1)
C6 = pd.concat([top, bot])

def last_hour(C, flip):
    out = []
    for r in C.itertuples():
        hi, lo, cl = (np.asarray(a[r.row], dtype=np.float64) for a in G[r.yr])
        hi, lo = clean_bars(hi, lo, cl, r.atr20)
        side = r.dirn * flip; e = cl[299]; d = 0.5 * r.atr20 * e; stop = e - side * d; px = None
        for m in range(300, 360):
            if (side > 0 and lo[m] <= stop) or (side < 0 and hi[m] >= stop): px = stop; break
        if px is None: px = cl[359]
        out.append((r.day, r.yr, r.sym, side, 299, (side * (px - e) - COST * e) / d))
    return pd.DataFrame(out, columns=['day', 'yr', 'sym', 'side', 'm0', 'R'])

print('H6 picks', len(C6), 'days', C6.day.nunique())
for k, flip in (('H6a momentum', 1), ('H6b reversal', -1)):
    T = last_hour(C6, flip); report(k, T); T.to_csv(f'/home/claude/v02data/{k.split()[0]}_trades.csv', index=False)

# ---- H7: rvol15 >= 3, no results and no H2 catalyst, top 5 by rvol15, ORB15 cleaned
ev = build(NEWS, D.day.unique())
U7 = U[U.day <= '2026-11-09'].copy()
key = pd.Series(list(zip(U7.sym, U7.day)), index=U7.index)
news = set().union(*[ev[k] for k in ('results', 'acq', 'takeover', 'press', 'analyst', 'mgmt')])
U7 = U7[~key.isin(news) & (U7.rvol15 >= 3)]
C7 = U7.sort_values('rvol15', ascending=False).groupby('day').head(5)
print('\nH7 picks', len(C7), 'days', C7.day.nunique())
T7 = orb15(C7, G, clean=True); report('H7 attention without news', T7); T7.to_csv('/home/claude/v02data/H7_trades.csv', index=False)
