# H16 - previous-day futures OI build-up -> same-day direction (spec: v02/REGISTER.md H16, registered b8ff57c before this run)
# usage: python3 -I h16_oi.py FO_COMPACT_CSV FEAT_DIR
import sys, numpy as np, pandas as pd
fo = pd.read_csv(sys.argv[1]); fo = fo[fo.date != 'date']
fo['oi'] = fo.oi.astype(float); fo = fo.sort_values(['symbol', 'date'])
exp = set(pd.to_datetime(fo.near_expiry, format='mixed').dt.strftime('%Y-%m-%d'))
days = sorted(fo.date.unique()); nxt = {days[i]: days[i+1] for i in range(len(days)-1)}
fo['oi_prev'] = fo.groupby('symbol').oi.shift(1); fo['date_prev'] = fo.groupby('symbol').date.shift(1)
fo['oic'] = fo.oi / fo.oi_prev - 1
fo['d'] = fo.date.map(nxt)                     # signal measured on d-1 (=date), traded on d
fo = fo[fo.d.notna() & fo.oic.notna()]
fo = fo[~fo.date.isin(exp) & ~fo.date_prev.isin(exp)]
# consecutive F&O days only
idx = {d: i for i, d in enumerate(days)}
fo = fo[fo.date.map(idx) - fo.date_prev.map(idx) == 1]
sig = fo[['d', 'symbol', 'oic']].rename(columns={'d': 'day', 'symbol': 'sym'})
feat = pd.concat([pd.read_pickle(f'{sys.argv[2]}/feat-{y}.pkl') for y in range(2022, 2027)])
feat['day'] = feat.day.astype(str).str[:10]
m = feat.merge(sig, on=['day', 'sym'])
m = m[(m.to20 >= 25) & (m.o >= 50) & m.atr.notna() & m.c930.notna() & m.c1515.notna() & m.p1.notna()]
m = m[m.oic >= 0.10]
m['side'] = np.where(m.p1 >= 1, 1, np.where(m.p1 <= -1, -1, 0)); m = m[m.side != 0]
m['ret'] = m.side * (m.c1515 / m.c930 - 1) * 100
m['R'] = (m.ret - 0.195) / (0.5 * m.atr)
m['conf'] = m.side * (m.c930 / m.o - 1) > 0
m['yr'] = m.day.str[:4]
def stats(x, lab):
    if len(x) < 2: print(lab, 'n', len(x)); return
    t = x.R.mean() / x.R.std() * np.sqrt(len(x))
    dd = x.groupby('day').R.sum(); td = dd.mean() / dd.std() * np.sqrt(len(dd))
    pos = x.R[x.R > 0].sum(); top5 = x.R.nlargest(5).sum() / x.R.sum() * 100 if x.R.sum() > 0 else float('nan')
    print(f'{lab:28s} n {len(x):5d} days {len(dd):4d} R {x.R.mean():+.3f} t {t:+.2f} day-t {td:+.2f} win {np.mean(x.R>0)*100:4.1f}% ret% {x.ret.mean():+.3f} top5 {top5:5.1f}%')
for name, sub in [('H16a all', m), ('H16b confirmed', m[m.conf])]:
    print('==', name)
    stats(sub, 'ALL 2022-26')
    stats(sub[sub.yr <= '2024'], 'BUILD 22-24'); stats(sub[sub.yr >= '2025'], 'CHECK 25-26')
    for y in sorted(sub.yr.unique()): stats(sub[sub.yr == y], '  ' + y)
    stats(sub[sub.side == 1], '  long build-up'); stats(sub[sub.side == -1], '  short build-up')
    c = sub[sub.ret.abs() <= 20]; stats(c, '  (check) |ret|<=20% only')
print('data window', m.day.min(), m.day.max())
