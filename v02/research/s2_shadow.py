# V0.2 S2 shadow scorer (spec REGISTER E2c / E3): H26 frozen model on live results days, inputs rebuilt from the kday packs.
# Usage: python3 -I s2_shadow.py KDAY_DIR LIVE_LOG_DIR NEWS_DIR RSS_DIR INSTR_DIR NAMES_JSON DAY [DAY ...]   (paper shadow only, never trades)
import sys, os, re, io, gzip, json, glob, pickle, numpy as np, pandas as pd
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import COST
from events import KEYS
KD, LG, ND, RD, ID, NJ = sys.argv[1:7]; DAYS = sys.argv[7:]
M = pickle.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'models', 'h26.pkl'), 'rb'))
mL, mS, X_COLS = M['long'], M['short'], M['cols']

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

def day_rows(day):   # = extract.py for one day
    rows, G = [], {}
    for sym, d in read_pack(os.path.join(KD, f'kday-{day}.bin')).items():
        t = d.time.str; d = d.assign(m=t[11:13].astype(int) * 60 + t[14:16].astype(int) - 555); d = d[(d.m >= 0) & (d.m < 375)]
        if len(d) < 30: continue
        m = d.m.to_numpy(); c = np.full(375, np.nan); hi = c.copy(); lo = c.copy(); vo = np.zeros(375)
        c[m] = d.close; hi[m] = d.high; lo[m] = d.low; vo[m] = d.volume
        o0 = d.open.iloc[0] if m[0] == 0 else np.nan
        s = pd.Series(c).ffill().bfill().to_numpy(); miss = np.isnan(hi); hi[miss] = s[miss]; lo[miss] = s[miss]
        rows.append((sym, day, o0, np.nanmax(hi), np.nanmin(lo), s[-1], vo.sum(), (s * vo).sum() / 1e7, vo[:15].sum(), s[14], len(d)))
        G[sym] = (hi, lo, s)
    return pd.DataFrame(rows, columns=['sym', 'day', 'open', 'high', 'low', 'close', 'vol', 'to_cr', 'vol15', 'c0929', 'nbars']), G

MON = dict(Jan=1, Feb=2, Mar=3, Apr=4, May=5, Jun=6, Jul=7, Aug=8, Sep=9, Oct=10, Nov=11, Dec=12)
def dmy(s):
    m = re.search(r'(\d{1,2})-([A-Za-z]{3})-(\d{4})(?:\s+(\d{2}):(\d{2})(?::(\d{2}))?)?', s or '')
    if not m or m[2] not in MON: return None   # v02-live.mjs gives NaN for an unknown month -> never inside the window
    return f'{m[3]}-{MON[m[2]]:02d}-{int(m[1]):02d}' + (f' {m[4]}:{m[5]}:{m[6] or "00"}' if m[4] else '')
def norm(s):
    s = (s or '').upper().replace('&', ' AND '); s = re.sub(r'\b(LIMITED|LTD|THE)\b\.?', '', s); s = re.sub(r'[^A-Z0-9 ]', ' ', s); return re.sub(r'\s+', ' ', s).strip()
def name_map(day):   # = v02-live.mjs nameMap(): nse-names.json first, then the newest kite-instruments file <= day
    m = {norm(k): v for k, v in json.load(open(NJ)).items()}; syms = set()
    fs = sorted(f for f in glob.glob(os.path.join(ID, 'kite-instruments-*.csv')) if os.path.basename(f)[17:27] <= day)
    if fs:
        I = pd.read_csv(fs[-1], dtype=str)
        I = I[(I.segment == 'NSE') & (I.instrument_type == 'EQ')]
        for sym, nm in zip(I.tradingsymbol, I.name.fillna('')):
            syms.add(sym); m.setdefault(norm(nm), sym)
    return m, syms

