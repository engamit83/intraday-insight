# ORB-15 + VWAP + relative-strength strategy test (Claude's expert proposal, 30 Nov 2026)
# Minute-bar backtester. Data: z/npz{year}/SYM.npz (t = IST minutes since epoch, o h l c v) and live-feed candles-DAY.csv.
# Usage: python3 orb.py YEAR [YEAR...] -> writes out/YEAR.json (per variant per day: trades, net)
import numpy as np, glob, os, sys, json, csv, itertools, collections, statistics, datetime

COST = 0.10628 / 100; SLIP = 0.02 / 100; RISK = 1000; MINRISK = 0.005; MAXRISK = 0.015
LIQ_CR = 25
HERE = os.path.dirname(os.path.abspath(__file__))

def day_bars_from_npz(path):
    d = np.load(path); t = d['t'].astype(np.int64)
    day = t // 1440; mod = t % 1440
    out = {}
    for dd in np.unique(day):
        m = day == dd
        out[int(dd)] = (mod[m], d['o'][m], d['h'][m], d['l'][m], d['c'][m], d['v'][m])
    return out

def load_candles(files):
    per = collections.defaultdict(dict)
    for f in files:
        ds = os.path.basename(f)[8:18]
        dd = (datetime.date.fromisoformat(ds) - datetime.date(1970, 1, 1)).days
        rows = collections.defaultdict(list)
        for r in csv.DictReader(open(f)):
            hh, mm = map(int, r['time'].split(':'))
            rows[r['symbol']].append((hh * 60 + mm, float(r['open']), float(r['high']), float(r['low']), float(r['close']), float(r['volume'])))
        for s, L in rows.items():
            L.sort(); a = np.array(L, dtype=np.float64)
            per[s][dd] = (a[:, 0].astype(int), a[:, 1], a[:, 2], a[:, 3], a[:, 4], a[:, 5])
    return per

T915, T920, T930 = 555, 560, 570

def features(bars):
    mod, o, h, l, c, v = bars
    if len(mod) < 20 or mod[0] > T915 + 2: return None
    f = {'open': float(o[0]), 'turn': float((c * v).sum()) / 1e7}
    for w, T in ((5, T920), (15, T930)):
        m = (mod >= T915) & (mod < T)
        if m.sum() < w - 2: return None
        vv = v[m]; pv = ((h[m] + l[m] + c[m]) / 3 * vv).sum()
        f[f'h{w}'] = float(h[m].max()); f[f'l{w}'] = float(l[m].min()); f[f'v{w}'] = float(vv.sum())
        f[f'c{w}'] = float(c[m][-1]); f[f'vw{w}'] = float(pv / vv.sum()) if vv.sum() > 0 else float(c[m][-1])
    return f

def simulate(bars, w, side, f, exitmode, last_entry, vwapf):
    mod, o, h, l, c, v = bars
    T = T920 if w == 5 else T930
    sg = 1 if side == 'BUY' else -1
    lvl = f[f'h{w}'] if sg > 0 else f[f'l{w}']; other = f[f'l{w}'] if sg > 0 else f[f'h{w}']
    pv = 0.0; vs = 0.0
    m0 = (mod >= T915) & (mod < T)
    pv = float(((h[m0] + l[m0] + c[m0]) / 3 * v[m0]).sum()); vs = float(v[m0].sum())
    entry = None; prev_c = f[f'c{w}']
    idx = np.where(mod >= T)[0]
    for k in idx:
        t = mod[k]
        vwap = pv / vs if vs > 0 else prev_c
        if entry is None:
            if t >= last_entry: return None
            hit = h[k] > lvl if sg > 0 else l[k] < lvl
            ok_v = (not vwapf) or ((prev_c - vwap) * sg > 0)
            if hit and ok_v:
                px = max(lvl, o[k]) if sg > 0 else min(lvl, o[k])
                entry = px * (1 + sg * SLIP)
                rp = min(max(abs(entry - other) / entry, MINRISK), MAXRISK)
                risk = entry * rp; stop = entry - sg * risk; qty = RISK / risk; best = 0.0
                # same bar: conservative - stop if the bar also reached it
                if (l[k] <= stop if sg > 0 else h[k] >= stop):
                    return close(entry, stop, qty, sg, risk, 'stop', t)
        else:
            if t >= 915 + 0 and t >= 15 * 60 + 15 - 0:  # 15:15 square-off
                return close(entry, o[k], qty, sg, risk, 'sqoff', t)
            fav = (h[k] - entry) * sg if sg > 0 else (entry - l[k])
            adv = (entry - l[k]) if sg > 0 else (h[k] - entry)
            # stop first (conservative)
            if (l[k] <= stop if sg > 0 else h[k] >= stop):
                return close(entry, stop, qty, sg, risk, 'stop', t)
            if exitmode in ('T2', 'T2BE'):
                tgt = entry + sg * 2 * risk
                if (h[k] >= tgt if sg > 0 else l[k] <= tgt):
                    return close(entry, tgt, qty, sg, risk, 'target', t)
            best = max(best, fav / risk)
            if exitmode in ('T2BE', 'TR') and best >= 1:
                ns = entry if exitmode == 'T2BE' else entry + sg * (best - 1) * risk
                if (ns - stop) * sg > 0: stop = ns
            if exitmode == 'TR15' and best >= 1.5:
                ns = entry + sg * (best - 1.5 + 0.5) * risk
                if (ns - stop) * sg > 0: stop = ns
        pv += (h[k] + l[k] + c[k]) / 3 * v[k]; vs += v[k]; prev_c = c[k]
    if entry is None: return None
    return close(entry, c[idx[-1]], qty, sg, risk, 'eod', mod[idx[-1]])

