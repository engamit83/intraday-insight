# V0.2 S2 data check (REGISTER E2c): kday packs (V0 day candles, packed by v02-live.mjs) vs the 2026 research bundle, same days, minute by minute.
# Usage: python3 -I s2_datacheck.py BUNDLE_DIR KDAY_DIR DAY [DAY ...]
import sys, gzip, io, os, numpy as np, pandas as pd
BD, KD, DAYS = sys.argv[1], sys.argv[2], sys.argv[3:]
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
B = {}
for part in (1, 2):
    for s, d in read_pack(os.path.join(BD, f'bundle-2026-{part}.bin')).items():
        d = d[d.time.str[:10].isin(DAYS)]
        if len(d): B[s] = pd.concat([B[s], d]) if s in B else d
tot = dict(pairs=0, bars=0, eq=0, only_k=0, only_b=0, sym_only_k=0, sym_only_b=0)
for day in DAYS:
    K = read_pack(os.path.join(KD, f'kday-{day}.bin'))
    bs = {s for s, d in B.items() if (d.time.str[:10] == day).any()}
    ks = set(K); tot['sym_only_k'] += len(ks - bs); tot['sym_only_b'] += len(bs - ks)
    dd = dict(bars=0, eq=0, ok=0, k=0, b=0); worst = []
    for s in ks & bs:
        k = K[s].copy(); b = B[s][B[s].time.str[:10] == day].copy()
        for x in (k, b): x['hm'] = x.time.str[11:16]
        m = k.merge(b, on='hm', how='outer', suffixes=('_k', '_b'), indicator=True)
        both = m[m._merge == 'both']; dd['k'] += (m._merge == 'left_only').sum(); dd['b'] += (m._merge == 'right_only').sum()
        eq = np.ones(len(both), bool)
        for c in ('open', 'high', 'low', 'close', 'volume'): eq &= np.isclose(both[c + '_k'], both[c + '_b'], rtol=1e-6, atol=1e-6)
        dd['bars'] += len(both); dd['eq'] += eq.sum(); tot['pairs'] += 1
        if (~eq).sum(): worst.append((s, int((~eq).sum())))
    for a, b2 in (('bars', 'bars'), ('eq', 'eq'), ('only_k', 'k'), ('only_b', 'b')): tot[a] += dd[b2]
    print(day, 'syms kday', len(ks), 'bundle', len(bs), 'common', len(ks & bs), '| bars', dd['bars'], 'equal', dd['eq'],
          f"({dd['eq'] / max(dd['bars'], 1) * 100:.3f}%)", 'kday-only bars', dd['k'], 'bundle-only bars', dd['b'], '| worst', sorted(worst, key=lambda x: -x[1])[:5])
print('TOTAL', tot, f"equal {tot['eq'] / max(tot['bars'], 1) * 100:.3f}%")
