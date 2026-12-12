# V0.2 H11 - results published DURING market hours: trade the same-day reaction (spec frozen in v02/REGISTER.md before any real-data run).
# Usage: python3 -I h11.py DATA_DIR NEWS_CSV   (same inputs as h0c.py / h4.py)
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np, pandas as pd
from common import load_daily, universe, grids, clean_bars, report, COST
from events import build

def inhours_first(news_csv, trading_days):
    """first results announcement/filing per (symbol, day) published 09:16 <= t <= 13:00 -> minute index a (0 = 09:15)."""
    N = pd.read_csv(news_csv, dtype=str)
    tm = N.time.fillna('').str.slice(0, 8)
    ts = pd.to_datetime(N.date + ' ' + tm, format='%d-%b-%Y %H:%M:%S', errors='coerce')
    ts = ts.fillna(pd.to_datetime(N.date + ' ' + tm, format='%d-%b-%Y %H:%M', errors='coerce'))
    txt = N.text.fillna('')
    isres = ((N.kind == 'announcements') & txt.str.contains('Financial Result|Outcome of Board Meeting', regex=True)) | (N.kind == 'results')
    S = pd.DataFrame({'sym': N.symbol, 'ts': ts})[isres & ts.notna()].copy()
    S['day'] = S.ts.dt.strftime('%Y-%m-%d'); S['a'] = S.ts.dt.hour * 60 + S.ts.dt.minute - 555
    S = S[(S.a >= 1) & (S.a <= 225) & S.day.isin(set(trading_days))]
    return S.sort_values('ts').groupby(['sym', 'day'], as_index=False).first()[['sym', 'day', 'a']]

def react_trades(rows, G, k_stop=0.5, trail_at=1.5, trail_by=1.0, window=120, last_entry=300):
    out = []
    for r in rows.itertuples():
        hi, lo, cl = (np.asarray(x[r.row], dtype=np.float64) for x in G[r.yr])
        hi, lo = clean_bars(hi, lo, cl, r.atr20)
        a = int(r.a); rh, rl = hi[a:a + 15].max(), lo[a:a + 15].min(); side = 0
        for m in range(a + 15, min(a + 15 + window, last_entry)):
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
        out.append((r.day, r.yr, r.sym, side, m0, a, (side * (px - e) - COST * e) / d))
    return pd.DataFrame(out, columns=['day', 'yr', 'sym', 'side', 'm0', 'a', 'R'])

if __name__ == '__main__':
    DD, NEWS = sys.argv[1], sys.argv[2]
    D = load_daily(DD); U = universe(D); U = U[U.day <= '2026-11-09']; G = grids(DD)
    pre = build(NEWS, D.day.unique())['results']               # results known BEFORE the open (= V2-A events) -> excluded
    E = inhours_first(NEWS, D.day.unique())
    C = U.merge(E, on=['sym', 'day'])
    C = C[~pd.Series(list(zip(C.sym, C.day)), index=C.index).isin(pre)].copy()
    rx = []
    for r in C.itertuples():
        cl = np.asarray(G[r.yr][2][r.row], dtype=np.float64); a = int(r.a)
        rx.append(abs(cl[a + 14] / cl[a - 1] - 1) / r.atr20)
    C['react'] = rx
    print('in-hours results stock-days (liquid, not pre-open results):', len(C), '| react >= 0.5:', int((C.react >= 0.5).sum()))
    C = C[C.react >= 0.5].sort_values('react', ascending=False).groupby('day').head(5)
    T = react_trades(C, G); report('H11 in-hours results, same-day reaction', T)
    print('announcement minute (0=09:15) quartiles', C.a.quantile([.25, .5, .75]).round().tolist(), '| long share', round((T.side > 0).mean(), 2))
    print('with first-15-min reaction direction vs against:',
          T.merge(C[['day', 'sym', 'row', 'yr']], on=['day', 'sym', 'yr']).assign(
              w=lambda x: [1 if s == np.sign(G[y][2][rw][aa + 14] - G[y][2][rw][aa - 1]) else 0 for s, y, rw, aa in zip(x.side, x.yr, x.row, x.a)]
          ).groupby('w').R.agg(['mean', 'size']).round(3).to_dict())
    os.makedirs('/home/claude/v02data', exist_ok=True); T.to_csv('/home/claude/v02data/H11_trades.csv', index=False)
