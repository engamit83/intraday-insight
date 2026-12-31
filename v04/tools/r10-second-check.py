# independent second program (different language, different reading order) for the same 10 rules
import gzip,re,csv,collections,sys
U='/mnt/user-data/uploads/'
C=list(csv.DictReader(open(U+'intraday-insight/v04/data/live/2026-12-30/contracts-2026-12-30.csv')));LOT={r['name']:int(r['lot']) for r in C};SYM={r['symbol']:(r['name'],float(r['strike']),r['type']) for r in C}
print('IRFC lot',LOT['IRFC'])
for day,p in(('2026-12-29','2026-12-28'),('2026-12-30','2026-12-29')):
    Y={}
    for r in csv.DictReader(open(U+f'live-feed/data/candles-{p}.csv')):
        if '15:15'<=r['time']<='15:29':
            a=Y.setdefault(r['symbol'],[1e9,0]);a[0]=min(a[0],float(r['low']));a[1]=max(a[1],float(r['high']))
    X=collections.defaultdict(list)
    with gzip.open(U+f'intraday-insight/v04/data/live/{day}/ticks-{day}.csv.gz','rt') as fh:
        for row in csv.DictReader(fh):
            if not row['ex_ts']:continue
            s=int(row['ex_ts'])%86400-13500  # seconds after 09:15 IST (03:45 UTC)
            if 0<=s<=960:X[row['symbol']].append((s,row))
    S=[]
    for n,t in X.items():
        if n in SYM or re.search(r'\d(CE|PE)$',n):continue
        f=[r for s,r in t if s<30]
        if f and float(f[-1]['prev_close'])>0:S.append((float(f[-1]['ltp'])/float(f[-1]['prev_close'])-1,n,f[-1]))
    S.sort(key=lambda x:x[0]);tot=0
    for side,L in(('L',[x for x in S if x[0]<0][:5]),('G',[x for x in S[::-1] if x[0]>0][:5])):
        for pct,n,f in L:
            o,c=float(f['open']),float(f['ltp']);y=Y.get(n);msg=''
            if y is None:msg='r3 unknown'
            elif y[0]<=o<=y[1]:msg='r3 inside'
            elif o==c:msg='r5'
            else:
                ty='CE' if c>o else 'PE';K=sorted(((abs(k-c),k,sy) for sy,(nn,k,t) in SYM.items() if nn==n and t==ty and sy in X))[:3];pick=None
                for _,k,sy in K:
                    q=[r for s,r in X[sy] if s<30]
                    if not q:continue
                    q=q[-1];b,a=float(q['b1p']),float(q['a1p'])
                    if int(q['vol'])>0 and b>0 and a>0 and (a-b)/a<=.05 and int(q['b1q'])>=LOT[n] and int(q['a1q'])>=LOT[n]:P=[float(r["ltp"]) for s,r in X[sy] if s<30 and int(r["vol"])>0];pick=(sy,max([float(q["high"])]+P),min([float(q["low"])]+P));break
                if not pick:msg='r6 '+' '.join(sy for _,_,sy in K)
                else:
                    sy,hi,lo=pick;buy=None;msg='r7 '+sy
                    for s,r in X[sy]:
                        l=float(r['ltp'])
                        if buy is None:
                            if 30<=s<=60 and l>hi:buy=float(r['a1p']) or l;bs=s
                            continue
                        if l<=lo or l>=round(buy*1.1,2) or s>=900:
                            sell=float(r['b1p']) or l;q=LOT[n];B,Z=buy*q,sell*q;e=(B+Z)*(.0003503+1e-6);cost=40+Z*.0015+e+(40+e)*.18+B*.00003
                            tot+=Z-B-cost;msg=f'TRADE {sy} {lo}-{hi} buy {buy}@{bs} sell {sell}@{s} net {Z-B-cost:.0f}';break
            print(day,side,n,f'{pct*100:.2f}',msg)
    print(day,'5+5 total',round(tot))
