# factor entries WITH exits on 1-min OHLC of the tick days; stop counted first if a minute touches stop and target. cost 0.15%.
import pandas as pd, numpy as np, glob, collections
COST=0.15; D=pd.read_pickle('feat_all.pkl'); days=sorted(D.day.unique()); A=set(days[:10]); C={}
for f in sorted(glob.glob('/mnt/user-data/uploads/live-feed/data/candles-2026-1*.csv')):
    day=f[-14:-4]
    if day not in days: continue
    c=pd.read_csv(f); c['m']=c.time.str[:2].astype(int)*60+c.time.str[3:5].astype(int)
    C[day]={s:g.sort_values('m')[['m','open','high','low','close']].to_numpy() for s,g in c.groupby('symbol')}
def sim(day,sym,m,sg,ex,stoppct):
    a=C[day].get(sym)
    if a is None: return None
    e=a[a[:,0]<=m][-1][4]; a=a[a[:,0]>m]; R=e*stoppct/100; stop=e-sg*R; best=0.0
    for mm,o,h,l,c in a:
        if mm>915: return (c-e)*sg/e*100-COST
        fav=((h-e) if sg>0 else (e-l))/R
        if (sg>0 and l<=stop) or (sg<0 and h>=stop): return (stop-e)*sg/e*100-COST
        if ex=='T15' and fav>=1.5: return 1.5*stoppct-COST
        best=max(best,fav)
        if ex=='TRAIL' and best>=1.5: stop=max(stop*sg,(e+sg*(best-1)*R)*sg)*sg
        if ex=='BE':
            if best>=0.5: stop=max(stop*sg,e*sg)*sg
            if best>=1.5: stop=max(stop*sg,(e+sg*(best-1)*R)*sg)*sg
    return (a[-1][4]-e)*sg/e*100-COST
SIG={'ALL-AGREE':(lambda x:(x.retopen>1)&(x.of15>0.3)&(x.br>55)&(x.br15>0)&(x.rvol5>2), lambda x:(x.retopen<-1)&(x.of15<-0.3)&(x.br<45)&(x.br15<0)&(x.rvol5>2)),
 'FLOW+MOVE':(lambda x:(x.of15>0.5)&(x.retopen>0.5), lambda x:(x.of15<-0.5)&(x.retopen<-0.5)),
 'VOL-BURST':(lambda x:(x.rvol5>3)&(x.ret5>0.5), lambda x:(x.rvol5>3)&(x.ret5<-0.5)),
 'BOOK':(lambda x:(x.topimb>0.6)&(x.of5>0.3), lambda x:(x.topimb<-0.6)&(x.of5<-0.3)),
 'WITH-MKT':(lambda x:(x.retopen>0.5)&(x.br>60)&(x.br15>5), lambda x:(x.retopen<-0.5)&(x.br<40)&(x.br15<-5))}
X=D[(D.m>=565)&(D.m<=660)]
for name,(fu,fd) in SIG.items():
    ent=pd.concat([X[fu(X)].assign(sg=1),X[fd(X)].assign(sg=-1)]).sort_values('m').drop_duplicates(['day','sym'])
    for ex in ['TIME30','T15','TRAIL','BE']:
        res=collections.defaultdict(list)
        for r in ent.itertuples():
            v=r.sg*r.f30-COST if ex=='TIME30' else sim(r.day,r.sym,r.m,r.sg,ex,1.0)
            if v is not None: res['A' if r.day in A else 'B'].append(v)
        a,b=res['A'],res['B']; print(f"{name:10} {ex:6} A n={len(a):4} {np.mean(a):+.3f}%  B n={len(b):4} {np.mean(b):+.3f}%  Rs/trade {np.mean(a+b)*1000:+.0f}")
