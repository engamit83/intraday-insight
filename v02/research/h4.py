# V0.2 H4 - the day AFTER results (spec frozen in v02/REGISTER.md before this ran; written 9 Dec 2026 19:5x IST, not yet run).
# Usage: python3 -I h4.py DATA_DIR NEWS_CSV   (same inputs as h0c.py / h3.py)
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np, pandas as pd
from common import load_daily, universe, grids, orb15, report
from events import build

def inhours_results(news_csv, trading_days):
    """(symbol, day) for results announcements/filings published DURING market hours (09:15 <= t < 15:30) of a trading day."""
    N = pd.read_csv(news_csv, dtype=str)
    tm = N.time.fillna('').str.slice(0, 8)
    ts = pd.to_datetime(N.date + ' ' + tm, format='%d-%b-%Y %H:%M:%S', errors='coerce')
    ts = ts.fillna(pd.to_datetime(N.date + ' ' + tm, format='%d-%b-%Y %H:%M', errors='coerce'))
    txt = N.text.fillna('')
    isres = ((N.kind == 'announcements') & txt.str.contains('Financial Result|Outcome of Board Meeting', regex=True)) | (N.kind == 'results')
    S = pd.DataFrame({'symbol': N.symbol, 'ts': ts})[isres & ts.notna()]
    day = S.ts.dt.normalize(); mins = S.ts.dt.hour * 60 + S.ts.dt.minute
    S = S[(mins >= 555) & (mins < 930) & day.isin(pd.to_datetime(pd.Series(sorted(trading_days))))]
    return set(zip(S.symbol, S.ts.dt.strftime('%Y-%m-%d')))

DD, NEWS = sys.argv[1], sys.argv[2]
D = load_daily(DD)
tdays = sorted(D.day.unique()); prev = dict(zip(tdays[1:], tdays[:-1]))
g = D.groupby('sym')
D['pday'] = g.day.shift(1); D['pclose2'] = g.close.shift(2)
D['pmove'] = D.pclose / D.pclose2 - 1                     # move of day d-1, close to close (known before d's open)
D['pgap'] = g.gap.shift(1); D['patr'] = g.atr20.shift(1)
U = universe(D); G = grids(DD)
U = U[U.day.map(prev).notna() & (U.pday == U.day.map(prev)) & (U.day.map(prev) <= '2026-11-09')].copy()
ev = build(NEWS, D.day.unique()); res = ev['results']
U['res_d'] = pd.Series(list(zip(U.sym, U.day)), index=U.index).isin(res)
U['res_p'] = pd.Series(list(zip(U.sym, U.day.map(prev))), index=U.index).isin(res)

# H4a: d-1 was a V2-A pick (results before 09:15 of d-1, |gap|/ATR20 >= 0.5, top 5 of d-1 by reaction); trade d (not itself a results day)
Dall = universe(D); Dall['res'] = pd.Series(list(zip(Dall.sym, Dall.day)), index=Dall.index).isin(res)
Dall['react'] = Dall.gap.abs() / Dall.atr20
V2A = Dall[Dall.res & (Dall.react >= 0.5) & (Dall.day <= '2026-11-09')].sort_values('react', ascending=False).groupby('day').head(5)
picks = set(zip(V2A.sym, V2A.day))
A = U[pd.Series(list(zip(U.sym, U.day.map(prev))), index=U.index).isin(picks) & ~U.res_d].copy()
A['prank'] = A.pgap.abs() / A.patr
A = A.sort_values('prank', ascending=False).groupby('day').head(5)
print('H4a candidates', len(A), 'days', A.day.nunique())
TA = orb15(A, G, clean=True); report('H4a day-2 after a V2-A pick', TA)

# H4b: results published DURING market hours of d-1, |move d-1| / ATR20(d) >= 0.5, top 5/day by that reaction; d not itself a results day
ih = inhours_results(NEWS, D.day.unique())
B = U[pd.Series(list(zip(U.sym, U.day.map(prev))), index=U.index).isin(ih) & ~U.res_d].copy()
B['react'] = B.pmove.abs() / B.atr20
B = B[B.react >= 0.5].sort_values('react', ascending=False).groupby('day').head(5)
print('H4b candidates', len(B), 'days', B.day.nunique(), '| in-hours results stock-days total', len(ih))
TB = orb15(B, G, clean=True); report('H4b next day after in-hours results', TB)

os.makedirs('/home/claude/v02data', exist_ok=True)
TA.to_csv('/home/claude/v02data/H4a_trades.csv', index=False); TB.to_csv('/home/claude/v02data/H4b_trades.csv', index=False)
for k, T, C in (('H4a', TA, A), ('H4b', TB, B)):
    if len(T):
        print(k, 'long share', round((T.side > 0).mean(), 2), '| R by side', T.groupby('side').R.mean().round(3).to_dict())
