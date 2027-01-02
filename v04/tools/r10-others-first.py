# AMIT 31 Dec 10:33: "many will be doing trades, if they take the lot we are gone" -> same trades, but others are faster than us (buy AND sell)
import json,gzip,csv,collections,sys
U='/mnt/user-data/uploads/intraday-insight/v04/data/live/';P=sys.argv[1]
def cost(b,s):
    e=(b+s)*.0003513;return 40+s*.0015+(40+e)*.18+e+b*.00003
def walk(lv,q,ahead):
    g=v=0
    for n,p in lv:
        if p<=0:continue
        t=min(n,ahead);ahead-=t;n-=t;t=min(n,q-g);g+=t;v+=t*p
    return (v/g,g>=q) if g else (0,False)
S=collections.OrderedDict([('paper now',(0,0)),('1 lot taken before us',(0,1)),('2 lots taken before us',(0,2)),('we are 1 s late',(1,0)),('we are 2 s late',(2,0)),('1 s late + 1 lot taken',(1,1))])
T={k:collections.defaultdict(float) for k in S};C={k:collections.Counter() for k in S};still=collections.Counter()
for d in sys.argv[2:]:
    R=json.load(open(f'{P}/r10-trades-{d}.json'))['res'];five={x['name'] for k in('losers','gainers') for x in R[k]['top']};W={x['opt']:x for x in R['all'] if x['status']=='trade'};K={o:[] for o in W}
    for r in csv.reader(gzip.open(U+f'{d}/ticks-{d}.csv.gz','rt')):
        if r[2] in K and r[17]:
            s=(int(r[17])+19800)%86400
            if 33330<=s<=34260:K[r[2]].append((s,float(r[3]),[(int(r[i] or 0),float(r[i+1] or 0)) for i in range(18,33,3)],[(int(r[i] or 0),float(r[i+1] or 0)) for i in range(33,48,3)]))
    for o,x in W.items():
        q=x['lot'];tk=K[o];i=next(i for i,t in enumerate(tk) if t[1]>x['hi']);row=[]
        nx=next((t for t in tk[i+1:] if t[0]>=tk[i][0]+1),None);still['n']+=1
        if nx and 0<nx[3][0][1]<=x['buy']+1e-9:still['same or better price 1 s later']+=1
        for k,(late,ah) in S.items():
            e=next((j for j in range(i,len(tk)) if tk[j][0]>=tk[i][0]+late),len(tk)-1);b,ok=walk(tk[e][3],q,ah*q)
            if not ok:C[k]['not filled']+=1;row.append('no fill');continue
            y=next((j for j in range(e+1,len(tk)) if tk[j][1]<=x['lo'] or tk[j][1]>=round(b*1.1,2) or tk[j][0]>=34200),len(tk)-1)
            z0=next((j for j in range(y,len(tk)) if tk[j][0]>=tk[y][0]+late),len(tk)-1);z,ok2=walk(tk[z0][2],q,ah*q);C[k]['sell queue too short']+=not ok2
            if not z:z=tk[z0][1]
            v=(z-b)*q-cost(b*q,z*q);T[k]['all']+=v;C[k]['trades']+=1;C[k]['wins']+=v>0
            T[k]['all '+d[8:]]+=v;T[k][x['side']]+=v
            if x['name'] in five:T[k]['5+5']+=v;T[k]['5+5 '+d[8:]]+=v;C[k]['5+5 trades']+=1;C[k]['5+5 wins']+=v>0
            row.append(round(v))
        if x['name'] in five:print(d[8:],x['name'],dict(zip(S,row)))
for k in S:print(f'{k:26}',{a:round(b) for a,b in T[k].items()},dict(C[k]))
print(dict(still))
