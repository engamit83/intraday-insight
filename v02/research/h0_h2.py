# V0.2 H0 (results-day replication) + H2 (catalysts beyond results), specs frozen in v02/REGISTER.md before this ran.
# Usage: python3 -I h0_h2.py DATA_DIR NEWS_CSV
import sys, pandas as pd
import os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import load_daily, universe, grids, orb15, report
from events import build, KEYS
DD, NEWS = sys.argv[1], sys.argv[2]
D = load_daily(DD); U = universe(D); U = U[U.day <= '2026-11-09']
G = grids(DD)
ev = build(NEWS, D.day.unique())
U['k'] = list(zip(U.sym, U.day))
U['res'] = U.k.isin(ev['results'])
print('results stock-days in universe:', int(U.res.sum()), 'of', len(U))
for name, q in (('H0a results + ATR top 10%', 0.90), ('H0b results + ATR top 20%', 0.80)):
    T = orb15(U[U.res & (U.atr_pct >= q)], G); report(name, T); T.to_csv(f'/home/claude/v02data/{name.split()[0]}_trades.csv', index=False)
cat = pd.Series(False, index=U.index)
for k in KEYS: cat |= U.k.isin(ev[k])
C = U[cat & ~U.res].sort_values('atr20', ascending=False)
print('catalyst (non-results) stock-days:', len(C))
for name, n in (('H2a catalyst top 20/day by ATR', 20), ('H2b catalyst top 5/day by ATR', 5)):
    T = orb15(C.groupby('day').head(n), G); report(name, T); T.to_csv(f'/home/claude/v02data/{name.split()[0]}_trades.csv', index=False)
