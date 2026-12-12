# V0.2 H8 - order book at the breakout (spec frozen in v02/REGISTER.md before this ran).
# Usage: python3 -I h8_book.py DATA_DIR BOOK_DIR
import sys, os, glob; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np, pandas as pd
from common import load_daily, COST

DD, BK = sys.argv[1], sys.argv[2]
D = load_daily(DD)
D = D[(D.to20 >= 25) & (D.pclose >= 50) & D.atr20.notna()][['sym', 'day', 'atr20', 'close']]
last = D.sort_values('day').groupby('sym').tail(1)          # for days after the daily tables end

def tmin(t):  # 'HH:MM:SS' -> minute index from 09:15
    return (int(t[:2]) - 9) * 60 + int(t[3:5]) - 15

rows, skipped = [], []
for f in sorted(glob.glob(os.path.join(BK, 'book-*.csv'))):
    day = os.path.basename(f)[5:15]
    B = pd.read_csv(f, usecols=['time', 'symbol', 'price', 'total_buy_qty', 'total_sell_qty'])
    nsym = B.symbol.nunique(); tq = (B.total_buy_qty + B.total_sell_qty).gt(0).mean()
    if nsym < 300 or tq < 0.5 or B.time.min() > '09:16': skipped.append((day, nsym, round(tq, 2), B.time.min())); continue
    B['m'] = B.time.map(tmin); B = B[(B.m >= 0) & (B.m <= 359) & (B.price > 0)]
    # ATR20 / liquidity as known before the day
    prior = D[D.day < day].sort_values('day').groupby('sym').tail(1).set_index('sym')
    for s, g in B.groupby('symbol'):
        if s not in prior.index: continue
        atr = prior.at[s, 'atr20']
        g = g.drop_duplicates('m').set_index('m').sort_index()
        r = g[g.index < 15]
        if len(r) < 10: continue
        rh, rl = r.price.max(), r.price.min()
        later = g[(g.index >= 15)]
        side = 0
        for m, x in later[later.index < 225].iterrows():
            if x.price > rh: side = 1
            elif x.price < rl: side = -1
            if side:
                e = x.price; tb, ts = x.total_buy_qty, x.total_sell_qty; m0 = m; break
        if not side or tb + ts <= 0: continue
        obi = (tb - ts) / (tb + ts)
        d = 0.5 * atr * e; stop = e - side * d; best = e; px = None
        for m, x in later[later.index > m0].iterrows():
            p = x.price
            if m >= 359: px = p; break
            if (side > 0 and p <= stop) or (side < 0 and p >= stop): px = min(stop, p) if side > 0 else max(stop, p); break
            best = max(best, p) if side > 0 else min(best, p)
            if side * (best - e) >= 1.5 * d: stop = max(stop, best - d) if side > 0 else min(stop, best + d)
        if px is None: px = later.price.iloc[-1]
        rows.append((day, s, side, m0, obi, obi * side, (side * (px - e) - COST * e) / d))

T = pd.DataFrame(rows, columns=['day', 'sym', 'side', 'm0', 'obi', 'agree', 'R'])
T.to_csv('/home/claude/v02data/H8_all_breaks.csv', index=False)
print('skipped days:', skipped)
days = sorted(T.day.unique()); half = set(days[:len(days) // 2])
def st(t, lab):
    if len(t) < 3: print(lab, 'n', len(t)); return
    dd = t.groupby('day').R.mean()
    td = dd.mean() / dd.std() * np.sqrt(len(dd))
    h1 = t[t.day.isin(half)].R.mean(); h2 = t[~t.day.isin(half)].R.mean()
    print(f'{lab:28} n {len(t):5} days {t.day.nunique():3} meanR {t.R.mean():+.3f} t-day {td:+.2f} win {100*(t.R>0).mean():.0f}% | half1 {h1:+.3f} half2 {h2:+.3f}')
print('book days used', len(days), days[0], '..', days[-1])
st(T, 'ALL breaks (baseline)')
A = T[T.agree >= 0.2].sort_values('agree', ascending=False).groupby('day').head(10)
st(A, 'H8a book agrees, top10/day')
st(T[T.agree >= 0.2], 'book agrees (all)')
st(T[T.agree <= -0.2], 'book against (all)')
for lo, hi in [(-1, -0.5), (-0.5, -0.2), (-0.2, 0.2), (0.2, 0.5), (0.5, 1.01)]:
    st(T[(T.agree >= lo) & (T.agree < hi)], f'agree in [{lo},{hi})')
