# V0.2 H19 (hold to close) / H20 (ORB5) - refinements of H12. Spec frozen in v02/REGISTER.md (6ee67c3) before this ran.
# Usage: python3 -I h19_h20.py DATA_DIR NEWS_CSV
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np, pandas as pd
from common import YEARS, COST, load_daily, universe, grids, clean_bars, orb15, report
from events import build

def orb(rows, G, rng_min=15, k_stop=0.5, trail_at=1.5, trail_by=1.0, last_entry=225):
    """Same engine as common.orb15 (clean=True) with a configurable opening-range length."""
    out = []
    for r in rows.itertuples():
        hi, lo, cl = (np.asarray(a[r.row], dtype=np.float64) for a in G[r.yr])
        hi, lo = clean_bars(hi, lo, cl, r.atr20)
        rh, rl = hi[:rng_min].max(), lo[:rng_min].min(); side = 0
        for m in range(rng_min, last_entry):
            if hi[m] > rh: side, e, m0 = 1, rh, m; break
            if lo[m] < rl: side, e, m0 = -1, rl, m; break
        if side == 0: continue
        d = k_stop * r.atr20 * e; stop = e - side * d; best = e; px = None
        for m in range(m0, 360):
            if (side > 0 and lo[m] <= stop) or (side < 0 and hi[m] >= stop): px = stop; break
            best = max(best, hi[m]) if side > 0 else min(best, lo[m])
            if side * (best - e) >= trail_at * d:
                stop = (max(stop, best - trail_by * d) if side > 0 else min(stop, best + trail_by * d))
        if px is None: px = cl[359]
        out.append((r.day, r.yr, r.sym, side, m0, (side * (px - e) - COST * e) / d))
    return pd.DataFrame(out, columns=['day', 'yr', 'sym', 'side', 'm0', 'R'])

DD, NEWS = sys.argv[1], sys.argv[2]
D = load_daily(DD); U = universe(D); U = U[U.day <= '2026-11-09']; G = grids(DD)
ev = build(NEWS, D.day.unique())
U['res'] = pd.Series(list(zip(U.sym, U.day)), index=U.index).isin(ev['results'])
U['react'] = U.gap.abs() / U.atr20
Q = U[U.res & (U.react >= 0.5)]

base = orb15(Q, G, clean=True)
chk = orb(Q, G)
assert len(chk) == len(base) and np.allclose(chk.R.values, base.R.values), 'engine copy differs from common.orb15'
report('H12 base', base)
V = {'H19 hold to close (no trail)': orb(Q, G, trail_at=1e9), 'H20 ORB5 (range 09:15-09:19)': orb(Q, G, rng_min=5)}
keys = Q[['day', 'yr', 'sym']].drop_duplicates()
def per_sd(T): return keys.merge(T[['day', 'sym', 'R']], on=['day', 'sym'], how='left').R.fillna(0.0).values
b = per_sd(base)
def tt(x): return x.mean() / x.std() * np.sqrt(len(x))
def lossdays(T): dd = T.groupby('day').R.sum().reindex(sorted(keys.day.unique()), fill_value=0); return int((dd < 0).sum()), round(dd.min(), 1)
for name, T in V.items():
    report(name, T)
    v = per_sd(T); diff = v - b; yr = keys.yr.values
    bld, chkp = yr <= '2024', yr >= '2025'
    ty = {y: T[T.yr == y].R.mean() for y in YEARS}
    tb, tc = tt(T[T.yr <= '2024'].R), tt(T[T.yr >= '2025'].R)
    lb, lv = lossdays(base), lossdays(T)
    checks = {'per stock-day higher in BUILD': v[bld].mean() > b[bld].mean(),
              'per stock-day higher in CHECK': v[chkp].mean() > b[chkp].mean(),
              'paired diff t >= 2': tt(diff) >= 2,
              'better in >= 4/5 years': sum(v[yr == y].mean() > b[yr == y].mean() for y in YEARS) >= 4,
              'alone: BUILD t >= 2, CHECK t >= 2': tb >= 2 and tc >= 2,
              'alone: >= 4/5 years positive': sum(x > 0 for x in ty.values()) >= 4,
              'losing days <= H12': lv[0] <= lb[0],
              'worst day not worse by > 2R': lv[1] >= lb[1] - 2}
    print(f'\n## {name}: per stock-day {v.mean():+.4f} vs H12 {b.mean():+.4f} | diff t {tt(diff):+.2f} | BUILD {v[bld].mean():+.4f} vs {b[bld].mean():+.4f} | '
          f'CHECK {v[chkp].mean():+.4f} vs {b[chkp].mean():+.4f} | losing days {lv[0]} vs {lb[0]} | worst day {lv[1]} vs {lb[1]}')
    print('   years better:', {y: round(v[yr == y].mean() - b[yr == y].mean(), 4) for y in YEARS})
    for k, ok in checks.items(): print(f'   {"OK  " if ok else "FAIL"} {k}')
    print('   VERDICT:', 'PASS' if all(checks.values()) else 'FAIL')
    T.to_csv('/home/claude/v02data/' + name.split()[0] + '_trades.csv', index=False)
