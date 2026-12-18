# V0.2 T3 - live event-capture audit (spec in v02/REGISTER.md bcdd676). Usage: python3 -I t3_capture.py NEWS_CSV H12_TRADES_CSV
import sys, numpy as np, pandas as pd
NEWS, TR = sys.argv[1], sys.argv[2]
T = pd.read_csv(TR, dtype={'day': str, 'yr': str})
N = pd.read_csv(NEWS, dtype=str)
txt = N.text.fillna('')
F = N[(N.kind == 'results') | ((N.kind == 'announcements') & txt.str.contains('Financial Result|Outcome of Board Meeting', regex=True))].copy()
tm = F.time.fillna('').str.slice(0, 8)
F['ts'] = pd.to_datetime(F.date + ' ' + tm, format='%d-%b-%Y %H:%M:%S', errors='coerce').fillna(
    pd.to_datetime(F.date + ' ' + tm, format='%d-%b-%Y %H:%M', errors='coerce'))
F = F.dropna(subset=['ts'])
B = N[(N.kind == 'board') & txt.str.contains('Financial Result')].copy()
B['d'] = pd.to_datetime(B.date, format='%d-%b-%Y', errors='coerce').dt.strftime('%Y-%m-%d')
bset = set(zip(B.symbol, B.d))
days = sorted(T.day.unique()); allday = sorted(pd.to_datetime(pd.Series(sorted(set(T.day)))).dt.strftime('%Y-%m-%d'))
Fg = {s: g.ts.sort_values().values for s, g in F.groupby('symbol')}
# previous trading day: use the H12 grid days is not enough -> use weekdays minus nothing; window start = previous WEEKDAY 15:30 (holidays make the window longer - conservative for 'evening')
out = []
for r in T.itertuples():
    d = pd.Timestamp(r.day); prev = d - pd.offsets.BDay(1)
    w0, w1 = prev + pd.Timedelta(hours=15, minutes=30), d + pd.Timedelta(hours=9, minutes=15)
    ts = Fg.get(r.sym, np.array([], dtype='datetime64[ns]'))
    ins = ts[(ts >= np.datetime64(w0)) & (ts < np.datetime64(w1))]
    first = pd.Timestamp(ins[0]) if len(ins) else None
    night = any(pd.Timestamp(x) >= d for x in ins)   # some filing between 00:00 and 09:15 of day d
    out.append((r.day, r.yr, r.sym, r.R, first, night, (r.sym, r.day) in bset))
X = pd.DataFrame(out, columns=['day', 'yr', 'sym', 'R', 'first', 'night', 'board'])
X['bucket'] = np.where(X['first'].isna(), 'no filing in window',
              np.where(X.night, 'filed 00:00-09:15 day d', 'filed prev 15:30-24:00 only'))
X['catch'] = X.board | X.night
print('H12 trades', len(X), '| total R %.1f' % X.R.sum())
print(X.groupby('bucket').agg(n=('R', 'size'), R=('R', 'mean'), sumR=('R', 'sum'), board=('board', 'mean')).round(3).to_string())
for y, g in [('ALL', X)] + list(X.groupby('yr')):
    m = ~g.catch
    print(f'{y}: missed by live (upper bound) {m.sum()} of {len(g)} trades = {m.mean()*100:.1f}% | missed R {g.R[m].sum():+.1f} of {g.R.sum():+.1f} | missed mean R {g.R[m].mean():+.3f}')
fh = X['first'].dropna().dt.hour.value_counts().sort_index()
print('hour of first filing:', fh.to_dict())
X.to_csv('/home/claude/v02data/T3_capture.csv', index=False)
