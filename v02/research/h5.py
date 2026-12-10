# V0.2 H5 - V2-A ranked by the stock's OWN reaction (gap minus Nifty's gap). Spec frozen in v02/REGISTER.md before this ran
# (written 10 Dec 2026 19:4x IST by the cloud-only daily session; NOT yet run on real data). Usage: python3 -I h5.py DATA_DIR NEWS_CSV
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np, pandas as pd
from common import YEARS, load_daily, universe, grids, orb15, report, stats
from events import build

DD, NEWS = sys.argv[1], sys.argv[2]
# Nifty 50 daily open/close from the same daily tables (load_daily drops index rows, so read them raw)
raw = pd.concat([pd.read_pickle(os.path.join(DD, y, 'daily.pkl')) for y in YEARS], ignore_index=True)
names = sorted(s for s in raw.sym.unique() if s.upper().replace(' ', '') in ('NIFTY50', 'NIFTY'))
assert len(names) >= 1, 'Nifty 50 not found in daily tables: ' + str(sorted(s for s in raw.sym.unique() if s.upper().startswith('NIFTY'))[:20])
N = raw[raw.sym == names[0]].sort_values('day').drop_duplicates('day')
N['ngap'] = N.open / N.close.shift(1) - 1
print('Nifty symbol used:', names[0], '| days', len(N), '| ngap median abs %.3f%%' % (N.ngap.abs().median() * 100))

D = load_daily(DD); U = universe(D); U = U[U.day <= '2026-11-09'].copy(); G = grids(DD)
U = U.merge(N[['day', 'ngap']], on='day', how='left')
ev = build(NEWS, D.day.unique())
U['res'] = pd.Series(list(zip(U.sym, U.day)), index=U.index).isin(ev['results'])
U['react'] = U.gap.abs() / U.atr20                                  # V2-A (H0c / D1)
U['react_own'] = (U.gap - U.ngap).abs() / U.atr20                   # H5: market part removed (beta 1, nothing fitted)
R = U[U.res & U.ngap.notna()]
print('results stock-days with Nifty gap known:', len(R), '| missing Nifty gap:', int((U.res & U.ngap.isna()).sum()))

base = R[R.react >= 0.5].sort_values('react', ascending=False).groupby('day').head(5)
h5 = R[R.react_own >= 0.5].sort_values('react_own', ascending=False).groupby('day').head(5)
kb, kh = set(zip(base.day, base.sym)), set(zip(h5.day, h5.sym))
print('picks V2-A', len(base), '| H5', len(h5), '| shared', len(kb & kh), '| only V2-A', len(kb - kh), '| only H5', len(kh - kb))

TB = orb15(base, G, clean=True); TH = orb15(h5, G, clean=True)
report('V2-A (D1 baseline, same run)', TB); report('H5 own-reaction top 5/day', TH)
for lab, T in (('only-H5 trades', TH[~pd.Series(list(zip(TH.day, TH.sym))).isin(kb).values]),
               ('only-V2A trades', TB[~pd.Series(list(zip(TB.day, TB.sym))).isin(kh).values])):
    print(f'{lab:16}', stats(T))
cmp = {k: (round(TB[m].R.mean(), 3), round(TH[m2].R.mean(), 3)) for k, m, m2 in
       (('BUILD22-24', TB.yr <= '2024', TH.yr <= '2024'), ('CHECK25-26', TB.yr >= '2025', TH.yr >= '2025'))}
print('mean R V2-A vs H5:', cmp)
os.makedirs('/home/claude/v02data', exist_ok=True); TH.to_csv('/home/claude/v02data/H5_trades.csv', index=False)
