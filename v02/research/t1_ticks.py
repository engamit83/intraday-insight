# V0.2 T1 - V2-A tick-level fill check (spec frozen in v02/REGISTER.md before this ran).
# Usage: python3 -I t1_ticks.py DATA_DIR TRADES_CSV TICKS_DIR
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np, pandas as pd
from common import load_daily, COST
DD, TF, TD = sys.argv[1], sys.argv[2], sys.argv[3]
DAYS = ['2026-10-22', '2026-10-23', '2026-10-26', '2026-10-27', '2026-10-28', '2026-10-29', '2026-10-30', '2026-11-06']
D = load_daily(DD)[['sym', 'day', 'atr20', 'to20']]
T = pd.read_csv(TF); T = T[T.day.isin(DAYS)].merge(D, on=['sym', 'day'], how='left')
def statutory(P):
    brok = 2 * np.minimum(20, 0.0003 * P); stt = 0.00025 * P; txn = 2 * 0.0000322 * P; sebi = 2 * 1e-6 * P; stamp = 0.00003 * P
    return (brok + stt + txn + sebi + stamp + 0.18 * (brok + txn + sebi)) / P
def secs(s): return s.str.slice(0, 2).astype(int) * 3600 + s.str.slice(3, 5).astype(int) * 60 + s.str.slice(6, 12).astype(float)
rows = []
for day, grp in T.groupby('day'):
    X = pd.read_csv(os.path.join(TD, f'ticks-{day}.csv'))
    X = X[X.symbol.isin(grp.sym)].copy(); X['s'] = secs(X.time)
    for t in grp.itertuples():
        x = X[(X.symbol == t.sym)].sort_values('s', kind='stable')
        x = x[(x.price > 0)]
        pre = x[(x.s >= 9 * 3600 + 15 * 60) & (x.s < 9 * 3600 + 30 * 60)]
        if pre.empty: rows.append((day, t.sym, t.R, np.nan, np.nan, 'no ticks')); continue
        rh, rl = pre.price.max(), pre.price.min()
        live = x[(x.s >= 9 * 3600 + 30 * 60) & (x.s < 15 * 3600 + 15 * 60)]
        win = live[live.s < 13 * 3600]
        brk = win[(win.price > rh) | (win.price < rl)]
        if brk.empty: rows.append((day, t.sym, t.R, np.nan, np.nan, 'no break')); continue
        b = brk.iloc[0]; side = 1 if b.price > rh else -1
        e = b.offer if side > 0 else b.bid
        if not (e > 0): e = b.price
        spread = (b.offer - b.bid) / ((b.offer + b.bid) / 2) * 100 if b.offer > 0 and b.bid > 0 else np.nan
        d = 0.5 * t.atr20 * e; stop = e - side * d; best = e; px = None
        after = live[live.s >= b.s]
        for p, bid, off in zip(after.price.values, after.bid.values, after.offer.values):
            if (side > 0 and p <= stop) or (side < 0 and p >= stop):
                px = bid if side > 0 else off
                if not (px > 0): px = p
                break
            best = max(best, p) if side > 0 else min(best, p)
            if side * (best - e) >= 1.5 * d: stop = max(stop, best - d) if side > 0 else min(stop, best + d)
        if px is None:
            last = after.iloc[-1]; px = last.bid if side > 0 else last.offer
            if not (px > 0): px = last.price
        P = 2500 / (0.5 * t.atr20)
        cost = statutory(P) + 2 * 0.00015
        tickR = (side * (px - e) - cost * e) / d
        # minute R recomputed on the same cost basis as C1 at Rs 2,500 (statutory + tier spread + slippage)
        tier = [0.00052, 0.00044, 0.00036, 0.00030, 0.00025][np.searchsorted([50, 100, 250, 500], t.to20, side='right')]
        minR = t.R + COST / (0.5 * t.atr20) - (statutory(P) + tier + 2 * 0.00015) / (0.5 * t.atr20)
        rows.append((day, t.sym, minR, tickR, spread, 'same side' if side == t.side else 'OTHER SIDE'))
R = pd.DataFrame(rows, columns=['day', 'sym', 'minR', 'tickR', 'entry_spread_pct', 'note'])
pd.set_option('display.width', 200); print(R.round(3).to_string())
ok = R.dropna(subset=['tickR'])
print(f'\ntrades {len(R)}, replayed {len(ok)} | minute R mean {ok.minR.mean():+.3f} | tick R mean {ok.tickR.mean():+.3f} | diff (tick-minute) {(ok.tickR-ok.minR).mean():+.3f} '
      f'(median {(ok.tickR-ok.minR).median():+.3f}) | same sign {(np.sign(ok.tickR)==np.sign(ok.minR)).mean()*100:.0f}% | same side {(ok.note=="same side").mean()*100:.0f}%')
print(f'entry spread on results days: median {ok.entry_spread_pct.median():.3f}% mean {ok.entry_spread_pct.mean():.3f}% p90 {ok.entry_spread_pct.quantile(.9):.3f}%')
R.to_csv('/home/claude/v02data/T1_ticks.csv', index=False)
