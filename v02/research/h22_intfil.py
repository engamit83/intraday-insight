# V0.2 H22 - H12 with 'Integrated Filing- Financial' counted as results (spec frozen in v02/REGISTER.md before this ran). Usage: python3 -I h22_intfil.py DATA_DIR NEWS_CSV
import sys, os, tempfile; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np, pandas as pd
from common import load_daily, universe, grids, orb15, report, stats
from events import build
DD, NEWS = sys.argv[1], sys.argv[2]
D = load_daily(DD); U = universe(D); U = U[U.day <= '2026-11-09'].copy(); G = grids(DD)
days = D.day.unique(); ev = build(NEWS, days)['results']
N = pd.read_csv(NEWS, dtype=str); A = N[(N.kind == 'announcements') & N.text.fillna('').str.contains('Integrated Filing- Financial')].copy(); A['kind'] = 'results'
f = os.path.join(tempfile.mkdtemp(), 'intf.csv'); A.to_csv(f, index=False); extra = build(f, days)['results'] - ev
U['react'] = U.gap.abs() / U.atr20; key = pd.Series(list(zip(U.sym, U.day)), index=U.index)
base = U[key.isin(ev) & (U.react >= 0.5)]; new = U[key.isin(extra) & (U.react >= 0.5)]
print('extra results stock-days', len(extra), '| in liquid universe with reaction >= 0.5:', len(new))
TB, TN = orb15(base, G, clean=True), orb15(new, G, clean=True); T = pd.concat([TB, TN], ignore_index=True)
report('H12 (same run)', TB); report('H22 = H12 + integrated filings', T)
print('EXTRA trades only:', stats(TN))
a, b, c = stats(T[T.yr <= '2024']), stats(T[T.yr >= '2025']), stats(T)
yrs = sum(T[T.yr == y].R.mean() > 0 for y in sorted(T.yr.unique()))
ok = b.get('t', 0) >= 2 and a.get('t', 0) >= 2 and yrs >= 4 and c.get('top5') is not None and c['top5'] < 0.5 and len(TN) > 0 and TN.R.mean() > 0
print('VERDICT:', 'PASS' if ok else 'FAIL', '| years+', yrs)
