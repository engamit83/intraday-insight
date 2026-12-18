# V0.2 H18 - Nifty-gap day filter for the live rule H12. Spec frozen in v02/REGISTER.md (cdf4592) before this ran.
# Usage: python3 -I h18.py DATA_DIR NEWS_CSV
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np, pandas as pd
from common import YEARS, load_daily, universe, grids, orb15, report, stats
from events import build

DD, NEWS = sys.argv[1], sys.argv[2]
raw = pd.concat([pd.read_pickle(os.path.join(DD, y, 'daily.pkl')) for y in YEARS], ignore_index=True)
names = sorted(s for s in raw.sym.unique() if s.upper().replace(' ', '') in ('NIFTY50', 'NIFTY'))
assert names, 'Nifty 50 not found'
N = raw[raw.sym == names[0]].sort_values('day').drop_duplicates('day')
N['ngap'] = N.open / N.close.shift(1) - 1

# H12 exactly as h12_h13.py
D = load_daily(DD); U = universe(D); U = U[U.day <= '2026-11-09']; G = grids(DD)
ev = build(NEWS, D.day.unique())
U['res'] = pd.Series(list(zip(U.sym, U.day)), index=U.index).isin(ev['results'])
U['react'] = U.gap.abs() / U.atr20
Q = U[U.res & (U.react >= 0.5)]
T = orb15(Q, G, clean=True).merge(N[['day', 'ngap']], on='day', how='left')
print('H12 trades', len(T), '| missing Nifty gap', int(T.ngap.isna().sum()))
report('H12 base (same run)', T)

def tstat(x): return x.R.mean() / x.R.std() * np.sqrt(len(x)) if len(x) > 1 else np.nan
def lossdays(x, alldays):   # losing days per 100 days on which H12 traded (skipped days count as 0 = not losing)
    dd = x.groupby('day').R.sum().reindex(alldays, fill_value=0.0); return round((dd < 0).mean() * 100, 1)

alldays = sorted(T.day.unique())
skips = {'H18a big Nifty gap day (|gap| >= 0.75%)': T.ngap.abs() >= 0.0075,
         'H18b against a Nifty gap >= 0.30%': (T.ngap.abs() >= 0.003) & (np.sign(T.ngap) == -T.side)}
for name, m in skips.items():
    m = m.fillna(False); S, K = T[m], T[~m]
    report(name + ' - KEPT', K); report(name + ' - SKIPPED', S)
    b, c = (lambda x: x[x.yr <= '2024']), (lambda x: x[x.yr >= '2025'])
    kb, kc = tstat(b(K)), tstat(c(K)); kyears = sum(K[K.yr == y].R.mean() > 0 for y in YEARS)
    checks = {'skipped n >= 100': len(S) >= 100,
              'skipped mean < 0, t <= -2': len(S) > 1 and S.R.mean() < 0 and tstat(S) <= -2,
              'skipped < kept in BUILD': len(b(S)) > 0 and b(S).R.mean() < b(K).R.mean(),
              'skipped < kept in CHECK': len(c(S)) > 0 and c(S).R.mean() < c(K).R.mean(),
              'kept BUILD t >= 2 and CHECK t >= 2': kb >= 2 and kc >= 2,
              'kept >= 4/5 years positive': kyears >= 4,
              'kept losing days <= H12': lossdays(K, alldays) <= lossdays(T, alldays)}
    print(f'\n## {name}: skipped n {len(S)} mean {S.R.mean() if len(S) else float("nan"):+.3f} t {tstat(S):+.2f} | '
          f'losing days/100: H12 {lossdays(T, alldays)} kept {lossdays(K, alldays)} | kept years+ {kyears}/5')
    for k, v in checks.items(): print(f'   {"OK  " if v else "FAIL"} {k}')
    verdict = 'INCONCLUSIVE (too few skipped)' if len(S) < 100 else ('PASS' if all(checks.values()) else 'FAIL')
    print('   VERDICT:', verdict)
os.makedirs('/home/claude/v02data', exist_ok=True); T.to_csv('/home/claude/v02data/H18_base_trades.csv', index=False)