def close(entry, exit_, qty, sg, risk, why, t):
    net = (exit_ - entry) * sg * qty - entry * qty * COST
    return {'net': round(net), 'R': round(net / RISK, 2), 'why': why, 't': int(t)}

def run(year, sources):
    # pass 1: features per stock per day
    F = collections.defaultdict(dict)   # day -> sym -> f
    for sym, get in sources.items():
        for dd, b in get().items():
            ff = features(b)
            if ff: F[dd][sym] = ff
    days = sorted(F)
    hist = collections.defaultdict(lambda: collections.deque(maxlen=10))  # sym -> past (v5,v15,turn)
    variants = list(itertools.product((5, 15), (0, 1), (0, 0.5), (1, 3, 10), (2, 3)))
    picks = collections.defaultdict(list)  # (dd) -> list of (variant, sym, side)
    for dd in days:
        today = F[dd]; nf = today.get('NIFTY')
        base = {}
        for s, f in today.items():
            H = hist[s]
            if len(H) < 5 or s.startswith('NIFTY') or s == 'INDIAVIX': continue
            turn = statistics.median(x[2] for x in H)
            if turn < LIQ_CR: continue
            base[s] = (np.mean([x[0] for x in H]), np.mean([x[1] for x in H]))
        for vi, (w, vwapf, rsmin, topn, rvmin) in enumerate(variants):
            if not nf: break
            nret = (nf[f'c{w}'] / nf['open'] - 1) * 100
            rows = []
            for s, bb in base.items():
                f = today[s]
                avg = bb[0 if w == 5 else 1]
                if avg <= 0: continue
                rv = f[f'v{w}'] / avg
                if rv < rvmin: continue
                ret = (f[f'c{w}'] / f['open'] - 1) * 100
                side = 'BUY' if ret > 0 else 'SELL' if ret < 0 else None
                if not side: continue
                sg = 1 if side == 'BUY' else -1
                if rsmin and (ret - nret) * sg < rsmin: continue
                if vwapf and (f[f'c{w}'] - f[f'vw{w}']) * sg <= 0: continue
                rows.append((rv, s, side))
            rows.sort(reverse=True)
            for rv, s, side in rows[:topn]: picks[dd].append((vi, s, side))
        for s, f in today.items(): hist[s].append((f['v5'], f['v15'], f['turn']))
    # pass 2: simulate
    need = collections.defaultdict(set)
    for dd, L in picks.items():
        for vi, s, side in L: need[s].add(dd)
    res = collections.defaultdict(lambda: collections.defaultdict(list))  # varkey -> day -> nets
    EX = ('T2', 'T2BE', 'TR', 'TR15')
    for s, dds in need.items():
        B = sources[s]()
        for dd, L in picks.items():
            if dd not in dds: continue
            for vi, sym, side in L:
                if sym != s: continue
                w = variants[vi][0]; f = F[dd][s]
                for ex in EX:
                    for le in (615, 660):
                        r = simulate(B[dd], w, side, f, ex, le, variants[vi][1])
                        key = f"W{w}_V{variants[vi][1]}_RS{variants[vi][2]}_T{variants[vi][3]}_RV{variants[vi][4]}_{ex}_LE{le}"
                        if r: res[key][dd].append(r['net'])
                        else: res[key].setdefault(dd, [])
    out = {k: {str(dd): v for dd, v in d.items()} for k, d in res.items()}
    out['_days'] = [str(d) for d in days]
    return out

if __name__ == '__main__':
    os.makedirs(f'{HERE}/out', exist_ok=True)
    for y in sys.argv[1:]:
        if y == 'tick':
            files = sorted(glob.glob('/mnt/user-data/uploads/live-feed/data/candles-2026-1*.csv'))
            C = load_candles(files)
            # history for the first tick days: take Oct 2026 from npz2026
            srcs = {}
            for s in C:
                p = f'/home/claude/z/npz2026/{s}.npz'
                def g(s=s, p=p):
                    d = dict(day_bars_from_npz(p)) if os.path.exists(p) else {}
                    d = {k: v for k, v in d.items() if k >= (datetime.date(2026, 9, 20) - datetime.date(1970, 1, 1)).days}
                    d.update(C[s]); return d
                srcs[s] = g
            out = run('tick', srcs)
        else:
            srcs = {os.path.basename(p)[:-4]: (lambda p=p: day_bars_from_npz(p)) for p in glob.glob(f'/home/claude/z/npz{y}/*.npz')}
            out = run(y, srcs)
        json.dump(out, open(f'{HERE}/out/{y}.json', 'w'))
        print(y, 'done', len(out) - 1, 'variants')
