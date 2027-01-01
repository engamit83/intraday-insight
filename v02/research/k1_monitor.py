"""V0.2 E6 - K1 kill-rule + FE-B monitor (read only on live trade files).
Usage: python3 -I k1_monitor.py <folder with trades-live-DAY.csv files>
Thresholds copied unchanged from REGISTER K1 (27 Dec 2026)."""
import csv, glob, math, os, sys

START = '2026-12-21'
CHECKS = [(40, -0.28), (80, -0.18), (120, -0.14), (200, -0.09)]
DD_LIMIT = 15.0
FE_N = 100


def load(folder):
    rows = []
    for f in sorted(glob.glob(os.path.join(folder, 'trades-live-*.csv'))):
        day = os.path.basename(f)[len('trades-live-'):-4]
        if day < START:
            continue
        with open(f, newline='') as fh:
            for r in csv.DictReader(fh):
                if r.get('R', '') == '':
                    continue
                rows.append((day, r.get('entry_time', ''), r['sym'], float(r['R'])))
    rows.sort()
    return rows


def judge(rs):
    n = len(rs)
    out = {'n': n}
    if n == 0:
        out.update(mean=0.0, sd=0.0, se=0.0, sum=0.0, dd=0.0)
    else:
        m = sum(rs) / n
        sd = math.sqrt(sum((x - m) ** 2 for x in rs) / (n - 1)) if n > 1 else 0.0
        cum = peak = dd = 0.0
        for x in rs:
            cum += x
            peak = max(peak, cum)
            dd = max(dd, peak - cum)
        out.update(mean=m, sd=sd, se=sd / math.sqrt(n) if n else 0.0, sum=cum, dd=dd)
    status = 'ALIVE'
    # DEAD is judged at each checkpoint n on the first n trades (record in order)
    for cn, thr in CHECKS:
        if n >= cn and sum(rs[:cn]) / cn < thr:
            status = 'DEAD (at %d trades mean %.3fR < %.2fR)' % (cn, sum(rs[:cn]) / cn, thr)
            break
    # suspension: running drawdown at any point
    cum = peak = 0.0
    for i, x in enumerate(rs):
        cum += x
        peak = max(peak, cum)
        if peak - cum >= DD_LIMIT and status == 'ALIVE':
            status = 'SUSPENDED (drawdown %.2fR at trade %d)' % (peak - cum, i + 1)
            break
    nxt = next(((cn, thr) for cn, thr in CHECKS if n < cn), None)
    out['status'] = status
    out['next'] = 'next check at %d trades (dead if mean < %.2fR)' % nxt if nxt else 'all checkpoints passed'
    if n >= FE_N:
        fm = sum(rs[:FE_N]) / FE_N
        out['feb'] = 'FE-B JUDGED on first 100: mean %.3fR -> %s' % (fm, 'PASS' if fm > 0 else 'FAIL')
    else:
        out['feb'] = 'FE-B pending (%d/100)' % n
    return out


def selftest():
    import random
    random.seed(1)
    def mk(n, mean):
        xs = [random.gauss(0, 1.1) for _ in range(n)]
        s = sum(xs) / n
        return [x - s + mean for x in xs]
    a = judge(mk(40, -0.30)); assert a['status'].startswith('DEAD'), a
    b = judge(mk(40, -0.20)); assert b['status'] == 'ALIVE', b
    c = judge([1.0] * 5 + [-1.0] * 15); assert c['status'].startswith('SUSPENDED'), c
    d = judge([1.01 if i % 2 == 0 else -0.99 for i in range(100)])  # mean +0.01, no early dip
    assert d['feb'].endswith('PASS') and d['status'] == 'ALIVE', d
    print('selftest OK (DEAD@40, ALIVE@40, SUSPENDED dd15, FE-B PASS@100)')


if __name__ == '__main__':
    if len(sys.argv) > 1 and sys.argv[1] == '--selftest':
        selftest(); sys.exit(0)
    rows = load(sys.argv[1])
    o = judge([r[3] for r in rows])
    for r in rows:
        print('%s %s %-12s %+.2fR' % r)
    print('K1: n %(n)d, mean %(mean)+.3fR, SD %(sd).2f, SE %(se).2f, sum %(sum)+.2fR, drawdown %(dd).2fR | %(status)s | %(next)s | %(feb)s' % o)
