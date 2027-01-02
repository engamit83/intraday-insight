# AMIT 2 Jan 17:58 "trying to solve the problem where it losses": STEP 1 BIG STOPS (reviewer con R5:30). Same entries (7+ buyers), only the stop handling changes. Recorded ticks, second by second.
# Fixed before the run: SKIP x = no trade if the candle stop is more than x% below the buy price; CAP x = stop at most x% below buy; BE x = after +x% the stop moves to the buy price. Good only if better in total,
# losses smaller, AND the neighbours agree, on the 38 new-rule trades and on the 70 old-rule trades.
import json,gzip,csv,sys,collections
U=sys.argv[1]
def cost(b,s):
    e=(b+s)*.0003513;return 40+s*.0015+(40+e)*.18+e+b*.00003
V=[('now: candle low',None,None,None)]+[(f'SKIP over {x}%',x,None,None) for x in(8,10,15,20)]+[(f'CAP {x}%',None,x,None) for x in(4,5,6,8,10,15)]+[(f'BE after +{x}%',None,None,x) for x in(3,5,7)]
R={k:collections.defaultdict(list) for k in('res','oldRes')};chk=0
for f in sys.argv[2:]:
    J=json.load(open(f));d=J['day'];W={};five={k:{x['name'] for s in('losers','gainers') for x in J[k][s]['top']} for k in R}
    for k in R:
        for x in J[k]['all']:
            if x['status']=='trade':W.setdefault(x['opt'],[]).append((k,x))
    K={o:[] for o in W}
    for r in csv.reader(gzip.open(f'{U}/{d}/ticks-{d}.csv.gz','rt')):
        if r[2] in K and r[17].strip():
            s=(int(r[17])+19800)%86400
            if 33330<=s<=34260:K[r[2]].append((s,float(r[3]),float(r[19] or 0)))
    for o,l in W.items():
        for k,x in l:
            q=x['lot'];b=x['buy'];tk=K[o];i=next(i for i,t in enumerate(tk) if t[1]>x['hi'])
            for n,sk,cap,be in V:
                if sk and x['stopPct']>sk:R[k][n].append((d,x,None));continue
                st=max(x['lo'],b*(1-cap/100)) if cap else x['lo'];z=None
                for t in tk[i+1:]:
                    if t[1]<=st or t[1]>=round(b*1.1,2) or t[0]>=34200:z=t;break
                    if be and t[1]>=b*(1+be/100):st=max(st,b)
                z=z or tk[-1];s=z[2] or z[1];v=(s-b)*q-cost(b*q,s*q);R[k][n].append((d,x,v))
                if n==V[0][0]:chk+=abs(v-x['net'])>2
print('replay differs from program on',chk,'trades')
days=['2026-12-29','2026-12-30','2026-12-31','2027-01-01']
for k,nm in(('res','NEW RULE 6'),('oldRes','OLD RULE 6')):
    print(nm)
    for n,*_ in V:
        a=[(d,x,v) for d,x,v in R[k][n] if v is not None];f=lambda c:sum(v for d,x,v in a if c(d,x));L=[v for _,_,v in a if v<0]
        print(f"  {n:18} {len(a)} trades {sum(v>0 for _,_,v in a)} won {round(f(lambda d,x:1)):+} | losers {len(L)} {round(sum(L)):+} worst {round(min(L or [0]))} | calls {round(f(lambda d,x:x['side']=='CE')):+} puts {round(f(lambda d,x:x['side']=='PE')):+} | days {[round(f(lambda d,x,D=D:d==D)) for D in days]}")
print('stop size new rule:',sorted([(x['stopPct'],x['name'],x['net']) for d,x,v in R['res'][V[0][0]]],reverse=True)[:14])