def other_events(day, prev):
    m, syms = name_map(day); lo, hi = f'{prev} 15:30:00', f'{day} 09:15:00'; out = set()
    files = sorted(glob.glob(os.path.join(ND, 'news-live-*.jsonl'))) + sorted(glob.glob(os.path.join(RD, 'rss-night-*.jsonl')))
    for f in files:
        if os.path.basename(f)[-16:-6] > day: continue
        for ln in open(f, encoding='utf8'):
            try: j = json.loads(ln)
            except Exception: continue
            it = j.get('item') or {}
            if j.get('kind') != 'announcement' and not (j.get('kind') is None and it.get('src') == 'NSE-ANN'): continue
            sym = m.get(norm(it.get('title'))); pre = (it.get('link') or '').split('/')[-1].split('_')[0].upper()
            if not sym and pre in syms: sym = pre
            ts = dmy(it.get('date'))
            if sym and ts and lo <= ts < hi and any(re.search(p, it.get('desc') or '') for p in KEYS.values()): out.add(sym)
    return out

def live_results(day):
    for ln in open(os.path.join(LG, f'v02-live-{day}.log'), encoding='utf8'):
        if 'results events' in ln:
            body = ln.split('results events', 1)[1].split(':', 1)[1].rsplit('| tradable', 1)[0]
            return {x.strip().split(' (')[0] for x in body.split(');') if x.strip() and x.strip() != 'none'}
    return set()

