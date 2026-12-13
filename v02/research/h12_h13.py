# V0.2 H12 / H13 - V2-A capacity (spec frozen in v02/REGISTER.md before this ran). Usage: python3 -I h12_h13.py DATA_DIR NEWS_CSV
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np, pandas as pd
from common import load_daily, universe, grids, orb15, report
from events import build
DD, NEWS = sys.argv[1], sys.argv[2]
D = load_daily(DD); U = universe(D); U = U[U.day <= '2026-11-09']; G = grids(DD)
ev = build(NEWS, D.day.unique())
U['res'] = pd.Series(list(zip(U.sym, U.day)), index=U.index).isin(ev['results'])
U['react'] = U.gap.abs() / U.atr20
Q = U[U.res & (U.react >= 0.5)].sort_values('react', ascending=False)
Q['rank'] = Q.groupby('day').cumcount() + 1
T12 = orb15(Q, G, clean=True); report('H12 all qualifiers (no cap)', T12); T12.to_csv('/home/claude/v02data/H12_trades.csv', index=False)
rk = Q.set_index(['day', 'sym'])['rank']
T12['rank'] = [rk.get((d, s)) for d, s in zip(T12.day, T12.sym)]
x = T12[T12['rank'] > 5]
print(f'\nextra trades (rank 6+): n {len(x)} meanR {x.R.mean():+.3f} t {x.R.mean()/x.R.std()*np.sqrt(len(x)):+.2f} | trades per qualifying day: {len(T12)/T12.day.nunique():.1f}')
C13 = U[U.res & (U.react >= 1.0)].sort_values('react', ascending=False).groupby('day').head(5)
T13 = orb15(C13, G, clean=True); report('H13 react >= 1.0 top 5/day', T13); T13.to_csv('/home/claude/v02data/H13_trades.csv', index=False)
