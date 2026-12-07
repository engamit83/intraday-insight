# V0.2 H0c - results day + gap reaction (spec frozen in v02/REGISTER.md before this ran). Usage: python3 -I h0c.py DATA_DIR NEWS_CSV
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
T = orb15(C, G); report('H0c results + gap reaction top 5/day', T); T.to_csv('/home/claude/v02data/H0c_trades.csv', index=False)
print('long share', round((T.side > 0).mean(), 2), '| R by side', T.groupby('side').R.mean().round(3).to_dict())
print('R with gap direction vs against:', T.assign(w=(T.side == pd.Series(C.set_index(['day','sym']).gap.loc[list(zip(T.day,T.sym))].values).apply(lambda g: 1 if g > 0 else -1).values)).groupby('w').R.agg(['mean','size']).round(3).to_dict())
