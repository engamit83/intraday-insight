# V0.2 H17 - candles and candle structure (spec frozen in v02/REGISTER.md before this ran).
# Usage: python3 -I h17_candles.py DATA_DIR [OUT_DIR]
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np, pandas as pd
from common import load_daily, universe, grids, clean_bars, orb15, report, COST

def manage(hi, lo, cl, side, e, m0, d):
    stop = e - side * d; best = e
    for m in range(m0, 360):
        if (side > 0 and lo[m] <= stop) or (side < 0 and hi[m] >= stop): return stop
        best = max(best, hi[m]) if side > 0 else min(best, lo[m])
        if side * (best - e) >= 1.5 * d:
            stop = max(stop, best - d) if side > 0 else min(stop, best + d)
    return cl[359]

def prev_features(D):
    D = D.sort_values(['sym', 'day']).copy(); g = D.groupby('sym')
    for k, c in (('pO', 'open'), ('pH', 'high'), ('pL', 'low'), ('pC', 'close')):
        D[k] = g[c].shift(1); D['p' + k] = g[c].shift(2)
    D['prng'] = D.pH - D.pL
    D['nr7'] = D.prng <= g.prng.transform(lambda x: x.rolling(7, min_periods=7).min()) + 1e-9
    D['inside'] = (D.pH <= D.ppH) & (D.pL >= D.ppL)
    D['L20'] = g.low.transform(lambda x: x.shift(2).rolling(20, min_periods=20).min())
    D['H20'] = g.high.transform(lambda x: x.shift(2).rolling(20, min_periods=20).max())
    body = (D.pC - D.pO).abs(); lw = D[['pO', 'pC']].min(axis=1) - D.pL; uw = D.pH - D[['pO', 'pC']].max(axis=1)
    pos = (D.pC - D.pL) / D.prng.replace(0, np.nan)
    hammer = (lw >= 2 * body) & (pos >= 2 / 3); star = (uw >= 2 * body) & (pos <= 1 / 3)
    beng = (D.pC > D.pO) & (D.ppC < D.ppO) & (D.pC >= D.ppO) & (D.pO <= D.ppC)
    seng = (D.pC < D.pO) & (D.ppC > D.ppO) & (D.pC <= D.ppO) & (D.pO >= D.ppC)
    D['rev'] = np.where((D.pL <= D.L20) & (hammer | beng), 1, np.where((D.pH >= D.H20) & (star | seng), -1, 0))
    D['pos'] = pos
    return D

def top10(C): return C.sort_values('rvol15', ascending=False).groupby('day').head(10)

def pdhl(C, G):
    a, b = [], []
    for r in C.itertuples():
        hi, lo, cl = (np.asarray(x[r.row], dtype=np.float64) for x in G[r.yr])
        hi, lo = clean_bars(hi, lo, cl, r.atr20)
        side = 0
        for m in range(15, 225):
            if hi[m] > r.pH: side, e, m0, lev = 1, r.pH, m, r.pH; break
            if lo[m] < r.pL: side, e, m0, lev = -1, r.pL, m, r.pL; break
        if side == 0: continue
        d = 0.5 * r.atr20 * e; px = manage(hi, lo, cl, side, e, m0, d)
        a.append((r.day, r.yr, r.sym, side, m0, (side * (px - e) - COST * e) / d))
        for m in range(m0, min(m0 + 15, 360)):          # trap: a close back on the other side of the level
            if (side > 0 and cl[m] < lev) or (side < 0 and cl[m] > lev):
                if m < 225:
                    s2 = -side; e2 = cl[m]; d2 = 0.5 * r.atr20 * e2; px2 = manage(hi, lo, cl, s2, e2, m + 1, d2)
                    b.append((r.day, r.yr, r.sym, s2, m, (s2 * (px2 - e2) - COST * e2) / d2))
                break
    cols = ['day', 'yr', 'sym', 'side', 'm0', 'R']
    return pd.DataFrame(a, columns=cols), pd.DataFrame(b, columns=cols)

def one_side(C, G, want):
    T = orb15(C, G, clean=True)
    w = C.set_index(['day', 'sym'])[want]
    if len(T) == 0: return T
    T['want'] = [w.get((d, s), 0) for d, s in zip(T.day, T.sym)]
    return T[T.side == T.want].drop(columns='want')

if __name__ == '__main__':
    DD = sys.argv[1]; OUT = sys.argv[2] if len(sys.argv) > 2 else '/home/claude/v02data'
    D = prev_features(load_daily(DD)); U = universe(D)
    U = U[U.pH.notna() & U.ppH.notna()]
    G = grids(DD); res = {}
    A = top10(U[(U.open > U.pL) & (U.open < U.pH)])
    res['H17a'], res['H17b'] = pdhl(A, G)
    res['H17c'] = orb15(top10(U[U.nr7 & U.inside]), G, clean=True)
    R = U[U.rev != 0].copy(); R['want'] = R.rev; res['H17d'] = one_side(top10(R), G, 'want')
    tr = U[(U.prng >= 1.5 * U.atr20 * U.pC)].copy()
    tr['want'] = np.where(tr.pos >= 0.9, 1, np.where(tr.pos <= 0.1, -1, 0)); tr = tr[tr.want != 0]
    res['H17e'] = one_side(top10(tr), G, 'want')
    os.makedirs(OUT, exist_ok=True)
    for k, t in res.items():
        report(k, t); t.to_csv(os.path.join(OUT, f'{k}_trades.csv'), index=False)
