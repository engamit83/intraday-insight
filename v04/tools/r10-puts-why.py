# AMIT 2 Jan 14:30 "why lossers are not affected by buyers or seller": what happened to put and call trades, and what did ALL stocks do after the first 30 s. Recorded ticks.
import json,gzip,sys,statistics as S
U='/mnt/user-data/uploads/intraday-insight/v04/data/live';A=[]
for f in sys.argv[1:]:
    J=json.load(open(f));d=J['day'];T=[x for x in J['res']['all'] if x['status']=='trade'];names={x['name'] for x in J['res']['all']};Q={x['opt']:None for x in T};P={}
    with gzip.open(f'{U}/{d}/ticks-{d}.csv.gz','rt') as h:
        next(h)
        for l in h:
            p=l.split(',',48)
            if len(p)<18 or not p[17].strip():continue
            s=(int(p[17])+19800)%86400
            if p[2] in Q and s<33330:Q[p[2]]=p
            elif p[2] in names and 33300<=s<=34200:
                e=P.setdefault(p[2],{'o':float(p[9]),'a':None,'t':{}})
                if s<33330:e['a']=float(p[3])
                for k in(33360,33600,34200):
                    if s<=k:e['t'][k]=float(p[3])
    R=[(100*(e['a']/e['o']-1),[100*(e['t'].get(k,e['a'])/e['a']-1) for k in(33360,33600,34200)]) for e in P.values() if e['a'] and e['o']]
    for nm,c in(('red',lambda r:r<0),('green',lambda r:r>0)):
        l=[x[1] for x in R if c(x[0])];print(d,nm,'first candle',len(l),'stocks; then average move to 9:16 / 9:20 / 9:30',[round(S.mean(v[i] for v in l),2) for i in range(3)],'went on our way by 9:30:',round(100*sum((v[2]<0)==(nm=='red') and v[2]!=0 for v in l)/len(l)),'%')
    print('   all stocks up 9:15:30->9:30:',round(100*sum(x[1][2]>0 for x in R)/len(R)),'%')
    for x in T:
        x['nb']=sum(int(Q[x['opt']][i]) for i in(20,23,26,29,32));x['d']=d;A.append(x)
for t in('PE','CE'):
    l=[x for x in A if x['side']==t];print(t,len(l),'stock went our way while in trade:',sum(x['stockMove']>0 for x in l),'avg stock move',round(S.mean(x['stockMove'] for x in l),2),'why',{w:sum(x['why']==w for x in l) for w in('+10%','stop','09:30')},'median stop',S.median(x['stopPct'] for x in l),'median gap',S.median(x['gap'] for x in l),'median buyers',S.median(x['nb'] for x in l),'groups',{g:sum(x['group']==g for x in l) for g in('G1','G2','G3','G4','G5')})
    for lo,hi in((0,7),(7,99)):
        m=[x for x in l if lo<=x['nb']<hi];print('   buyers',lo,hi,len(m),sum(x['net']>0 for x in m),sum(x['net'] for x in m),'stock our way',sum(x['stockMove']>0 for x in m),'avg',round(S.mean(x['stockMove'] for x in m),2))
for x in A:
    if x['side']=='PE':print(x['d'],x['opt'],'pct',x['pct'],'buyers',x['nb'],'gap',x['gap'],'stockMove',x['stockMove'],'best',x['best'],x['why'],x['net'],x['group'])
