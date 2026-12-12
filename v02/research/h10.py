# V0.2 H10 - non-results catalyst + gap reaction (spec frozen in v02/REGISTER.md before this ran). Usage: python3 -I h10.py DATA_DIR NEWS_CSV
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import pandas as pd
from common import load_daily, universe, grids, orb15, report
from events import build
DD, NEWS = sys.argv[1], sys.argv[2]
D = load_daily(DD); U = universe(D); U = U[U.day <= '2026-11-09']; G = grids(DD)
ev = build(NEWS, D.day.unique())
key = pd.Series(list(zip(U.sym, U.day)), index=U.index)
cat = set().union(*[ev[k] for k in ('acq', 'takeover', 'press', 'analyst', 'mgmt')])
U['react'] = U.gap.abs() / U.atr20
C = U[key.isin(cat) & ~key.isin(ev['results']) & (U.react >= 0.5)].sort_values('react', ascending=False).groupby('day').head(5)
print('candidates', len(C), 'days', C.day.nunique())
T = orb15(C, G, clean=True); report('H10 catalyst + reaction top 5/day', T); T.to_csv('/home/claude/v02data/H10_trades.csv', index=False)
