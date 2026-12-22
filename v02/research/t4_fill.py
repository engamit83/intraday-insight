# V0.2 T4 - conservative fill check (spec in v02/REGISTER.md, registered before data). Usage: python3 -I t4_fill.py TICKS_DIR DAY [DAY ...]
import sys, os, numpy as np, pandas as pd
TD, DAYS = sys.argv[1], sys.argv[2:]
D = 0.0125
def secs(s): return s.str.slice(0, 2).astype(int) * 3600 + s.str.slice(3, 5).astype(int) * 60 + s.str.slice(6, 12).astype(float)
rows = []
for day in DAYS:
    X = pd.read_csv(os.path.join(TD, f'ticks-{day}.csv.gz'), usecols=['time', 'symbol', 'price', 'day_volume', 'bid', 'offer'])
    X = X[(X.price > 0) & X.day_volume.notna()].copy(); X['s'] = secs(X.time)
    X = X[(X.s >= 9 * 3600 + 15 * 60) & (X.s <= 15 * 3600 + 30 * 60)]
    to = X.groupby('symbol').apply(lambda g: (g.day_volume.max() - g.day_volume.min()) * g.price.mean())
    keep = to[(to >= 25e7)].index
    X = X[X.symbol.isin(keep)]
    for sym, x in X.groupby('symbol', sort=False):
        x = x.sort_values('s', kind='stable')
        if x.price.median() < 50: continue
        pre = x[x.s < 9 * 3600 + 30 * 60]
        if len(pre) < 5: continue
        rh, rl = pre.price.max(), pre.price.min()
        live = x[(x.s >= 9 * 3600 + 30 * 60) & (x.s < 15 * 3600 + 15 * 60)]
        win = live[live.s < 13 * 3600]
        brk = win[(win.price > rh) | (win.price < rl)]
        if brk.empty: continue
        b = brk.iloc[0]; side = 1 if b.price > rh else -1
        q = b.offer if side > 0 else b.bid
        if not (q > 0): q = b.price
        c = max(q, b.price) if side > 0 else min(q, b.price)
        eg = side * (c - q) / b.price          # >= 0: how much worse the conservative entry is
        # stop exit at 1.25% from the conservative entry
        stop = c - side * D * c; after = live[live.s > b.s]
        hit = after[(after.price <= stop)] if side > 0 else after[(after.price >= stop)]
        xg = np.nan
        if not hit.empty:
            h = hit.iloc[0]; qx = h.bid if side > 0 else h.offer
            if not (qx > 0): qx = h.price
            cx = min(qx, h.price) if side > 0 else max(qx, h.price)
            xg = side * (qx - cx) / h.price
        rows.append((day, sym, side, b.price, q, c, eg * 100, eg / D, xg * 100 if xg == xg else np.nan, xg / D if xg == xg else np.nan,
                     (b.offer - b.bid) / b.price * 100 if b.offer > 0 and b.bid > 0 else np.nan))
    print(day, 'done', len(rows), flush=True)
R = pd.DataFrame(rows, columns=['day', 'sym', 'side', 'brk_px', 'quote_fill', 'cons_fill', 'entry_gap_pct', 'entry_gap_R', 'exit_gap_pct', 'exit_gap_R', 'spread_pct'])
R.to_csv('/home/claude/v02data/T4_fill.csv', index=False)
print(f'\nbreaks {len(R)} | entry: quote better than trade price in {(R.entry_gap_pct > 0).mean()*100:.0f}% | mean gap {R.entry_gap_pct.mean():.4f}% = {R.entry_gap_R.mean():.4f}R '
      f'(median {R.entry_gap_R.median():.4f}R, p90 {R.entry_gap_R.quantile(.9):.4f}R)')
E = R.dropna(subset=['exit_gap_R'])
print(f'stop exits {len(E)} | quote better in {(E.exit_gap_pct > 0).mean()*100:.0f}% | mean gap {E.exit_gap_pct.mean():.4f}% = {E.exit_gap_R.mean():.4f}R')
tot = R.entry_gap_R.mean() + (E.exit_gap_R.mean() * len(E) / len(R))
print(f'total mean gap per trade (entry + exit weighted by stop share {len(E)/len(R):.2f}): {tot:.4f}R | worst case (entry + every exit a stop): {R.entry_gap_R.mean() + E.exit_gap_R.mean():.4f}R')
print('by day:'); print(R.groupby('day').agg(n=('sym', 'size'), entry_R=('entry_gap_R', 'mean'), exit_R=('exit_gap_R', 'mean'), spread=('spread_pct', 'median')).round(4).to_string())
print('by side:'); print(R.groupby('side').agg(n=('sym', 'size'), entry_R=('entry_gap_R', 'mean'), exit_R=('exit_gap_R', 'mean')).round(4).to_string())
for d, s in [('2026-12-21', 'BELRISE'), ('2026-12-22', 'TARIL')]:
    print(R[(R.day == d) & (R.sym == s)].round(4).to_string(header=False))
