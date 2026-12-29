# V0.2 T6 measurement: which 'open' does the live program see? official open (Zerodha 09:15 candle open = research) vs first live tick (v02-live.mjs) vs last pre-open price.
# Usage: python3 -I t6_open.py KDAY_DIR TICKS_GZ PREOPEN_CSV DAY
import sys, os, io, gzip, glob, numpy as np, pandas as pd
KD, TG, PO, DAY = sys.argv[1:5]
def read_pack(path):
    out = {}; f = open(path, 'rb')
    while True:
        h = f.readline()
        if not h: break
        s, nb = h.decode().rstrip('\n').split('\t'); raw = f.read(int(nb))
        try: d = pd.read_csv(io.BytesIO(gzip.decompress(raw)))
        except Exception: continue
        if len(d): out[s] = d
    return out
packs = sorted(os.path.basename(f)[5:15] for f in glob.glob(os.path.join(KD, 'kday-*.bin'))); i = packs.index(DAY)
rows = []
for d in packs[i - 20:i + 1]:
    for s, k in read_pack(os.path.join(KD, f'kday-{d}.bin')).items():
        k = k[(k.time.str[11:16] >= '09:15') & (k.time.str[11:16] <= '15:29')]
        if len(k) >= 30: rows.append((s, d, k.open.iloc[0] if k.time.iloc[0][11:16] == '09:15' else np.nan, k.high.max(), k.low.min(), k.close.iloc[-1], (k.close * k.volume).sum() / 1e7))
D = pd.DataFrame(rows, columns=['sym', 'day', 'open', 'high', 'low', 'close', 'to']).sort_values(['sym', 'day']); g = D.groupby('sym')
D['atr20'] = g.apply(lambda x: ((x.high - x.low) / x.close).shift(1).rolling(20, min_periods=20).mean()).reset_index(level=0, drop=True)
D['to20'] = g.to.transform(lambda x: x.shift(1).rolling(20, min_periods=20).mean()); D['pclose'] = g.close.shift(1)
U = D[(D.day == DAY) & (D.to20 >= 25) & (D.pclose >= 50) & D.atr20.notna() & D.open.notna()].set_index('sym')
T = pd.read_csv(TG, usecols=[0, 1, 2]); T = T[(T.time >= '09:15:00') & (T.time < '09:30:00')]
first = T.groupby('symbol').first()
P = pd.read_csv(PO, usecols=[0, 1, 2]); P = P[P.time < '09:15:00']; pre = P.groupby('symbol').last()
U = U.join(first.rename(columns={'time': 't0', 'price': 'tick'})).join(pre.rename(columns={'time': 'tp', 'price': 'pre'}))
U = U.dropna(subset=['tick'])
for col in ('tick', 'pre'):
    dev = (U[col] / U.open - 1) / U.atr20
    ok = dev.notna()
    print(f'{col:4}: n {ok.sum()} | |dev| in ATR: median {dev[ok].abs().median():.3f}, p90 {dev[ok].abs().quantile(.9):.3f}, max {dev[ok].abs().max():.3f} | exact {((U[col] - U.open).abs()[ok] < 1e-6).mean() * 100:.1f}%')
    qo = ((U.open / U.pclose - 1).abs() / U.atr20) >= 0.5; qx = ((U[col] / U.pclose - 1).abs() / U.atr20) >= 0.5
    print(f'      H12 qualifier (|gap|/ATR >= 0.5) official {qo[ok].sum()} vs {col} {qx[ok].sum()} | flips: only {col} {(qx & ~qo)[ok].sum()}, only official {(qo & ~qx)[ok].sum()}')
print('first tick after 09:15:05:', round((U.t0 > '09:15:05').mean() * 100, 1), '%', '| no pre-open price', int(U.pre.isna().sum()))
print(U.loc[['TARIL'], ['open', 'tick', 't0', 'pre', 'pclose', 'atr20']] if 'TARIL' in U.index else '')
