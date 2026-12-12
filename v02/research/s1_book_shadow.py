# V0.2 S1 - V2-A shadow filter: skip breaks against the order book (spec frozen in v02/REGISTER.md before any data look).
# Usage: python3 -I s1_book_shadow.py BOOK_DIR TRADES_CSV [TRADES_CSV ...]
#   BOOK_DIR   : folder with V0's book-YYYY-MM-DD.csv (time,symbol,price,...,total_buy_qty,total_sell_qty)
#   TRADES_CSV : v02-live output files trades-{live|replay}-DAY.csv (day,sym,side,entry_time,...,R)
import sys, os
import numpy as np, pandas as pd

BK, FILES = sys.argv[1], sys.argv[2:]
CUT, MAXGAP = -0.2, 3   # skip when OBI x side <= -0.2; book row must be <= 3 min before entry

def secs(t): t = str(t); return int(t[:2]) * 3600 + int(t[3:5]) * 60 + int(t[6:8])

T = pd.concat([pd.read_csv(f) for f in FILES if os.path.getsize(f) > 0], ignore_index=True)
T = T.dropna(subset=['sym', 'entry_time']).drop_duplicates(['day', 'sym', 'entry_time'])
T['sd'] = np.where(T.side.astype(str).str.upper().str.startswith('B'), 1, -1)
books, obi, gap = {}, [], []
for r in T.itertuples():
    if r.day not in books:
        f = os.path.join(BK, f'book-{r.day}.csv')
        books[r.day] = pd.read_csv(f, usecols=['time', 'symbol', 'total_buy_qty', 'total_sell_qty']) if os.path.exists(f) else None
    B = books[r.day]
    if B is None: obi.append(np.nan); gap.append(np.nan); continue
    g = B[B.symbol == r.sym].copy(); g['s'] = g.time.map(secs); g = g[g.s <= secs(r.entry_time)]
    g = g[(g.total_buy_qty + g.total_sell_qty) > 0]
    if g.empty: obi.append(np.nan); gap.append(np.nan); continue
    x = g.iloc[-1]; tb, ts = x.total_buy_qty, x.total_sell_qty
    obi.append((tb - ts) / (tb + ts)); gap.append((secs(r.entry_time) - x.s) / 60)
T['obi'] = obi; T['gap_min'] = gap
T['agree'] = T.obi * T.sd
T['grp'] = np.where(T.obi.isna() | (T.gap_min > MAXGAP), 'no data', np.where(T.agree <= CUT, 'SKIP (against)', 'keep'))

days = sorted(T.day.unique()); half = set(days[:len(days) // 2])
def st(t, lab):
    if t.empty: print(f'{lab:16} n     0'); return
    dd = t.groupby('day').R.mean()
    td = dd.mean() / dd.std() * np.sqrt(len(dd)) if len(dd) > 1 and dd.std() > 0 else float('nan')
    h1 = t[t.day.isin(half)].R.mean(); h2 = t[~t.day.isin(half)].R.mean()
    print(f'{lab:16} n {len(t):5} days {t.day.nunique():3} meanR {t.R.mean():+.3f} sumR {t.R.sum():+7.2f} t-day {td:+.2f} win {100*(t.R>0).mean():3.0f}% | half1 {h1:+.3f} half2 {h2:+.3f}')
print(f'trade files {len(FILES)} | days {len(days)} ({days[0]} .. {days[-1]})' if days else 'no trades')
st(T, 'ALL V2-A')
for gname in ['keep', 'SKIP (against)', 'no data']: st(T[T.grp == gname], gname)
st(T[T.grp != 'SKIP (against)'], 'WITH FILTER')
lose_all = (T.groupby('day').R.sum() < 0).sum(); lose_f = (T[T.grp != 'SKIP (against)'].groupby('day').R.sum().reindex(days, fill_value=0) < 0).sum()
print(f'losing days: all {lose_all} | with filter {lose_f}')
out = os.environ.get('S1_OUT')
if out: T.drop(columns=['sd']).to_csv(out, index=False); print('per-trade table ->', out)
