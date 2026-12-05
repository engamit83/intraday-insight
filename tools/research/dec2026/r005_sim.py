import pandas as pd, numpy as np, pickle, sys
P=pd.read_pickle('picks.pkl'); B=pickle.load(open('bars.pkl','rb')); COST=0.195
KS=[float(x) for x in sys.argv[1:]] or [0.5]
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
def orb(a,rs,re,last,stp):
    rg=a[(a[:,0]>=rs)&(a[:,0]<re)]
    if len(rg)==0: return None
    H,L=rg[:,2].max(),rg[:,3].min()
    for i,(m,o,h,l,c,v) in enumerate(a):
        if m<re or m>last: continue
        up=h>H; dn=l<L
        if up and dn: return None
        if up: return run(a,i,max(o,H),1,stp) if True else None
        if dn: return run(a,i,min(o,L),-1,stp)
    return None
def idx(a,m): 
    w=np.where(a[:,0]>=m)[0]; return w[0] if len(w) else None
rows=[]
for k in KS:
  for r in P.itertuples():
    a=B.get((r.day,r.sym))
    if a is None or len(a)<200: continue
    a=a[(a[:,0]>=555)&(a[:,0]<=929)]
    stp=k*r.atr; cR=COST/stp; res={}
    i30=idx(a,570)
    if i30 is None: continue
    c930=a[i30-1][4]; s15=np.sign(r.r15) or 1
    res['ORB15 either side']=orb(a,555,570,780,stp)
    res['ORB60 delayed (10:15)']=orb(a,555,615,780,stp)
    res['ORB5 like live (09:20-10:15)']=orb(a,555,560,615,stp)
    res['FADE first 15 min']=run(a,i30,c930,-s15,stp)
    res['FOLLOW first 15 min']=run(a,i30,c930,s15,stp)
    res['MODEL side 09:30']=run(a,i30,c930,np.sign(r.dirp) or 1,stp)
    # first pullback to VWAP in the 15-min direction
    pv=np.cumsum(a[:,4]*a[:,5])/np.maximum(np.cumsum(a[:,5]),1); pb=None
    for i in range(i30,len(a)):
        if a[i][0]>780: break
        if (s15>0 and a[i][3]<=pv[i-1]) or (s15<0 and a[i][2]>=pv[i-1]): pb=run(a,i+1,pv[i-1],s15,stp) if i+1<len(a) else None; break
    res['PULLBACK to VWAP']=pb
    for name,v in res.items():
        if v is not None: rows.append(dict(k=k,yr=r.yr,day=r.day,sym=r.sym,entry=name,R=v-cR,Rg=v,stp=stp))
D=pd.DataFrame(rows); D.to_pickle('sim.pkl')
for k in KS:
    d=D[D.k==k]; print(f'\n=== stop = {k} x ATR20 (median stop {d.stp.median():.2f}%, cost {COST/d.stp.median():.2f}R) - R per trade after cost, by test year')
    t=d.pivot_table(index='entry',columns='yr',values='R',aggfunc='mean').round(3)
    t['ALL']=d.groupby('entry').R.mean().round(3); t['n']=d.groupby('entry').size(); t['win%']=(d.groupby('entry').R.apply(lambda x:(x>0).mean())*100).round(0)
    dd=d.groupby(['entry','day']).R.sum().groupby('entry'); t['days+%']=(dd.apply(lambda x:(x>0).mean())*100).round(0)
    t['t']=d.groupby('entry').R.apply(lambda x:x.mean()/x.std()*np.sqrt(len(x))).round(1)
    print(t.sort_values('ALL',ascending=False).to_string())
