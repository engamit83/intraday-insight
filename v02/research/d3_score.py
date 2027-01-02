# V0.2 D3 step 3 - score the point-in-time (missing-group) H12 events with the UNCHANGED research engine (common.orb15, clean=True). Spec: v02/REGISTER.md D3 (d768d34).
# Usage: python3 -I d3_score.py PIT_REQUEST_CSV PIT_MINUTES_CSV [OUT_TRADES_CSV]
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np, pandas as pd
from common import orb15, report, stats
RQ, MN = sys.argv[1], sys.argv[2]; OUT = sys.argv[3] if len(sys.argv) > 3 else None
req = pd.read_csv(RQ); mins = pd.read_csv(MN)
mins['m'] = mins.time.str[11:13].astype(int) * 60 + mins.time.str[14:16].astype(int) - 555
mins = mins[(mins.m >= 0) & (mins.m < 375)]
rows, H, L, C, drop = [], [], [], [], 0
for (s, d), g in mins.groupby(['sym', 'day'], sort=True):       # same grid rules as extract.py: < 30 bars dropped, close ffill/bfill, missing hi/lo = close
    if len(g) < 30: drop += 1; continue
    m = g.m.to_numpy(); c = np.full(375, np.nan); hi = c.copy(); lo = c.copy()
    c[m] = g.close; hi[m] = g.high; lo[m] = g.low
    cs = pd.Series(c).ffill().bfill().to_numpy(); miss = np.isnan(hi); hi[miss] = cs[miss]; lo[miss] = cs[miss]
    rows.append((s, d)); H.append(hi); L.append(lo); C.append(cs)
G = {'PIT': (np.array(H), np.array(L), np.array(C))}
idx = {k: i for i, k in enumerate(rows)}
Q = req.copy(); Q['row'] = [idx.get((s, d), -1) for s, d in zip(Q.sym, Q.day)]
print(f'requested {len(req)} | with minute data {int((Q.row >= 0).sum())} | dropped (< 30 bars) {drop} | no data {int((Q.row < 0).sum())}')
Q = Q[Q.row >= 0].copy(); Q['yr'] = 'PIT'
T = orb15(Q, G, clean=True); T['yr'] = T.day.str[:4]
report('D3 missing-group H12 trades (point-in-time)', T)
if OUT: T.to_csv(OUT, index=False)
