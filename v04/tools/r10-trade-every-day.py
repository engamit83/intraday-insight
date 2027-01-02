# AMIT 2 Jan 17:56: "Our aim is trade every day plus not losing any trade of any day". Walk down the losers / gainers list until a stock passes every rule (7+ buyers).
import json,sys
P={}
for f in sys.argv[1:]:
    J=json.load(open(f));d=J['day'];A=J['res']['all'];L=sorted([x for x in A if x.get('pct') is not None and x['pct']<0],key=lambda x:x['pct']);G=sorted([x for x in A if x.get('pct') is not None and x['pct']>0],key=lambda x:-x['pct'])
    for nm,l in(('losers',L),('gainers',G)):
        ok=[(i+1,x) for i,x in enumerate(l) if x['status']=='trade' or x['rules']['7']=='no entry'];t=[(i+1,x) for i,x in enumerate(l) if x['status']=='trade']
        for k,s in(('first that passes rules 1-6',ok[:1]),('first that really gives a trade',t[:1]),('first 2 trades',t[:2]),('first 3 trades',t[:3]),('first 5 trades',t[:5])):
            P.setdefault((nm,k),{})[d]=[(i,x['name'],x['side'],x['net']) if x['status']=='trade' else (i,x['name'],'no entry') for i,x in s]
for (nm,k),v in P.items():
    t=[x for l in v.values() for x in l if len(x)==4];print(nm,k,'|',len(t),'trades',sum(x[3]>0 for x in t),'won',sum(x[3] for x in t),'| days with a trade',sum(any(len(x)==4 for x in l) for l in v.values()),'|',{d[5:]:l for d,l in v.items()} if 'first that' in k else {d[5:]:sum(x[3] for x in l if len(x)==4) for d,l in v.items()})
