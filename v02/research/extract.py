# V0.2 extract: Zerodha 1-min bundles (one gz csv per symbol per year) -> per-year minute grids + daily table.
# Usage: python3 -I extract.py YEAR BUNDLE_DIR OUT_DIR
# Output OUT_DIR/YEAR/: daily.pkl (one row per stock-day, row = index into grids), hi.npy lo.npy cl.npy (float32 [rows,375]), vo.npy (float32)
# Minute m=0 is 09:15 ... 374 is 15:29. Missing minutes: close forward-filled, high=low=close, volume 0.
import sys, gzip, io, os, numpy as np, pandas as pd
Y, BD, OUT = sys.argv[1], sys.argv[2], sys.argv[3]
od = os.path.join(OUT, Y); os.makedirs(od, exist_ok=True)
rows, H, L, C, V = [], [], [], [], []
for part in (1, 2):
    f = open(os.path.join(BD, f'bundle-{Y}-{part}.bin'), 'rb')
    while True:
        h = f.readline()
        if not h: break
        sym, nb = h.decode().rstrip('\n').split('\t'); raw = f.read(int(nb))
        try: d = pd.read_csv(io.BytesIO(gzip.decompress(raw)))
        except Exception: continue
        if d.empty: continue
        t = d.time.str
        d['day'] = t[:10]; d['m'] = t[11:13].astype(int) * 60 + t[14:16].astype(int) - 555
        d = d[(d.m >= 0) & (d.m < 375)]
        for day, g in d.groupby('day', sort=True):
            if len(g) < 30: continue
            m = g.m.to_numpy()
            c = np.full(375, np.nan, np.float32); hi = c.copy(); lo = c.copy(); vo = np.zeros(375, np.float32)
            c[m] = g.close.to_numpy(); hi[m] = g.high.to_numpy(); lo[m] = g.low.to_numpy(); vo[m] = g.volume.to_numpy()
            o0 = g.open.iloc[0] if m[0] == 0 else np.nan
            # forward fill close; fill missing hi/lo with close
            s = pd.Series(c).ffill().bfill().to_numpy(np.float32)
            miss = np.isnan(hi); hi[miss] = s[miss]; lo[miss] = s[miss]
            rows.append((sym, day, o0, float(np.nanmax(hi)), float(np.nanmin(lo)), float(s[-1]), float(vo.sum()),
                         float((s * vo).sum() / 1e7), float(vo[:15].sum()), float(s[14]), len(g)))
            H.append(hi); L.append(lo); C.append(s); V.append(vo)
cols = ['sym', 'day', 'open', 'high', 'low', 'close', 'vol', 'to_cr', 'vol15', 'c0929', 'nbars']
D = pd.DataFrame(rows, columns=cols)
D.to_pickle(os.path.join(od, 'daily.pkl'))
for nm, A in (('hi', H), ('lo', L), ('cl', C), ('vo', V)): np.save(os.path.join(od, nm + '.npy'), np.stack(A))
print(Y, len(D), D.sym.nunique(), D.day.nunique())
