# V0.2 D2 - survivorship (W4a) + event timing (W4b) checks on NSE daily data. Spec: v02/REGISTER.md D2 (registered d6a2dd6 before this ran).
# Usage: python3 -I d2_survivor_timing.py BHAV_CSV NEWS_CSV BUNDLE_SYMS_TXT
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np, pandas as pd
from events import build
BH, NEWS, SY = sys.argv[1:4]
COST = 0.00195
bundle = set(open(SY).read().split())
B = pd.read_csv(BH, usecols=['date', 'symbol', 'close', 'prev_close', 'turnover_cr', 'open', 'high', 'low'])
B = B[(B.date >= '2021-10-01') & (B.date <= '2026-11-09')].copy()
for c in ['close', 'prev_close', 'turnover_cr', 'open', 'high', 'low']: B[c] = pd.to_numeric(B[c], errors='coerce')
B = B.dropna().drop_duplicates(['symbol', 'date']).sort_values(['symbol', 'date'])
g = B.groupby('symbol')
B['rng'] = (B.high - B.low) / B.close
B['atr20'] = g.rng.transform(lambda x: x.shift(1).rolling(20, min_periods=20).mean())
B['to20'] = g.turnover_cr.transform(lambda x: x.shift(1).rolling(20, min_periods=20).mean())
B['gap'] = B.open / B.prev_close - 1
days = sorted(B.date.unique())
U = B[(B.date >= '2022-01-01') & (B.to20 >= 25) & (B.prev_close >= 50) & B.atr20.notna() & (B.atr20 > 0) & (B.open > 0)].copy()
ev = build(NEWS, days)
U['res'] = pd.Series(list(zip(U.symbol, U.date)), index=U.index).isin(ev['results'])
U['react'] = U.gap.abs() / U.atr20
E = U[U.res & (U.react >= 0.5)].copy()
side = np.sign(E.gap)
E['pR'] = ((side * (E.close - E.open) / E.open - COST) / (0.5 * E.atr20)).clip(-6, 6)
E['inb'] = E.symbol.isin(bundle)

# renames: missing symbol whose series ends and a bundle symbol's series starts within 3 trading days at a price within 3%
di = {d: i for i, d in enumerate(days)}
first = B.groupby('symbol').agg(fd=('date', 'min'), fc=('prev_close', 'first'), ld=('date', 'max'), lc=('close', 'last'))
miss_syms = sorted(set(E.symbol[~E.inb]))
starters = first[first.index.isin(bundle) & (first.fd > '2021-10-05')]
ren = {}
for s in miss_syms:
    r = first.loc[s]
    if r.ld >= '2026-11-06': continue
    c = starters[(starters.fd.map(di) - di[r.ld]).between(1, 3) & ((starters.fc / r.lc - 1).abs() <= 0.03)]
    if len(c): ren[s] = list(c.index)
E['grp'] = np.where(E.inb, 'covered', np.where(E.symbol.isin(ren.keys()), 'rename', 'missing'))

def st(x):
    n = len(x); m = x.pR.mean() if n else np.nan; se = x.pR.std() / np.sqrt(n) if n > 1 else np.nan
    return n, m, se
print('W4a SURVIVORSHIP (H12 qualifier on NSE daily data, 2022-01..2026-11-09)')
print(f'events {len(E)}; symbols {E.symbol.nunique()}')
for gname in ['covered', 'rename', 'missing']:
    x = E[E.grp == gname]; n, m, se = st(x)
    print(f'  {gname:8s} n {n:5d} ({n/len(E):5.1%})  proxy R {m:+.3f} (SE {se:.3f})  symbols {x.symbol.nunique()}')
for y in ['2022', '2023', '2024', '2025', '2026']:
    x = E[E.date.str[:4] == y]; print(f'  {y}: events {len(x)}, missing {(x.grp=="missing").mean():.1%}, renames {(x.grp=="rename").mean():.1%}')
