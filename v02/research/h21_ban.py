# V0.2 H21 - F&O ban entry / exit days (spec frozen in v02/REGISTER.md before this ran). Usage: python3 -I h21_ban.py DATA_DIR NEWS_CSV
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np, pandas as pd
from common import load_daily, universe, grids, orb15, report, stats
DD, NEWS = sys.argv[1], sys.argv[2]
D = load_daily(DD); U = universe(D); U = U[U.day <= '2026-11-09'].copy(); G = grids(DD)
N = pd.read_csv(NEWS, dtype=str); S = N[N.kind == 'secban']
ban = set(zip(S.symbol, S.date))
tdays = sorted(D.day.unique()); prev = {d: tdays[i - 1] for i, d in enumerate(tdays) if i > 0}
U['ban'] = [(s, d) in ban for s, d in zip(U.sym, U.day)]
U['ban_prev'] = [(s, prev.get(d)) in ban for s, d in zip(U.sym, U.day)]
print('ban stock-days in history', len(ban), '| in universe', int(U.ban.sum()), '| ban days on trading days', sum(d in set(tdays) for _, d in ban))
def bar(T):
    a, b, c = stats(T), stats(T[T.yr <= '2024']), stats(T[T.yr >= '2025'])
    yrs = sum(T[T.yr == y].R.mean() > 0 for y in sorted(T.yr.unique()))
    ok = (len(T) >= 100 and b.get('R', -1) > 0 and b.get('t', 0) >= 2 and c.get('R', -1) > 0 and c.get('t', 0) >= 2 and a.get('t_day', 0) >= 3
          and yrs >= 4 and (a.get('top5') is not None and a['top5'] < 0.5))
    return ('PASS' if ok else 'FAIL'), yrs
for name, m in (('H21a first ban day', U.ban & ~U.ban_prev), ('H21b ban exit day', ~U.ban & U.ban_prev)):
    T = orb15(U[m], G, clean=True); report(name, T); v, yrs = bar(T); print(f'## {name}: n {len(T)} years+ {yrs}/5 VERDICT {v}')
