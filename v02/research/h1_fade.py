# V0.2 H1 - fade the opening move on volatile in-play stocks (spec: v02/REGISTER.md H1, frozen before this ran)
# Usage: python3 -I h1_fade.py DATA_DIR   (DATA_DIR/YEAR/daily.pkl + cl/hi/lo.npy from extract.py)
import sys, os, numpy as np, pandas as pd
DD = sys.argv[1]; YEARS = ['2022', '2023', '2024', '2025', '2026']; COST = 0.00195
D = []
for y in YEARS:
    d = pd.read_pickle(os.path.join(DD, y, 'daily.pkl')); d['yr'] = y; d['row'] = np.arange(len(d)); D.append(d)
D = pd.concat(D, ignore_index=True)
D = D[~D.sym.str.startswith('NIFTY') & (D.sym != 'INDIAVIX') & ~D.sym.str.contains(' ')].copy()
D = D.sort_values(['sym', 'day'])
g = D.groupby('sym')
D['rng'] = (D.high - D.low) / D.close
D['atr20'] = g.rng.transform(lambda x: x.shift(1).rolling(20, min_periods=20).mean())
D['to20'] = g.to_cr.transform(lambda x: x.shift(1).rolling(20, min_periods=20).mean())
D['v15avg'] = g.vol15.transform(lambda x: x.shift(1).rolling(10, min_periods=10).mean())
D['rvol15'] = D.vol15 / D.v15avg
D['r15'] = D.c0929 / D.open - 1
D['pclose'] = g.close.shift(1)
U = D[(D.to20 >= 25) & (D.pclose >= 50) & D.atr20.notna() & D.rvol15.notna() & D.open.notna()].copy()
U = U[U.r15.abs() >= 0.01]
U['stretch'] = U.r15.abs() / U.atr20
grids = {y: (np.load(os.path.join(DD, y, 'hi.npy'), mmap_mode='r'), np.load(os.path.join(DD, y, 'lo.npy'), mmap_mode='r'),
             np.load(os.path.join(DD, y, 'cl.npy'), mmap_mode='r')) for y in YEARS}

def sim(rows, k_stop, unit_k):
    out = []
    for r in rows.itertuples():
        hi, lo, cl = (a[r.row] for a in grids[r.yr])
        e = r.c0929; s = -np.sign(r.r15); dstop = k_stop * r.atr20 * e; unit = unit_k * r.atr20 * e
        px = cl[359]; stopped = False
        for m in range(15, 360):
            if (s < 0 and hi[m] >= e + dstop) or (s > 0 and lo[m] <= e - dstop):
                px = e - s * dstop; stopped = True; break
        R = (s * (px - e) - COST * e) / unit
        out.append((r.day, r.yr, r.sym, R, s * (px - e) / e - COST, stopped))
    return pd.DataFrame(out, columns=['day', 'yr', 'sym', 'R', 'pct', 'stopped'])

def stats(t):
    n = len(t); m = t.R.mean(); sd = t.R.std(); tt = m / sd * np.sqrt(n) if n > 1 else np.nan
    dd = t.groupby('day').R.sum(); tday = dd.mean() / dd.std() * np.sqrt(len(dd))
    pos = t.R[t.R > 0].sort_values(ascending=False); top5 = pos.head(5).sum() / t.R.sum() if t.R.sum() > 0 else np.nan
    return dict(n=n, R=round(m, 4), t=round(tt, 2), t_day=round(tday, 2), pct=round(t.pct.mean() * 100, 3), win=round((t.R > 0).mean() * 100, 1),
                stop=round(t.stopped.mean() * 100, 1), days=len(dd), dpos=round((dd > 0).mean() * 100, 1), worstday=round(dd.min(), 2), top5=round(top5, 2) if top5 == top5 else None)

V = {'H1a': ('rvol15', 0.5, 0.5), 'H1b': ('rvol15', 1.0, 1.0), 'H1c': ('rvol15', 3.0, 1.0), 'H1d': ('stretch', 0.5, 0.5)}
res = {}
for name, (rank, ks, ku) in V.items():
    sel = U.sort_values(rank, ascending=False).groupby('day').head(10)
    T = sim(sel, ks, ku); res[name] = T
    print(f'\n== {name}: rank={rank} stop={ks}xATR unit={ku}xATR')
    for lab, part in [('ALL', T)] + [(y, T[T.yr == y]) for y in YEARS] + [('BUILD22-24', T[T.yr <= '2024']), ('CHECK25-26', T[T.yr >= '2025'])]:
        print(f'{lab:11}', stats(part))
    T.to_csv(f'/home/claude/v02data/{name}_trades.csv', index=False)
