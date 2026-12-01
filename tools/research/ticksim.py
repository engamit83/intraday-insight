# TICK replay of the ORB strategy (owner 30 Nov 22:48: decide on live ticks, not 1-min).
# Picks at 09:30 (or 09:20) from the live-feed 1-min candles of that day (+ history), then every tick of the picked stocks decides entry/stop/trail.
# Usage: python3 ticksim.py DAY [DAY...]   (ticks file must be staged)
import sys, gzip, json, collections, statistics, datetime, os
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import orb

U = '/mnt/user-data/uploads/live-feed/data'
VARS = {  # name: (w, vwapf, rsmin, topn, rvmin, exitmode, last_entry_min)
  'NEW_best': (15, 0, 0.5, 10, 2, 'TR15', 660),
  'NEW_vwap': (15, 1, 0.5, 10, 2, 'TR15', 660),
  'NEW_vwap_T3': (15, 1, 0.5, 3, 2, 'TR15', 660),
  'NEW_T3': (15, 0, 0.5, 3, 2, 'TR15', 660),
  'NEW_T1': (15, 0, 0.5, 1, 2, 'TR15', 660),
  'REFlike_plainexit': (5, 0, 0, 10, 3, 'TR15', 615),
}

def build():
    import glob
    files = sorted(glob.glob(f'{U}/candles-2026-1*.csv'))
    C = orb.load_candles(files)
    D0 = (datetime.date(2026, 9, 20) - datetime.date(1970, 1, 1)).days
    F = collections.defaultdict(dict)
    for s in C:
        p = f'/home/claude/z/npz2026/{s}.npz'
        d = {k: v for k, v in orb.day_bars_from_npz(p).items() if k >= D0} if os.path.exists(p) else {}
        d.update(C[s])
        for dd, b in d.items():
            f = orb.features(b)
            if f: F[dd][s] = f
    return F, C

def picks_for(F, dd, var):
    w, vwapf, rsmin, topn, rvmin, _, _ = var
    days = sorted(x for x in F if x < dd)[-10:]
    nf = F[dd].get('NIFTY')
    if not nf: return []
    nret = (nf[f'c{w}'] / nf['open'] - 1) * 100
    rows = []
    for s, f in F[dd].items():
        if s.startswith('NIFTY') or s == 'INDIAVIX': continue
        H = [F[x][s] for x in days if s in F[x]]
        if len(H) < 5 or statistics.median(h['turn'] for h in H) < orb.LIQ_CR: continue
        avg = np.mean([h[f'v{w}'] for h in H])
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
    return [(s, side, round(rv, 1)) for rv, s, side in rows[:topn]]

def tick_sim(day, plist):
    # plist: list of (var, sym, side, f, w, exitmode, last_entry)
    st = {}
    for i, (vn, s, side, f, w, ex, le) in enumerate(plist):
        sg = 1 if side == 'BUY' else -1
        st[i] = dict(vn=vn, s=s, sg=sg, lvl=f[f'h{w}'] if sg > 0 else f[f'l{w}'], other=f[f'l{w}'] if sg > 0 else f[f'h{w}'],
                     start=(9 * 60 + 20 if w == 5 else 9 * 60 + 30) * 60, le=le * 60, ex=ex, entry=None, done=None)
    bysym = collections.defaultdict(list)
    for i, x in st.items(): bysym[x['s']].append(i)
    fn = f'{U}/ticks-{day}.csv.gz'
    last = {}
    with (gzip.open(fn, 'rt') if os.path.exists(fn) else open(f'{U}/ticks-{day}.csv')) as fh:
        next(fh)
        for line in fh:
            sym = line.split(',', 2)[1]
            if sym not in bysym: continue
            a = line.split(',')
            hh, mm, ss = a[0].split(':'); sec = int(hh) * 3600 + int(mm) * 60 + float(ss)
            p = float(a[2]); bid = float(a[4]) if a[4] else p; ask = float(a[6]) if a[6] else p
            last[sym] = (bid, ask, a[0])
            for i in bysym[sym]:
                x = st[i]
                if x['done'] or sec < x['start']: continue
                sg = x['sg']
                if x['entry'] is None:
                    if sec >= x['le']: x['done'] = 'noentry'; continue
                    if (p > x['lvl']) if sg > 0 else (p < x['lvl']):
                        q = (ask if sg > 0 else bid) or p
                        e = q * (1 + sg * orb.SLIP); rp = min(max(abs(e - x['other']) / e, orb.MINRISK), orb.MAXRISK)
                        x.update(entry=e, risk=e * rp, stop=e - sg * e * rp, qty=orb.RISK / (e * rp), best=0.0, tin=a[0][:8])
                    continue
                if sec >= 15 * 3600 + 15 * 60:
                    fin(x, bid if sg > 0 else ask, 'sqoff', a[0]); continue
                xp = bid if sg > 0 else ask
                if (xp <= x['stop']) if sg > 0 else (xp >= x['stop']):
                    fin(x, xp, 'stop' if x['best'] < 1.5 else 'trail', a[0]); continue
                r = (p - x['entry']) * sg / x['risk']
                if x['ex'] == 'T2' and r >= 2: fin(x, xp, 'target', a[0]); continue
                if r > x['best']:
                    x['best'] = r
                    if x['ex'] == 'TR15' and r >= 1.5:
                        ns = x['entry'] + sg * (r - 1) * x['risk']
                        if (ns - x['stop']) * sg > 0: x['stop'] = ns
    out = []
    for x in st.values():
        if x['entry'] is not None and not x['done']:
            b, k, t = last[x['s']]; fin(x, b if x['sg'] > 0 else k, 'OPEN(marked)', t)
        out.append({k: x.get(k) for k in ('vn', 's', 'sg', 'tin', 'tout', 'entry', 'exit', 'net', 'best', 'done')})
    return out

def fin(x, px, why, t):
    sg = x['sg']; net = (px - x['entry']) * sg * x['qty'] - x['entry'] * x['qty'] * orb.COST
    x.update(exit=px, net=round(net), done=why, tout=t[:8])

if __name__ == '__main__':
    F, C = build()
    res = {}
    for day in sys.argv[1:]:
        dd = (datetime.date.fromisoformat(day) - datetime.date(1970, 1, 1)).days
        plist = []; minute = collections.defaultdict(int)
        for vn, var in VARS.items():
            for s, side, rv in picks_for(F, dd, var):
                plist.append((vn, s, side, F[dd][s], var[0], var[5], var[6]))
                r = orb.simulate(C[s][dd], var[0], side, F[dd][s], var[5], var[6], var[1])
                if r: minute[vn] += r['net']
        out = tick_sim(day, plist)
        res[day] = {'tick': out, 'minute': dict(minute)}
        tot = collections.defaultdict(lambda: [0, 0])
        for o in out:
            if o['net'] is not None: tot[o['vn']][0] += o['net']; tot[o['vn']][1] += 1
        print(day, {k: (v[0], v[1], 'minute', minute.get(k, 0)) for k, v in tot.items()}, flush=True)
        json.dump(res, open(f'/home/claude/z/orb/tick-{"_".join(sys.argv[1:2])}.json', 'w'))
