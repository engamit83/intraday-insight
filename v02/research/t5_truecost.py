# V0.2 T5 - true fill cost of H12 on tick days (spec frozen in v02/REGISTER.md before this ran). Usage: python3 -I t5_truecost.py TRADES_CSV TICKS_DIR
import sys, os, numpy as np, pandas as pd
TF, TD = sys.argv[1], sys.argv[2]
DAYS = ['2026-10-22', '2026-10-23', '2026-10-26', '2026-10-27', '2026-10-28', '2026-10-29', '2026-10-30', '2026-11-06']
T = pd.read_csv(TF); T = T[T.day.isin(DAYS)].copy(); T['resR'] = T.R + 0.0007 / (0.5 * T.atr20)
def statutory(P):
    brok = 2 * np.minimum(20, 0.0003 * P); stt = 0.00025 * P; txn = 2 * 0.0000322 * P; sebi = 2 * 1e-6 * P; stamp = 0.00003 * P
    return (brok + stt + txn + sebi + stamp + 0.18 * (brok + txn + sebi)) / P
def secs(s): return s.str.slice(0, 2).astype(int) * 3600 + s.str.slice(3, 5).astype(int) * 60 + s.str.slice(6, 12).astype(float)
def q(v): return v if v > 0 else np.nan
rows = []
for day, grp in T.groupby('day'):
    X = pd.read_csv(os.path.join(TD, f'ticks-{day}.csv'), usecols=['time', 'symbol', 'price', 'bid', 'offer'])
    X = X[X.symbol.isin(grp.sym) & (X.price > 0)].copy(); X['s'] = secs(X.time)
    for t in grp.itertuples():
        x = X[X.symbol == t.sym].sort_values('s', kind='stable')
        pre = x[(x.s >= 33300) & (x.s < 34200)]
        if pre.empty: rows.append((day, t.sym, t.resR, np.nan, np.nan, 'no ticks')); continue
        rh, rl = pre.price.max(), pre.price.min()
        live = x[(x.s >= 34200) & (x.s < 54900)]; win = live[live.s < 46800]
        brk = win[(win.price > rh) | (win.price < rl)]
        if brk.empty: rows.append((day, t.sym, t.resR, np.nan, np.nan, 'no break')); continue
        b = brk.iloc[0]; side = 1 if b.price > rh else -1
        e = np.nanmax([b.price, q(b.offer)]) if side > 0 else np.nanmin([b.price, q(b.bid)])
        d = 0.5 * t.atr20 * e; stop = e - side * d; best = e; px = None
        after = live[live.s >= b.s]
        for p, bid, off in zip(after.price.values, after.bid.values, after.offer.values):
            if (side > 0 and p <= stop) or (side < 0 and p >= stop):
                px = np.nanmin([p, q(bid)]) if side > 0 else np.nanmax([p, q(off)]); break
            best = max(best, p) if side > 0 else min(best, p)
            if side * (best - e) >= 1.5 * d: stop = max(stop, best - d) if side > 0 else min(stop, best + d)
        if px is None:
            l = after.iloc[-1]; px = np.nanmin([l.price, q(l.bid)]) if side > 0 else np.nanmax([l.price, q(l.offer)])
        P = 2500 / (0.5 * t.atr20)
        tickR = (side * (px - e) - statutory(P) * e) / d
        rows.append((day, t.sym, t.resR, tickR, side, 'same side' if side == t.side else 'OTHER SIDE'))
R = pd.DataFrame(rows, columns=['day', 'sym', 'resR', 'tickR', 'side', 'note'])
pd.set_option('display.width', 200); print(R.round(3).to_string())
ok = R[R.note == 'same side'].dropna(subset=['tickR']); df = ok.tickR - ok.resR
se = df.std() / np.sqrt(len(df))
print(f'\nall {len(R)} | used (same side) {len(ok)} | research R {ok.resR.mean():+.3f} | tick R {ok.tickR.mean():+.3f} | diff mean {df.mean():+.3f} median {df.median():+.3f} '
      f'SE {se:.3f} 95% [{df.mean()-1.96*se:+.3f}, {df.mean()+1.96*se:+.3f}] | same sign {(np.sign(ok.tickR)==np.sign(ok.resR)).mean()*100:.0f}%')
big = ok[(df.abs() > 1)]; print('abs diff > 1R (bad-print suspects):', big[['day', 'sym', 'resR', 'tickR']].round(2).values.tolist())
d2 = df[df.abs() <= 1]; print(f'diff excl. |diff|>1R: n {len(d2)} mean {d2.mean():+.3f} median {d2.median():+.3f}')
R.to_csv('/home/claude/v02data/T5_truecost.csv', index=False)
