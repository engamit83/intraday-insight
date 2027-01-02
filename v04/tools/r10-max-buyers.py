# AMIT 2 Jan 17:45: highest number of buyers seen at 09:15:30 (the moment rule 6 needs it). Files: r10-trades-DAY.json with noLimit/oldRes/res.
import json,sys,re,collections,statistics as S
A=[];T=[];N=[]
for f in sys.argv[1:]:
    J=json.load(open(f));d=J['day']
    for x in J['noLimit']['all']:
        for k,t in enumerate(x.get('tried') or []):
            m=re.match(r'(\S+): gap ([\d.]+)%, (\d+) buyers, (\d+) sellers',t)
            if m:A.append((int(m[3]),int(m[4]),float(m[2]),d,x['name'],m[1],k))
            elif k==0:A.append((0,0,None,d,x['name'],t[:20],k))
    for x in J['oldRes']['all']:
        if x['status']=='trade':T.append((x['nb'],x['ns'],x['net'],d,x['name'],x['opt'],x['side']))
    for x in J['noLimit']['all']:
        if x['status']=='trade':N.append((x['nb'],x['ns'],x['net'],x['gap'],d,x['name'],x['opt']))
B=[a for a in A if a[6]==0];v=[a[0] for a in B]
print('nearest strike:',len(B),'max',max(v),'median',S.median(v),'avg',round(S.mean(v),1),'share>=7',round(100*sum(i>=7 for i in v)/len(v)));print(sorted(B,key=lambda a:-a[0])[:12])
c=collections.Counter(min(i,15) for i in v);print({k:c[k] for k in sorted(c)})
print('gap<=5 nearest:',sorted([a for a in B if a[2] is not None and a[2]<=5],key=lambda a:-a[0])[:10])
print('TRADES old rule',len(T),'max',max(t[0] for t in T));print(sorted(T,key=lambda t:-t[0])[:15])
g=collections.defaultdict(list)
for t in T:g[t[0]].append(t[2])
for k in sorted(g):print(k,len(g[k]),sum(n>0 for n in g[k]),sum(g[k]))
print('no gap limit top',sorted(N,key=lambda t:-t[0])[:6])
