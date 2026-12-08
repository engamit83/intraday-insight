# V0.2 D1 - H0c (V2-A) re-run on bad-print-filtered minute data (spec frozen in v02/REGISTER.md). Usage: python3 -I d1.py DATA_DIR NEWS_CSV
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import pandas as pd
from common import load_daily, universe, grids, orb15, report
from events import build
DD, NEWS = sys.argv[1], sys.argv[2]
D = load_daily(DD); U = universe(D); U = U[U.day <= '2026-11-09']; G = grids(DD)
ev = build(NEWS, D.day.unique())
U['res'] = pd.Series(list(zip(U.sym, U.day)), index=U.index).isin(ev['results'])
U['react'] = U.gap.abs() / U.atr20
C = U[U.res & (U.react >= 0.5)].sort_values('react', ascending=False).groupby('day').head(5)
T0 = orb15(C, G); T1 = orb15(C, G, clean=True)
report('H0c original', T0); report('D1 = H0c on cleaned bars', T1)
M = T0.merge(T1, on=['day', 'sym', 'side'], how='outer', suffixes=('_raw', '_clean'))
M['chg'] = M.R_clean - M.R_raw
print('\ntrades with |change| > 0.5R:', int((M.chg.abs() > 0.5).sum()), 'of', len(M), '| entry changed (missing on one side):', int(M.chg.isna().sum()))
print(M.reindex(M.chg.abs().sort_values(ascending=False).index).head(10).round(3).to_string())
T1.to_csv('/home/claude/v02data/D1_trades.csv', index=False)
