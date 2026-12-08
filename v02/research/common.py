# V0.2 shared research helpers: daily table with features known at the decision time, minute grids, scoring.
import os, numpy as np, pandas as pd
YEARS = ['2022', '2023', '2024', '2025', '2026']; COST = 0.00195

def load_daily(DD):
    D = []
    for y in YEARS:
        d = pd.read_pickle(os.path.join(DD, y, 'daily.pkl')); d['yr'] = y; d['row'] = np.arange(len(d)); D.append(d)
    D = pd.concat(D, ignore_index=True)
    D = D[~D.sym.str.startswith('NIFTY') & (D.sym != 'INDIAVIX') & ~D.sym.str.contains(' ')].copy().sort_values(['sym', 'day'])
    g = D.groupby('sym')
    D['rng'] = (D.high - D.low) / D.close
    D['atr20'] = g.rng.transform(lambda x: x.shift(1).rolling(20, min_periods=20).mean())
    D['to20'] = g.to_cr.transform(lambda x: x.shift(1).rolling(20, min_periods=20).mean())
    D['v15avg'] = g.vol15.transform(lambda x: x.shift(1).rolling(10, min_periods=10).mean())
    D['rvol15'] = D.vol15 / D.v15avg
    D['r15'] = D.c0929 / D.open - 1
    D['pclose'] = g.close.shift(1)
    D['gap'] = D.open / D.pclose - 1
    return D

def universe(D):
    U = D[(D.to20 >= 25) & (D.pclose >= 50) & D.atr20.notna() & D.open.notna()].copy()
    U['atr_pct'] = U.groupby('day').atr20.rank(pct=True)
    return U

def grids(DD):
    return {y: tuple(np.load(os.path.join(DD, y, f'{n}.npy'), mmap_mode='r') for n in ('hi', 'lo', 'cl')) for y in YEARS}

def clean_bars(hi, lo, cl, atr):
    """D1 bad-print filter: cap each minute's high/low to the neighbouring closes +- 0.5 x ATR20."""
    prv = np.r_[cl[0], cl[:-1]]; nxt = np.r_[cl[1:], cl[-1]]
    top = np.maximum(np.maximum(prv, cl), nxt) * (1 + 0.5 * atr); bot = np.minimum(np.minimum(prv, cl), nxt) * (1 - 0.5 * atr)
    return np.minimum(hi, top), np.maximum(lo, bot)

def orb15(rows, G, k_stop=0.5, trail_at=1.5, trail_by=1.0, last_entry=225, clean=False):
    """ORB15 either side, spec in REGISTER H0. minute index: 0=09:15, 15=09:30, 225=13:00, 359=15:14."""
    out = []
    for r in rows.itertuples():
        hi, lo, cl = (np.asarray(a[r.row], dtype=np.float64) for a in G[r.yr])
        if clean: hi, lo = clean_bars(hi, lo, cl, r.atr20)
        rh, rl = hi[:15].max(), lo[:15].min(); side = 0
        for m in range(15, last_entry):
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
        R = (side * (px - e) - COST * e) / d
        out.append((r.day, r.yr, r.sym, side, m0, R))
    return pd.DataFrame(out, columns=['day', 'yr', 'sym', 'side', 'm0', 'R'])

def stats(t):
    if len(t) < 2: return dict(n=len(t))
    n = len(t); m = t.R.mean(); tt = m / t.R.std() * np.sqrt(n)
    dd = t.groupby('day').R.sum(); tday = dd.mean() / dd.std() * np.sqrt(len(dd)) if len(dd) > 1 else np.nan
    tot = t.R.sum(); top5 = t.R.nlargest(5).sum() / tot if tot > 0 else None
    return dict(n=n, R=round(m, 3), t=round(tt, 2), t_day=round(tday, 2), win=round((t.R > 0).mean() * 100, 1), days=len(dd),
                dpos=round((dd > 0).mean() * 100, 1), worst_day=round(dd.min(), 1), sumR=round(tot, 1), top5=None if top5 is None else round(top5, 2))

def report(name, T):
    print(f'\n== {name}')
    for lab, part in [('ALL', T)] + [(y, T[T.yr == y]) for y in YEARS] + [('BUILD22-24', T[T.yr <= '2024']), ('CHECK25-26', T[T.yr >= '2025'])]:
        print(f'{lab:11}', stats(part))
