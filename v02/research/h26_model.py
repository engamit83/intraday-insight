# V0.2 H26 - all-stock, all-day model (spec frozen in v02/REGISTER.md 3a11b11 before any training). Usage: python3 -I h26_model.py DATA_DIR NEWS_CSV
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np, pandas as pd
from sklearn.ensemble import HistGradientBoostingRegressor
from common import YEARS, COST, load_daily, universe, grids, stats
from events import build

DD, NEWS = sys.argv[1], sys.argv[2]
D = load_daily(DD); G = grids(DD)
g = D.groupby('sym')
D['p_ret'] = g.close.shift(1) / g.close.shift(2) - 1
D['p_rng'] = (g.high.shift(1) - g.low.shift(1)) / g.close.shift(1)
D['p_loc'] = (g.close.shift(1) - g.low.shift(1)) / (g.high.shift(1) - g.low.shift(1))
D['r5'] = g.close.shift(1) / g.close.shift(6) - 1
D['r20'] = g.close.shift(1) / g.close.shift(21) - 1
D['hi20'] = g.high.transform(lambda x: x.shift(1).rolling(20, min_periods=20).max())
D['lo20'] = g.low.transform(lambda x: x.shift(1).rolling(20, min_periods=20).min())
D['pH'] = g.high.shift(1); D['pL'] = g.low.shift(1)
U = universe(D); U = U[U.day <= '2026-11-09'].copy()
ev = build(NEWS, D.day.unique()); key = pd.Series(list(zip(U.sym, U.day)), index=U.index)
U['res'] = key.isin(ev['results']).astype(int)
other = set().union(*[ev[k] for k in ev if k != 'results'])
U['oth'] = key.isin(other).astype(int)

# Nifty 50 open / first 15 min
raw = pd.concat([pd.read_pickle(os.path.join(DD, y, 'daily.pkl')).assign(yr=y, row=lambda x: np.arange(len(x))) for y in YEARS], ignore_index=True)
N = raw[raw.sym == 'NIFTY'].drop_duplicates('day').sort_values('day')
N['ngap'] = N.open / N.close.shift(1) - 1; N['n15'] = N.c0929 / N.open - 1
U = U.merge(N[['day', 'ngap', 'n15']], on='day', how='left')

# per-row minute features + long/short trade R (enter minute-14 close, stop 0.5 ATR, else 15:14 close)
feats = []
for y in YEARS:
    S = U[U.yr == y]; rows = S.row.values
    hi = np.asarray(G[y][0])[rows].astype(np.float64); lo = np.asarray(G[y][1])[rows].astype(np.float64); cl = np.asarray(G[y][2])[rows].astype(np.float64)
    atr = S.atr20.values
    prv = np.concatenate([cl[:, :1], cl[:, :-1]], 1); nxt = np.concatenate([cl[:, 1:], cl[:, -1:]], 1)   # D1 bad-print cap
    hi = np.minimum(hi, np.maximum(np.maximum(prv, cl), nxt) * (1 + 0.5 * atr[:, None]))
    lo = np.maximum(lo, np.minimum(np.minimum(prv, cl), nxt) * (1 - 0.5 * atr[:, None]))
    rh, rl, e = hi[:, :15].max(1), lo[:, :15].min(1), cl[:, 14]
    d = 0.5 * atr * e
    out = {}
    for side, name in ((1, 'RL'), (-1, 'RS')):
        stop = e - side * d
        hit = (lo[:, 15:360] <= stop[:, None]) if side > 0 else (hi[:, 15:360] >= stop[:, None])
        anyhit = hit.any(1); px = np.where(anyhit, stop, cl[:, 359])
        out[name] = (side * (px - e) - COST * e) / d
    F = pd.DataFrame({'idx': S.index, 'RL': out['RL'], 'RS': out['RS'],
                      'orng': (rh - rl) / S.open.values / atr, 'cloc': np.where(rh > rl, (e - rl) / np.where(rh > rl, rh - rl, 1), .5)})
    feats.append(F)
F = pd.concat(feats).set_index('idx'); U = U.join(F)
U['gapA'] = U.gap / U.atr20; U['r15A'] = U.r15 / U.atr20; U['rel15'] = U.r15 - U.n15
U['p_retA'] = U.p_ret / U.atr20; U['p_rngA'] = U.p_rng / U.atr20; U['r5A'] = U.r5 / U.atr20; U['r20A'] = U.r20 / U.atr20
U['dhi'] = (U.hi20 / U.open - 1) / U.atr20; U['dlo'] = (U.open / U.lo20 - 1) / U.atr20
U['aboveH'] = (U.open > U.pH).astype(int); U['belowL'] = (U.open < U.pL).astype(int)
U['lto'] = np.log(U.to20); U['wd'] = pd.to_datetime(U.day).dt.weekday
X_COLS = ['gap', 'gapA', 'r15', 'r15A', 'orng', 'cloc', 'rvol15', 'p_retA', 'p_rngA', 'p_loc', 'r5A', 'r20A', 'dhi', 'dlo', 'aboveH', 'belowL',
          'atr_pct', 'lto', 'ngap', 'n15', 'rel15', 'res', 'oth', 'wd']
U = U.replace([np.inf, -np.inf], np.nan).dropna(subset=['RL', 'RS'])
B, C = U[U.yr <= '2024'], U[U.yr >= '2025']
print('rows BUILD', len(B), 'CHECK', len(C), '| mean RL/RS BUILD', round(B.RL.mean(), 3), round(B.RS.mean(), 3))
P = dict(max_iter=300, learning_rate=0.05, max_leaf_nodes=31, min_samples_leaf=200, random_state=0)
mL = HistGradientBoostingRegressor(**P).fit(B[X_COLS], B.RL.clip(-3, 6)); mS = HistGradientBoostingRegressor(**P).fit(B[X_COLS], B.RS.clip(-3, 6))

def pick(Z):
    Z = Z.copy(); Z['pL'] = mL.predict(Z[X_COLS]); Z['pS'] = mS.predict(Z[X_COLS])
    Z['side'] = np.where(Z.pL >= Z.pS, 1, -1); Z['pred'] = np.maximum(Z.pL, Z.pS); Z['R'] = np.where(Z.side > 0, Z.RL, Z.RS)
    Z = Z[Z.pred > 0.10].sort_values('pred', ascending=False).groupby('day').head(5)
    return Z
TB, TC = pick(B), pick(C)
print('\nIN-SAMPLE (BUILD, trained on it - not evidence):', stats(TB))
print('OUT-OF-SAMPLE CHECK 2025-26:', stats(TC))
for y in ('2025', '2026'): print('  ', y, stats(TC[TC.yr == y]))
nr = TC[TC.res == 0]; print('  CHECK normal-day trades:', stats(nr)); print('  CHECK results-day trades:', stats(TC[TC.res == 1]))
s = stats(TC); yrs = all(TC[TC.yr == y].R.mean() > 0 for y in ('2025', '2026'))
ok = (len(TC) >= 100 and s['R'] > 0 and s['t'] >= 2 and s['t_day'] >= 2 and yrs and s['top5'] is not None and s['top5'] < 0.5 and len(nr) > 0 and nr.R.mean() > 0)
print('VERDICT:', 'PASS' if ok else 'FAIL')
imp = pd.Series(np.abs(np.corrcoef(np.c_[B[X_COLS].fillna(0).values, mL.predict(B[X_COLS])].T)[-1, :-1]), index=X_COLS).sort_values(ascending=False)
print('features most linked to the long prediction:', imp.head(8).round(2).to_dict())
TC.to_csv('/home/claude/v02data/H26_check_trades.csv', index=False)
