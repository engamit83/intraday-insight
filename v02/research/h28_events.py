# V0.2 H28 (pushed as H27) - non-results hard-number events (spec frozen in v02/REGISTER.md before this ran). Usage: python3 -I h28_events.py DATA_DIR NEWS_CSV
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np, pandas as pd
from common import load_daily, universe, grids, orb15, report
from events import build
DD, NEWS = sys.argv[1], sys.argv[2]
D = load_daily(DD); U = universe(D); U = U[U.day <= '2026-11-09']; G = grids(DD)
days = D.day.unique()
ev = build(NEWS, days)
# event days for the H27 categories: reuse events.build timing by temporarily swapping its keyword map
import events
events.KEYS = {'ops': r'Monthly Business Updates|Bagging/Receiving of orders|Commencement of commercial production',
               'cap': r'Buyback|Bonus'}
ev2 = events.build(NEWS, days)
key = pd.Series(list(zip(U.sym, U.day)), index=U.index)
U['res'] = key.isin(ev['results'])
U['react'] = U.gap.abs() / U.atr20
for lab, k in (('H27a operating numbers (monthly updates / orders / production)', 'ops'), ('H27b capital actions (buyback / bonus)', 'cap')):
    Q = U[key.isin(ev2[k]) & ~U.res & (U.react >= 0.5)]
    print(f'\n{lab}: event stock-days in universe {int((key.isin(ev2[k]) & ~U.res).sum())}, qualifiers {len(Q)}')
    T = orb15(Q, G, clean=True); report(lab, T)
    T.to_csv(f'/home/claude/v02data/H28{k}_trades.csv', index=False)
