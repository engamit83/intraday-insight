# V0.2 H24b (trend day, ER on 5-minute closes) - copy of h23_h24.py with only the ER line changed. Spec frozen in v02/REGISTER.md (663b058) before this ran.
# Usage: python3 -I h23_h24.py DATA_DIR NEWS_CSV INDUSTRY_CSV
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np, pandas as pd
from common import YEARS, COST, load_daily, universe, grids, clean_bars, report, stats
from events import build

DD, NEWS, IND = sys.argv[1], sys.argv[2], sys.argv[3]
D = load_daily(DD); U = universe(D); U = U[U.day <= '2026-11-09'].copy(); G = grids(DD)
ev = build(NEWS, D.day.unique())
U = U[~pd.Series(list(zip(U.sym, U.day)), index=U.index).isin(ev['results'])].copy()   # normal days only
CACHE = {}
def bars(r):
    k = (r.yr, r.row)
    if k not in CACHE:
        hi, lo, cl = (np.asarray(a[r.row], dtype=np.float64) for a in G[r.yr]); hi, lo = clean_bars(hi, lo, cl, r.atr20); CACHE[k] = (hi, lo, cl)
    return CACHE[k]
def move(r, m):  # move since the official open at the close of minute m
    return bars(r)[2][m] / r.open - 1
def trade(r, side, m0):
    hi, lo, cl = bars(r); e = cl[m0]; d = 0.5 * r.atr20 * e; stop = e - side * d; best = e; px = None
    for m in range(m0 + 1, 360):
        if (side > 0 and lo[m] <= stop) or (side < 0 and hi[m] >= stop): px = stop; break
        best = max(best, hi[m]) if side > 0 else min(best, lo[m])
        if side * (best - e) >= 1.5 * d: stop = max(stop, best - d) if side > 0 else min(stop, best + d)
    if px is None: px = cl[359]
    return (r.day, r.yr, r.sym, side, m0, (side * (px - e) - COST * e) / d)
COLS = ['day', 'yr', 'sym', 'side', 'm0', 'R']
def verdict(name, T):
    report(name, T)
    a, b, c = stats(T), stats(T[T.yr <= '2024']), stats(T[T.yr >= '2025'])
    yrs = sum(T[T.yr == y].R.mean() > 0 for y in YEARS if (T.yr == y).any())
    ok = (len(T) >= 100 and b.get('R', -1) > 0 and b.get('t', 0) >= 2 and c.get('R', -1) > 0 and c.get('t', 0) >= 2 and a.get('t_day', 0) >= 3
          and yrs >= 4 and a.get('top5') is not None and a['top5'] < 0.5)
    print(f'## {name}: n {len(T)} | years+ {yrs}/5 | VERDICT {"PASS" if ok else "FAIL"}')

if 0:  # H23 already run (h23_h24.py)
    ind = pd.read_csv(IND).set_index('SYMBOL').INDUSTRY
    U['ind'] = U.sym.map(ind)
    out = []
    for (day, i), g in U[U.ind.notna()].groupby(['day', 'ind']):
        if len(g) < 2: continue
        g = g.sort_values('to20', ascending=False); L = g.iloc[0]
        rL = move(L, 75)
        if not np.isfinite(rL) or abs(rL) < 0.6 * L.atr20: continue
        lag = [r for r in g.iloc[1:].itertuples() if abs(move(r, 75)) <= 0.2 * r.atr20][:3]
        for r in lag: out.append(trade(r, int(np.sign(rL)), 75))
        if len(CACHE) > 20000: CACHE.clear()
    verdict('H23 sector leader -> laggard (10:30)', pd.DataFrame(out, columns=COLS))
    CACHE.clear()

# ---- H24 trend day
raw = pd.concat([pd.read_pickle(os.path.join(DD, y, 'daily.pkl')).assign(yr=y, row=lambda x: np.arange(len(x))) for y in YEARS], ignore_index=True)
nm = sorted(s for s in raw.sym.unique() if s.upper().replace(' ', '') in ('NIFTY50', 'NIFTY'))[0]
N = raw[raw.sym == nm].drop_duplicates('day')
trend = {}
for r in N.itertuples():
    cl = np.asarray(G[r.yr][2][r.row], dtype=np.float64)[:106]
    if not np.isfinite(cl).all() or r.open <= 0: continue
    mv = cl[105] / r.open - 1; c5 = np.r_[r.open, cl[4::5]]; path = np.abs(np.diff(c5)).sum()
    if path > 0 and abs(cl[105] - r.open) / path >= 0.35 and abs(mv) >= 0.005: trend[r.day] = int(np.sign(mv))
print('Nifty symbol', nm, '| trend days', len(trend), 'of', len(N))
out = []
for day, g in U[U.day.isin(trend)].groupby('day'):
    s = trend[day]
    rows = {r.Index: r for r in g.itertuples()}
    sc = pd.Series({k: s * move(r, 105) / r.atr20 for k, r in rows.items()})
    sc = sc[sc > 0].sort_values(ascending=False).head(5)
    for idx in sc.index: out.append(trade(rows[idx], s, 105))
    if len(CACHE) > 20000: CACHE.clear()
verdict('H24b trend day (ER 5-min), strongest 5 with the market (11:00)', pd.DataFrame(out, columns=COLS))
