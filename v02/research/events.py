# V0.2 event table from NSE history (news-compact.csv): which stock-days have results / catalysts known before 09:15 (spec: REGISTER H0 + H2 keyword map)
import re, numpy as np, pandas as pd

KEYS = {'acq': r'Acquisition|Amalgamation|Merger|Scheme of Arrangement', 'takeover': r'SAST|Takeover|Open Offer',
        'press': r'Press Release|Investor Presentation', 'analyst': r'Analysts/Institutional Investor Meet|Schedule of Analysts',
        'mgmt': r'Change in Management|Resignation|Appointment|Change in Director|Cessation'}

def build(news_csv, trading_days):
    N = pd.read_csv(news_csv, dtype=str)
    N['d'] = pd.to_datetime(N.date, format='%d-%b-%Y', errors='coerce')
    days = pd.to_datetime(pd.Series(sorted(trading_days)))
    opens = days + pd.Timedelta(hours=9, minutes=15); closes = days + pd.Timedelta(hours=15, minutes=30)
    def assign(ts):  # announcement time -> trading day d if prev close <= ts < d open, else NaT
        i = np.searchsorted(opens.values, ts.values, side='right')  # first open strictly after ts
        ok = (i < len(days)) & ~ts.isna().values
        i2 = np.clip(i, 0, len(days) - 1)
        prev_close = np.where(i2 > 0, closes.values[np.maximum(i2 - 1, 0)], np.datetime64('1970-01-01'))
        ok &= ts.values >= prev_close
        return pd.Series(np.where(ok, days.values[i2], np.datetime64('NaT')), index=ts.index)
    tm = N.time.fillna('').str.slice(0, 8)
    ts = pd.to_datetime(N.date + ' ' + tm, format='%d-%b-%Y %H:%M:%S', errors='coerce')
    ts2 = pd.to_datetime(N.date + ' ' + tm, format='%d-%b-%Y %H:%M', errors='coerce'); ts = ts.fillna(ts2)
    N['eday'] = assign(ts)
    A = N[N.kind == 'announcements']; txt = A.text.fillna('')
    res_ann = A[txt.str.contains('Financial Result|Outcome of Board Meeting', regex=True)][['symbol', 'eday']]
    res_fil = N[N.kind == 'results'][['symbol', 'eday']]
    B = N[(N.kind == 'board') & N.text.fillna('').str.contains('Financial Result')]
    res_bm = pd.DataFrame({'symbol': B.symbol, 'eday': B.d})
    R = pd.concat([res_ann, res_fil, res_bm]).dropna()
    R = R[R.eday.isin(days)]
    ev = {'results': set(zip(R.symbol, R.eday.dt.strftime('%Y-%m-%d')))}
    for k, pat in KEYS.items():
        S = A[txt.str.contains(pat, regex=True)][['symbol', 'eday']].dropna()
        ev[k] = set(zip(S.symbol, S.eday.dt.strftime('%Y-%m-%d')))
    return ev