packs = sorted(os.path.basename(f)[5:15] for f in glob.glob(os.path.join(KD, 'kday-*.bin')))
ALL = {}; trades = []
for day in DAYS:
    i = packs.index(day); win = packs[max(0, i - 22):i + 1]
    wd = pd.bdate_range(win[0], day).strftime('%Y-%m-%d'); hol = {'2026-11-24', '2026-12-25'}   # NSE 2026 weekday holidays inside the Nov-Dec windows
    gaps = [d for d in wd if d not in win and d not in hol] + [d for d in win if os.path.getsize(os.path.join(KD, f'kday-{d}.bin')) < 500_000]
    if len(win) < 23 or gaps: print(day, 'NOT SCORED - window gap', gaps); continue
    parts = []
    for d in win:
        if d not in ALL: ALL[d] = day_rows(d)
        parts.append(ALL[d][0])
    D = pd.concat(parts, ignore_index=True).sort_values(['sym', 'day'])
    N = D[D.sym == 'NIFTY'].sort_values('day'); N = N.assign(ngap=N.open / N.close.shift(1) - 1, n15=N.c0929 / N.open - 1)
    D = D[~D.sym.str.startswith('NIFTY') & (D.sym != 'INDIAVIX') & ~D.sym.str.contains(' ')].copy(); g = D.groupby('sym')
    D['rng'] = (D.high - D.low) / D.close
    D['atr20'] = g.rng.transform(lambda x: x.shift(1).rolling(20, min_periods=20).mean())
    D['to20'] = g.to_cr.transform(lambda x: x.shift(1).rolling(20, min_periods=20).mean())
    D['v15avg'] = g.vol15.transform(lambda x: x.shift(1).rolling(10, min_periods=10).mean()); D['rvol15'] = D.vol15 / D.v15avg
    D['r15'] = D.c0929 / D.open - 1; D['pclose'] = g.close.shift(1); D['gap'] = D.open / D.pclose - 1
    D['p_ret'] = g.close.shift(1) / g.close.shift(2) - 1; D['p_rng'] = (g.high.shift(1) - g.low.shift(1)) / g.close.shift(1)
    D['p_loc'] = (g.close.shift(1) - g.low.shift(1)) / (g.high.shift(1) - g.low.shift(1))
    D['r5'] = g.close.shift(1) / g.close.shift(6) - 1; D['r20'] = g.close.shift(1) / g.close.shift(21) - 1
    D['hi20'] = g.high.transform(lambda x: x.shift(1).rolling(20, min_periods=20).max()); D['lo20'] = g.low.transform(lambda x: x.shift(1).rolling(20, min_periods=20).min())
    D['pH'] = g.high.shift(1); D['pL'] = g.low.shift(1)
    U = D[(D.day == day) & (D.to20 >= 25) & (D.pclose >= 50) & D.atr20.notna() & D.open.notna()].copy()
    U['atr_pct'] = U.atr20.rank(pct=True)
    res = live_results(day); oth = other_events(day, win[-2])
    U['res'] = U.sym.isin(res).astype(int); U['oth'] = U.sym.isin(oth).astype(int)
    nr = N[N.day == day]; U['ngap'] = nr.ngap.iloc[0] if len(nr) else np.nan; U['n15'] = nr.n15.iloc[0] if len(nr) else np.nan
    G = ALL[day][1]; RL, RS, orng, cloc = [], [], [], []
    for r in U.itertuples():
        hi, lo, cl = (np.asarray(a, float) for a in G[r.sym]); atr = r.atr20
        prv = np.r_[cl[0], cl[:-1]]; nxt = np.r_[cl[1:], cl[-1]]
        hi = np.minimum(hi, np.maximum(np.maximum(prv, cl), nxt) * (1 + 0.5 * atr)); lo = np.maximum(lo, np.minimum(np.minimum(prv, cl), nxt) * (1 - 0.5 * atr))
        rh, rl, e = hi[:15].max(), lo[:15].min(), cl[14]; d = 0.5 * atr * e
        for side, acc in ((1, RL), (-1, RS)):
            stop = e - side * d; hit = (lo[15:360] <= stop) if side > 0 else (hi[15:360] >= stop)
            px = stop if hit.any() else cl[359]; acc.append((side * (px - e) - COST * e) / d)
        orng.append((rh - rl) / r.open / atr); cloc.append((e - rl) / (rh - rl) if rh > rl else .5)
    U['RL'], U['RS'], U['orng'], U['cloc'] = RL, RS, orng, cloc
    U['gapA'] = U.gap / U.atr20; U['r15A'] = U.r15 / U.atr20; U['rel15'] = U.r15 - U.n15
    for a in ('p_ret', 'p_rng', 'r5', 'r20'): U[a + 'A'] = U[a] / U.atr20
    U['dhi'] = (U.hi20 / U.open - 1) / U.atr20; U['dlo'] = (U.open / U.lo20 - 1) / U.atr20
    U['aboveH'] = (U.open > U.pH).astype(int); U['belowL'] = (U.open < U.pL).astype(int); U['lto'] = np.log(U.to20); U['wd'] = pd.to_datetime(U.day).dt.weekday
    U = U.replace([np.inf, -np.inf], np.nan)
    Z = U[U.res == 1].copy()
    # implementation check (1): live candidates vs scorer values; (2): H12 qualifier
    cf = os.path.join(os.path.dirname(LG.rstrip('/')), 'data', f'cands-live-{day}.json')
    if os.path.exists(cf):
        for s, c in json.load(open(cf)).items():
            z = Z[Z.sym == s]
            if not len(z): print(f'  CHECK1 {day} {s}: NOT in scorer results universe'); continue
            z = z.iloc[0]; dev = {k: round(z[k] / c[k] - 1, 4) for k in ('atr20', 'to20', 'pclose')}
            print(f'  CHECK1 {day} {s}: dev {dev}', 'OK' if all(abs(v) <= 0.01 for v in dev.values()) else 'DIFF')
    print(f'  CHECK2 {day} H12 qualifiers (|gap|/ATR >= 0.5):', sorted(Z[Z.gapA.abs() >= 0.5].sym), '| res universe', len(Z), 'of', len(res), 'events | oth', int(U.oth.sum()))
    if len(Z):
        Z['pL'] = mL.predict(Z[X_COLS]); Z['pS'] = mS.predict(Z[X_COLS]); Z['side'] = np.where(Z.pL >= Z.pS, 1, -1)
        Z['pred'] = np.maximum(Z.pL, Z.pS); Z['R'] = np.where(Z.side > 0, Z.RL, Z.RS)
        P = Z[Z.pred > 0.10].sort_values('pred', ascending=False).head(5)
        print(f'{day} S2 picks:', [(r.sym, 'BUY' if r.side > 0 else 'SELL', round(r.pred, 3), round(r.R, 2)) for r in P.itertuples()] or 'none',
              '| best pred', round(Z.pred.max(), 3))
        trades += [(day, r.sym, r.side, r.pred, r.R) for r in P.itertuples()]
    else: print(day, 'S2: no results stock in the universe')
T = pd.DataFrame(trades, columns=['day', 'sym', 'side', 'pred', 'R'])
print('S2 DRY RUN TOTAL', len(T), 'trades', round(T.R.sum(), 2) if len(T) else 0, 'R')