mis = E[E.grp == 'missing']; cov = E[E.grp == 'covered']
d = mis.pR.mean() - cov.pR.mean(); sed = np.sqrt(mis.pR.var() / len(mis) + cov.pR.var() / len(cov))
print(f'  missing - covered = {d:+.3f} (SE {sed:.3f}, z {d/sed:+.2f})')
# status of missing symbols in late 2026 (still listed? still liquid?)
last = B.groupby('symbol').agg(ld=('date', 'max'))
lt = B[B.date >= '2026-10-01'].groupby('symbol').turnover_cr.mean()
ms = pd.DataFrame({'ld': last.ld.reindex(miss_syms), 'to_oct26': lt.reindex(miss_syms)})
ms['status'] = np.where(ms.ld < '2026-11-01', 'gone (delisted/merged/suspended)', np.where(ms.to_oct26 < 25, 'still listed, now < Rs 25 cr', 'still listed + liquid (not in bundle)'))
ms = ms[~ms.index.isin(ren.keys())]
cnt = mis.groupby('symbol').size()
for k, v in ms.groupby('status'):
    x = mis[mis.symbol.isin(v.index)]
    print(f'    {k}: symbols {len(v)}, events {len(x)}, proxy R {x.pR.mean():+.3f}')
print('  top missing by events:', ', '.join(f'{s} {cnt[s]}' for s in cnt.sort_values(ascending=False).index[:15]))
print('  renames found:', ', '.join(f'{k}->{"/".join(v)}' for k, v in list(ren.items())[:20]), f'(total {len(ren)})')

print('\nW4b EVENT TIMING (bundle universe events)')
N = pd.read_csv(NEWS, dtype=str)
tm = N.time.fillna('').str.slice(0, 8)
ts = pd.to_datetime(N.date + ' ' + tm, format='%d-%b-%Y %H:%M:%S', errors='coerce')
ts = ts.fillna(pd.to_datetime(N.date + ' ' + tm, format='%d-%b-%Y %H:%M', errors='coerce'))
N['ts'] = ts
txt = N.text.fillna('')
isres = ((N.kind == 'announcements') & txt.str.contains('Financial Result|Outcome of Board Meeting', regex=True)) | (N.kind == 'results')
R = N[isres].copy()
print(f'  results-type filings {len(R)}: no/unparsed time {R.ts.isna().mean():.2%}, exactly 00:00:00 {(tm[isres] == "00:00:00").mean():.2%}')
R['dd'] = pd.to_datetime(R.date, format='%d-%b-%Y', errors='coerce')
# T class: timed filing in [prev close, d 09:15)
dts = pd.to_datetime(pd.Series(days))
o = dts + pd.Timedelta(hours=9, minutes=15); cl = dts + pd.Timedelta(hours=15, minutes=30)
Rt = R.dropna(subset=['ts'])
i = np.searchsorted(o.values, Rt.ts.values, side='right'); ok = i < len(days); i2 = np.clip(i, 0, len(days) - 1)
pc = np.where(i2 > 0, cl.values[np.maximum(i2 - 1, 0)], np.datetime64('1970-01-01'))
ok &= Rt.ts.values >= pc
Tset = set(zip(Rt.symbol[ok], pd.to_datetime(dts.values[i2[ok]]).strftime('%Y-%m-%d')))
lag = (pd.to_datetime(dts.values[i2[ok]]) - Rt.dd[ok].values).days
print(f'  pre-open timed filings: date field vs assigned day > 4 calendar days apart: {(np.abs(lag) > 4).sum()} of {ok.sum()}')
# same-day in-hours / after-close filings
Rt2 = Rt.copy(); Rt2['d'] = Rt2.ts.dt.strftime('%Y-%m-%d'); hm = Rt2.ts.dt.hour * 60 + Rt2.ts.dt.minute
inh = set(zip(Rt2.symbol[(hm >= 555) & (hm < 930)], Rt2.d[(hm >= 555) & (hm < 930)]))
aft = set(zip(Rt2.symbol[hm >= 930], Rt2.d[hm >= 930]))
C = E[E.inb].copy(); k = list(zip(C.symbol, C.date))
C['cls'] = ['T' if x in Tset else ('B-inhours' if x in inh else ('B-after' if x in aft else 'B-none')) for x in k]
for c_, x in C.groupby('cls'):
    n, m, se = st(x); print(f'  {c_:10s} n {n:5d} ({n/len(C):5.1%})  proxy R {m:+.3f} (SE {se:.3f})')
x = C[C.cls != 'T']; print(f'  all B: n {len(x)} ({len(x)/len(C):.1%}), proxy R {x.pR.mean():+.3f}; T only: proxy R {C[C.cls=="T"].pR.mean():+.3f}')
C.to_csv('/home/claude/v02data/D2_events_covered.csv', index=False); E.to_csv('/home/claude/v02data/D2_events_all.csv', index=False)
