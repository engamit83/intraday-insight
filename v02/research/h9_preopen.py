# V0.2 H9 - pre-open order book (09:00-09:08) predicts the day (spec frozen in v02/REGISTER.md before this ran).
# Usage: python3 -I h9_preopen.py DATA_DIR FEED_DATA_DIR
import sys, os, glob; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np, pandas as pd
from common import load_daily, COST

DD, FD = sys.argv[1], sys.argv[2]
D = load_daily(DD)
D = D[(D.to20 >= 25) & (D.pclose >= 50) & D.atr20.notna()][['sym', 'day', 'atr20']]

def tmin(t): return (int(t[:2]) - 9) * 60 + int(t[3:5]) - 15

rows, skipped = [], []
for pf in sorted(glob.glob(os.path.join(FD, 'preopen-*.csv'))):
    day = os.path.basename(pf)[8:18]
    bf = os.path.join(FD, f'book-{day}.csv')
    if not os.path.exists(bf): skipped.append((day, 'no book')); continue
    P = pd.read_csv(pf, usecols=['time', 'symbol', 'price', 'total_buy_qty', 'total_sell_qty', 'prev_close'])
    P = P[(P.time <= '09:08:00') & (P.total_buy_qty + P.total_sell_qty > 0)].sort_values('time').groupby('symbol').tail(1)
    B = pd.read_csv(bf, usecols=['time', 'symbol', 'price'])
    if P.symbol.nunique() < 300 or B.symbol.nunique() < 300 or B.time.min() > '09:16': skipped.append((day, P.symbol.nunique(), B.time.min())); continue
    B['m'] = B.time.map(tmin); B = B[(B.m >= 0) & (B.m <= 359) & (B.price > 0)]
    prior = D[D.day < day].sort_values('day').groupby('sym').tail(1).set_index('sym')
    P = P[P.symbol.isin(prior.index)].copy()
    P['pib'] = (P.total_buy_qty - P.total_sell_qty) / (P.total_buy_qty + P.total_sell_qty)
    P['gapi'] = P.price / P.prev_close - 1
    G = {s: g.drop_duplicates('m').set_index('m').price.sort_index() for s, g in B[B.symbol.isin(P.symbol)].groupby('symbol')}
    for r in P.itertuples():
        g = G.get(r.symbol)
        if g is None or len(g) < 100 or g.index[0] > 1: continue
        side = 1 if r.pib > 0 else -1; atr = prior.at[r.symbol, 'atr20']
        e = g.iloc[0]; d = 0.5 * atr * e; stop = e - side * d; best = e; px = None
        for m, p in g.iloc[1:].items():
            if m >= 359: px = p; break
            if (side > 0 and p <= stop) or (side < 0 and p >= stop): px = min(stop, p) if side > 0 else max(stop, p); break
            best = max(best, p) if side > 0 else min(best, p)
            if side * (best - e) >= 1.5 * d: stop = max(stop, best - d) if side > 0 else min(stop, best + d)
        if px is None: px = g.iloc[-1]
        move = g.iloc[-1] / e - 1
        rows.append((day, r.symbol, side, r.pib, r.gapi, move, (side * (px - e) - COST * e) / d))

T = pd.DataFrame(rows, columns=['day', 'sym', 'side', 'pib', 'gapi', 'move', 'R'])
T.to_csv('/home/claude/v02data/H9_all.csv', index=False)
print('skipped:', skipped)
days = sorted(T.day.unique()); half = set(days[:len(days) // 2])
def st(t, lab):
    if len(t) < 3: print(lab, 'n', len(t)); return
    dd = t.groupby('day').R.mean(); td = dd.mean() / dd.std() * np.sqrt(len(dd))
    print(f'{lab:34} n {len(t):5} days {t.day.nunique():3} meanR {t.R.mean():+.3f} t-day {td:+.2f} win {100*(t.R>0).mean():.0f}% | '
          f'half1 {t[t.day.isin(half)].R.mean():+.3f} half2 {t[~t.day.isin(half)].R.mean():+.3f}')
print('days', len(days), days[0], '..', days[-1])
same = (np.sign(T.pib) == np.sign(T.move)).mean()
print(f'PIB sign = 09:15->15:14 move sign: {same:.1%} of {len(T)} stock-days')
for lo in (0.3, 0.5):
    x = T[T.pib.abs() >= lo]; print(f'  |PIB|>={lo}: same-sign {(np.sign(x.pib) == np.sign(x.move)).mean():.1%} (n {len(x)})')
A = T[T.pib.abs() >= 0.3].assign(a=lambda x: x.pib.abs()).sort_values('a', ascending=False).groupby('day').head(10)
st(A, 'H9a |PIB|>=0.3 top10/day')
Bq = T[(T.pib.abs() >= 0.3) & (np.sign(T.pib) == np.sign(T.gapi))].assign(a=lambda x: x.pib.abs()).sort_values('a', ascending=False).groupby('day').head(10)
st(Bq, 'H9b + gap same sign, top10/day')
st(T, 'all liquid (side = PIB sign)')
