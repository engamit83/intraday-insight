import pandas as pd, numpy as np, pickle, warnings; warnings.filterwarnings('ignore')
A=pd.read_pickle('r012_events.pkl'); B=pickle.load(open('r012bars.pkl','rb')); ctrl=pickle.load(open('r012ctrl.pkl','rb')); COST=0.195
def px_at(a,m):
    w=a[a[:,0]<=m]; return w[-1][4] if len(w) else None
def run(a,i0,e,sg,stp):
    R=e*stp/100; stop=e-sg*R; best=0.0
    for m,o,h,l,c,v in a[i0:]:
        if m>=915: return (c-e)*sg/R
        if (sg>0 and l<=stop) or (sg<0 and h>=stop): return (stop-e)*sg/R
        best=max(best,((h-e) if sg>0 else (e-l))/R)
        if best>=1.5:
            ns=e+sg*(best-1)*R
            if (ns-stop)*sg>0: stop=ns
    return (a[-1][4]-e)*sg/R
def reac(a,m0):
    p0=px_at(a,m0-1)
    if p0 is None: return None
    out={}
    for k in (1,5,15,60):
        p=px_at(a,min(m0-1+k,915)); out[f'r{k}']=abs(p/p0-1)*100
    out['rc']=abs(px_at(a,915)/p0-1)*100; return out
rows=[]; rr=[]
for r in A.itertuples():
    a=B.get((r.day,r.sym))
    if a is None or len(a)<200 or r.atr!=r.atr: continue
    a=a[(a[:,0]>=555)&(a[:,0]<=929)]
    x=reac(a,r.m0)
    if x: x.update(cat=r.cat,ev=1); rr.append(x)
    stp=0.5*r.atr; cR=COST/stp
    if r.m0+5>900: continue
    i5=np.searchsorted(a[:,0],r.m0+5)   # first bar after t0+5 close
    p0=px_at(a,r.m0-1); p5=px_at(a,r.m0+4)
    if p0 and p5 and p5!=p0 and i5<len(a):
        rows.append(dict(entry='A1 continuation',yr=r.yr,cat=r.cat,srk=r.srk,R=run(a,i5,p5,1 if p5>p0 else -1,stp)-cR))
    w=a[(a[:,0]>=r.m0)&(a[:,0]<=r.m0+4)]
    if len(w):
        H,L=w[:,2].max(),w[:,3].min()
        for i in range(len(a)):
            m,o,h,l,c,v=a[i]
            if m<r.m0+5: continue
            if m>r.m0+64 or m>900: break
            up,dn=h>H,l<L
            if up and dn: break
            if up or dn:
                sg=1 if up else -1; e=max(o,H) if up else min(o,L); v=run(a,i,e,sg,stp)-cR
                rows.append(dict(entry='A2 range break',yr=r.yr,cat=r.cat,srk=r.srk,R=v))
                if r.srk==r.srk and r.srk<=50: rows.append(dict(entry='A3 range break, engine<=50',yr=r.yr,cat=r.cat,srk=r.srk,R=v))
                break
for d,s,m0 in ctrl:
    a=B.get((d,s))
    if a is None or len(a)<200: continue
    a=a[(a[:,0]>=555)&(a[:,0]<=929)]; x=reac(a,m0)
    if x: x.update(cat='control (same stock, same time, random day)',ev=0); rr.append(x)
RR=pd.DataFrame(rr); print('REACTION SPEED, median |return| from t0:'); print(RR.groupby('cat')[['r1','r5','r15','r60','rc']].median().round(2).to_string()); print(RR.groupby('cat').size().to_dict())
D=pd.DataFrame(rows); D.to_pickle('r012sim.pkl')
t=D.pivot_table(index='entry',columns='yr',values='R').round(3); g=D.groupby('entry').R
t['ALL']=g.mean().round(3); t['n']=g.size(); t['t']=g.apply(lambda x:x.mean()/x.std()*np.sqrt(len(x))).round(2); t['win%']=g.apply(lambda x:(x>0).mean()*100).round(0); t['>=1.5R%']=g.apply(lambda x:(x>=1.5).mean()*100).round(0)
print('\nENTRIES:'); print(t.to_string())
for e in t.index: print(e,'PASS' if (t.loc[e,['2023','2024','2025','2026']]>0).all() and t.loc[e,'t']>=3.5 else 'FAIL')
print('\nby category (A2, report only):'); print(D[D.entry=='A2 range break'].groupby('cat').R.agg(['mean','size']).round(3).to_string())
print('\nby category (A1, report only):'); print(D[D.entry=='A1 continuation'].groupby('cat').R.agg(['mean','size']).round(3).to_string())
