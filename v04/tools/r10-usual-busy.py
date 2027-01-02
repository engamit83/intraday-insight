# "Usually busy option stocks" (reviewer 1:22, 6:27). Busy = good in buying time (1 lot both sides, gap <= 5%) >= X% of the time on average over EARLIER days only.
# Main line fixed before the run: 50%; 30% and 80% = neighbours. Same 10 rules, list = only busy stocks. Needs depth.json from r10-depth-by-stock.py and r10-trades-DAY.json files.
import json,sys,collections
dep,*fs=sys.argv[1:];g=collections.defaultdict(dict)
for r in json.load(open(dep)):
    if r['time']=='buy':g[r['stock']][r['day']]=r['good']
tot=collections.Counter()
for f in fs:
    J=json.load(open(f));d=J['day'];A=[x for x in J['res']['all'] if x.get('pct') is not None]
    for X in(0,30,50,80):
        ok=lambda n:(lambda v:bool(v) and sum(v)/len(v)>=X)([q for k,q in g[n].items() if k<d])
        if d==min(j['day'] for j in [J]) and not any(k<d for v in g.values() for k in v):continue
        L=sorted([x for x in A if x['pct']<0 and (X==0 or ok(x['name']))],key=lambda x:x['pct']);G=sorted([x for x in A if x['pct']>0 and (X==0 or ok(x['name']))],key=lambda x:-x['pct'])
        sh=lambda l:(l[0]['name']+' %+.1f%% '%l[0]['pct']+(('%+d'%l[0]['net']) if l[0]['status']=='trade' else l[0].get('reason','')[:45])) if l else '-'
        T=[x for x in L[:5]+G[:5] if x['status']=='trade'];al=[x for x in L+G if x['status']=='trade']
        for k,l in(('L1',L[:1]),('G1',G[:1]),('55',L[:5]+G[:5]),('all',L+G)):
            t=[x['net'] for x in l if x['status']=='trade'];tot[X,k,'n']+=len(t);tot[X,k,'w']+=sum(v>0 for v in t);tot[X,k,'s']+=sum(t)
        print(d,f'busy>={X}%' if X else 'our rules','stocks',len(L+G),'| loser:',sh(L),'| gainer:',sh(G),'| 5+5',len(T),round(sum(x['net'] for x in T)),[(x['name'],round(x['net'])) for x in T],'| all',len(al),round(sum(x['net'] for x in al)))
for X in(0,30,50,80):print('TOTAL',X,{k:(tot[X,k,'n'],tot[X,k,'w'],round(tot[X,k,'s'])) for k in('L1','G1','55','all')})
