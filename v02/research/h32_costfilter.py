# V0.2 H32 - H12 under realistic costs + cost-size filter (spec frozen in v02/REGISTER.md before this ran). Usage: python3 -I h32_costfilter.py DATA_DIR NEWS_CSV
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np, pandas as pd
import common
from common import load_daily, universe, grids, orb15, report, stats
from events import build
DD, NEWS = sys.argv[1], sys.argv[2]
D = load_daily(DD); U = universe(D); U = U[U.day <= '2026-11-09']; G = grids(DD)
ev = build(NEWS, D.day.unique())
U['res'] = pd.Series(list(zip(U.sym, U.day)), index=U.index).isin(ev['results'])
U['react'] = U.gap.abs() / U.atr20
Q = U[U.res & (U.react >= 0.5)]
T0 = orb15(Q, G, clean=True); report('DATA CHECK H12 @0.195%', T0)
common.COST = 0.00265
T = orb15(Q, G, clean=True)
atr = Q.set_index(['day', 'sym']).atr20
T['atr20'] = [atr.loc[(d, s)] for d, s in zip(T.day, T.sym)]
report('H12 @ realistic 0.265% (all)', T)
K, S = T[T.atr20 >= 0.025], T[T.atr20 < 0.025]
report('H32 KEPT (ATR20 >= 2.5%) @0.265%', K)
report('H32 SKIPPED (ATR20 < 2.5%) @0.265%', S)
for lab, lo, hi in [('<2.5', 0, .025), ('2.5-4', .025, .04), ('>=4', .04, 9)]:
    p = T[(T.atr20 >= lo) & (T.atr20 < hi)]; print('band', lab, stats(p))
T.to_csv('/home/claude/v02data/H32_trades.csv', index=False)
