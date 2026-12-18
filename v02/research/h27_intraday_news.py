# V0.2 H27 - intraday news follow-through (spec frozen in v02/REGISTER.md ca38e46). Usage: python3 -I h27_intraday_news.py DATA_DIR NEWS_CSV
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np, pandas as pd
from common import YEARS, COST, load_daily, universe, grids, clean_bars, report, stats

DD, NEWS = sys.argv[1], sys.argv[2]
D = load_daily(DD); U = universe(D); U = U[U.day <= '2026-11-09']; G = grids(DD)
N = pd.read_csv(NEWS, dtype=str); A = N[N.kind == 'announcements'].copy(); txt = A.text.fillna('')
ROUTINE = r'Financial Result|Outcome of Board Meeting|Share Certificate|Newspaper|Trading Window|Certificate under SEBI|Shareholders meeting|Schedule of Analysts|Analysts/Institutional|Transcript|ESOP|Record Date|Book Closure|Annual General Meeting|Monitoring Agency|Statement of deviation|Closure of trading window|Investor Presentation'
A = A[~txt.str.contains(ROUTINE, case=False, regex=True)]
ts = pd.to_datetime(A.date + ' ' + A.time.fillna('').str.slice(0, 8), format='%d-%b-%Y %H:%M:%S', errors='coerce')
A['day'] = ts.dt.strftime('%Y-%m-%d'); A['f'] = (ts.dt.hour * 60 + ts.dt.minute) - (9 * 60 + 15)
A = A[(A.f >= 5) & (A.f <= 315)].dropna(subset=['day'])          # 09:20 .. 14:30
A = A.sort_values(['symbol', 'day', 'f'])
E = A.merge(U, left_on=['symbol', 'day'], right_on=['sym', 'day'])
print('intraday non-routine announcements on liquid stock-days:', len(E), '| stock-days', E[['sym', 'day']].drop_duplicates().shape[0])
out, used = [], set()
for r in E.itertuples():
    if (r.sym, r.day) in used: continue
    md = int(r.f) + 3
    if md > 318: continue
    hi, lo, cl = (np.asarray(a[r.row], dtype=np.float64) for a in G[r.yr]); hi, lo = clean_bars(hi, lo, cl, r.atr20)
    base = cl[int(r.f) - 1]; mv = cl[md] / base - 1
    if not np.isfinite(mv) or abs(mv) < 0.25 * r.atr20: continue
    used.add((r.sym, r.day)); side = int(np.sign(mv)); e = cl[md]; d = 0.5 * r.atr20 * e; stop = e - side * d; best = e; px = None
    for m in range(md + 1, 360):
        if (side > 0 and lo[m] <= stop) or (side < 0 and hi[m] >= stop): px = stop; break
        best = max(best, hi[m]) if side > 0 else min(best, lo[m])
        if side * (best - e) >= 1.5 * d: stop = max(stop, best - d) if side > 0 else min(stop, best + d)
    if px is None: px = cl[359]
    out.append((r.day, r.yr, r.sym, side, md, (side * (px - e) - COST * e) / d, r.text[:60]))
T = pd.DataFrame(out, columns=['day', 'yr', 'sym', 'side', 'm0', 'R', 'subject'])
report('H27 intraday news follow-through', T)
a, b, c = stats(T), stats(T[T.yr <= '2024']), stats(T[T.yr >= '2025'])
yrs = sum(T[T.yr == y].R.mean() > 0 for y in YEARS if (T.yr == y).any())
ok = (len(T) >= 100 and b.get('R', -1) > 0 and b.get('t', 0) >= 2 and c.get('R', -1) > 0 and c.get('t', 0) >= 2 and a.get('t_day', 0) >= 3
      and yrs >= 4 and a.get('top5') is not None and a['top5'] < 0.5)
print(f'## H27: n {len(T)} | years+ {yrs}/5 | VERDICT {"PASS" if ok else "FAIL"}')
print('by subject (top 8, n>=30):'); g = T.assign(s=T.subject.str.split(' -').str[0]).groupby('s').R.agg(['size', 'mean']); print(g[g['size'] >= 30].sort_values('size', ascending=False).head(8).round(3).to_string())
T.to_csv('/home/claude/v02data/H27_trades.csv', index=False)
