# V0.2 H29 - results board-meeting calendar as the event source (spec frozen in v02/REGISTER.md, f58a25e, before this ran).
# Usage: python3 -I h29_calendar.py DATA_DIR NEWS_CSV
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np, pandas as pd
from common import load_daily, universe, grids, orb15, report
from events import build
DD, NEWS = sys.argv[1], sys.argv[2]
D = load_daily(DD); U = universe(D); U = U[U.day <= '2026-11-09']; G = grids(DD)
days = np.array(sorted(D.day.unique()))
ev = build(NEWS, days)
N = pd.read_csv(NEWS, dtype=str); B = N[(N.kind == 'board') & N.text.fillna('').str.contains('Financial Result')]
bd = pd.to_datetime(B.date, format='%d-%b-%Y', errors='coerce').dt.strftime('%Y-%m-%d')
P = set()
for s, d in zip(B.symbol, bd):
    if not isinstance(d, str): continue
    P.add((s, d))                                            # meeting day itself (if a trading day)
    i = np.searchsorted(days, d, side='right')               # first trading day strictly after the meeting date
    if i < len(days): P.add((s, days[i]))
print(f'calendar events P: {len(P)} stock-days (before universe/reaction filters)')
U['react'] = U.gap.abs() / U.atr20
key = pd.Series(list(zip(U.sym, U.day)), index=U.index)
U['res'] = key.isin(ev['results']); U['cal'] = key.isin(P)
Q12 = U[U.res & (U.react >= 0.5)]; Q29 = U[U.cal & (U.react >= 0.5)]
T12 = orb15(Q12, G, clean=True); report('H12 reference (filing events)', T12)
T29 = orb15(Q29, G, clean=True); report('H29 calendar events P', T29)
k12 = set(zip(T12.sym, T12.day)); k29 = set(zip(T29.sym, T29.day))
both = T12[[k in k29 for k in zip(T12.sym, T12.day)]]
only29 = T29[[k not in k12 for k in zip(T29.sym, T29.day)]]
only12 = T12[[k not in k29 for k in zip(T12.sym, T12.day)]]
f = lambda x: f'n {len(x)} meanR {x.R.mean():+.3f} t {x.R.mean() / x.R.std() * np.sqrt(len(x)):+.2f}' if len(x) > 1 else f'n {len(x)}'
print(f'\nrecall: {len(both)}/{len(T12)} H12 trades also in P ({len(both) / max(len(T12), 1):.0%}) | {f(both)}')
print(f'P-trades NOT in H12: {f(only29)}')
print(f'H12 trades NOT in P: {f(only12)}')
T29.to_csv('/home/claude/v02data/H29_trades.csv', index=False)
