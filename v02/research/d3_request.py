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
# ---- D3 step 1 (spec v02/REGISTER.md D3, registered d768d34 before this ran): missing-group events -> download request
INS = sys.argv[4]; OUTF = sys.argv[5]
ins = pd.read_csv(INS, dtype=str)
eq = ins[(ins.exchange == 'NSE') & (ins.segment == 'NSE') & (ins.instrument_type == 'EQ')]
live = set(eq.tradingsymbol)
M = E[E.grp == 'missing'].copy()
M['listed'] = M.symbol.isin(live) | (M.symbol + '-BE').isin(live)
print(f'D3 missing events {len(M)} symbols {M.symbol.nunique()} | on Zerodha now {M.listed.sum()} ({M[M.listed].symbol.nunique()} symbols) | gone {(~M.listed).sum()} ({M[~M.listed].symbol.nunique()} symbols)')
print('rename group (not requested):', (E.grp == 'rename').sum(), 'events')
R = M[M.listed][['symbol', 'date', 'gap', 'atr20', 'to20', 'prev_close', 'open', 'close']].rename(columns={'symbol': 'sym', 'date': 'day'}).sort_values(['day', 'sym'])
R.to_csv(OUTF, index=False); print('written', OUTF, len(R))
print(R.day.str[:4].value_counts().sort_index().to_dict())
