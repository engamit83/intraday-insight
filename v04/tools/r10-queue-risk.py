# risk check (Amit 31 Dec 10:33): what if someone takes the best lot before us? Same signal, but our lot is filled from what is left after 1 lot is gone.
import json,gzip,csv,sys
U='/mnt/user-data/uploads/intraday-insight/v04/data/live/';P=sys.argv[1]
def cost(b,s):
    e=(b+s)*.0003513;return 40+s*.0015+(40+e)*.18+e+b*.00003
def fill(r,c,q,gone):
    g=v=0
    for i in range(1,6):
        n=int(r[f'{c}{i}q'] or 0);p=float(r[f'{c}{i}p'] or 0)
        if p<=0:continue
        k=min(n,gone);n-=k;gone-=k;t=min(n,q-g);g+=t;v+=t*p
    return (v/g if g>=q else None)
T={a:[0,0,0] for a in('rule','buy','both')};F=dict(T={})
five={a:[0,0,0] for a in T};nof=0
for d in sys.argv[2:]:
    R=json.load(open(f'{P}/r10-trades-{d}.json'))['res'];top={x['name'] for k in('losers','gainers') for x in R[k]['top']};W={x['opt']:x for x in R['all'] if x['status']=='trade'};K={o:[] for o in W}
    for r in csv.DictReader(gzip.open(U+f'{d}/ticks-{d}.csv.gz','rt')):
        if r['symbol'] in K and r['ex_ts']:
            s=(int(r['ex_ts'])+19800)%86400
            if 33330<=s<=34260:K[r['symbol']].append((s,r))
    for o,x in W.items():
        tk=K[o];q=x['lot'];i=next(i for i,(s,r) in enumerate(tk) if float(r['ltp'])>x['hi']);res={}
        for m,gb,gs in(('rule',0,0),('buy',q,0),('both',q,q)):
            b=fill(tk[i][1],'a',q,gb) if gb else x['buy']
            if b is None:res[m]=None;continue
            tg=round(b*1.1,2);y=next((t for t in tk[i+1:] if float(t[1]['ltp'])<=x['lo'] or float(t[1]['ltp'])>=tg or t[0]>=34200),tk[-1])[1]
            z=fill(y,'b',q,gs) or float(y['b5p'] or 0) or float(y['ltp'])
            if m=='rule':z=x['sell']
            res[m]=((z-b)*q-cost(b*q,z*q),b,z)
        for m,v in res.items():
            for A in([T,five] if x['name'] in top else [T]):
                if v is None:A[m][2]+=1
                else:A[m][0]+=v[0];A[m][1]+=v[0]>0
        if x['name'] in top:print(d,x['name'],{m:v and (round(v[1],2),round(v[2],2),round(v[0])) for m,v in res.items()})
for n,A in(('5+5',five),('all',T)):print(n,{m:(round(v[0]),'wins',v[1],'no fill',v[2]) for m,v in A.items()})
