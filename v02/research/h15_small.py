# V0.2 H15 - results-day strategy on smaller stocks (spec frozen in v02/REGISTER.md before this ran). Usage: python3 -I h15_small.py DATA_DIR NEWS_CSV
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import pandas as pd
from common import load_daily, grids, orb15, report
from events import build
DD, NEWS = sys.argv[1], sys.argv[2]
D = load_daily(DD)
U = D[(D.to20 >= 10) & (D.to20 < 25) & (D.pclose >= 50) & D.atr20.notna() & D.open.notna() & (D.day <= '2026-11-09')].copy()
G = grids(DD); ev = build(NEWS, D.day.unique())
U['res'] = pd.Series(list(zip(U.sym, U.day)), index=U.index).isin(ev['results'])
U['react'] = U.gap.abs() / U.atr20
C = U[U.res & (U.react >= 0.5)]
T = orb15(C, G, clean=True)
atr = C.set_index(['day', 'sym']).atr20
T['R'] = T.R - 0.0005 / (0.5 * pd.Series([atr[(d, s)] for d, s in zip(T.day, T.sym)], index=T.index))   # extra 0.05% spread
report('H15 smaller results stocks (10-25 cr), cost 0.245%', T); T.to_csv('/home/claude/v02data/H15_trades.csv', index=False)
