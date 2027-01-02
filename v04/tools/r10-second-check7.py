# Independent second program for the 10 rules with rule 6 = at least 7 buyers (AMIT 2 Jan 17:31). Python, own reading and own logic. Usage: python3 -I r10-second-check7.py LIVE_ROOT MIN_BUYERS trades.json [...]
# Yesterday's candle + lot sizes come from the day's own files; compares stock by stock with the main program.
import gzip,re,csv,collections,sys,json,os
U,MB=sys.argv[1],int(sys.argv[2])
for f in sys.argv[3:]:
    J=json.load(open(f));day=J['day'];main=J['res'] if MB==J.get('minBuyers',0) else J['oldRes'];prev={x['name']:x['prevC'] for x in main['all'] if x.get('prevC')}
    cf=f'{U}/{day}/contracts-{day}.csv';cf=cf if os.path.exists(cf) else f'{U}/2026-12-30/contracts-2026-12-30.csv'
    C=list(csv.DictReader(open(cf)));LOT={r['name']:int(r['lot']) for r in C};X=collections.defaultdict(list)
    with gzip.open(f'{U}/{day}/ticks-{day}.csv.gz','rt') as fh:
        for row in csv.DictReader(fh):
            if not (row['ex_ts'] or '').strip():continue
            s=int(row['ex_ts'])%86400-13500
            if 0<=s<=960:X[row['symbol']].append((s,{k:row[k] for k in ('ltp','vol','open','high','low','prev_close','b1q','b1p','a1q','a1p','b1n','b2n','b3n','b4n','b5n')}))
    O=collections.defaultdict(list)
    for sy in X:
        m=re.match(r'^(.+?)\d{2}[A-Z]{3}(\d+(?:\.\d+)?)(CE|PE)$',sy)
        if m:O[m[1],m[3]].append((float(m[2]),sy))
    diff=n=0;tot=w=cnt=0
    for x in main['all']:
        nm=x['name'];F=[r for s,r in X[nm] if s<30];
        if not F or nm not in prev:continue
        o,c=float(F[-1]['open']),float(F[-1]['ltp']);y=prev[nm];net=None;why=''
        if y['lo']<=o<=y['hi']:why='3'
        elif o==c:why='5'
        else:
            ty='CE' if c>o else 'PE';pick=None
            for k,sy in sorted(O[nm,ty],key=lambda z:(abs(z[0]-c),z[0]))[:3]:
                q=[r for s,r in X[sy] if s<30]
                if not q:continue
                q=q[-1];b,a=float(q['b1p'] or 0),float(q['a1p'] or 0);nb=sum(int(q[f'b{i}n'] or 0) for i in range(1,6))
                if int(q['vol'])>0 and b>0 and a>0 and (a-b)/a<=.05 and int(q['b1q'])>=LOT[nm] and int(q['a1q'])>=LOT[nm] and nb>=MB:
                    P=[float(r['ltp']) for s,r in X[sy] if s<30 and int(r['vol'])>0];pick=(sy,max([float(q['high'])]+P),min([float(q['low'])]+P));break
            if not pick:why='6'
            else:
                sy,hi,lo=pick;buy=None;why='7'
                for s,r in X[sy]:
                    l=float(r['ltp'])
                    if buy is None:
                        if 30<=s<=60 and l>hi:buy=float(r['a1p'] or 0) or l
                        continue
                    if l<=lo or l>=round(buy*1.1,2) or s>=900:
                        sell=float(r['b1p'] or 0) or l;q=LOT[nm];B,Z=buy*q,sell*q;e=(B+Z)*(.0003503+1e-6);net=Z-B-(40+Z*.0015+e+(40+e)*.18+B*.00003);why='trade '+sy;break
        mw='trade '+x['opt'] if x['status']=='trade' else re.search(r'rule (\d+)',x.get('reason',''));mw=mw if isinstance(mw,str) else mw[1] if mw else '?';n+=1
        bad=mw!=why or (net is not None and abs(net-x['net'])>2)
        if bad:diff+=1;print('  DIFFERENT',nm,'second:',why,net and round(net),'main:',mw,x.get('net'))
        if net is not None:cnt+=1;w+=net>0;tot+=net
    print(f'{day} at least {MB} buyers: {n} stocks compared, {diff} different; second program {cnt} trades {w} won {round(tot)}')
