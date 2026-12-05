import pandas as pd, numpy as np, pickle, warnings; warnings.filterwarnings('ignore')
exec(open('sim.py').read().split('rows=[]')[0].replace("P=pd.read_pickle('picks.pkl'); B=pickle.load(open('bars.pkl','rb'));","B=pickle.load(open('evbars.pkl','rb'));").replace("KS=[float(x) for x in sys.argv[1:]] or [0.5]","KS=[0.5]"))
X=pd.read_pickle('evpicks.pkl'); P=pd.read_pickle('picks.pkl'); eng=set(zip(P.day,P.sym))
rows=[]
for k in (0.33,0.5,1.0):
  for r in X.itertuples():
    a=B.get((r.day,r.sym))
    if a is None or len(a)<200 or not r.atr==r.atr: continue
    a=a[(a[:,0]>=555)&(a[:,0]<=929)]; stp=k*r.atr; cR=COST/stp
    for nm,(rs,re,last) in {'ORB15':(555,570,780),'ORB5':(555,560,615),'ORB60':(555,615,780)}.items():
        v=orb(a,rs,re,last,stp)
        if v is not None: rows.append(dict(k=k,yr=r.yr,day=r.day,sym=r.sym,entry=nm,R=v-cR,eng=(r.day,r.sym) in eng,typ='board today' if r.bm_today>0 else ('board yday' if r.bm_yday>0 else 'results ann'),rk=r.rk_rv15,to20=r.to20))
D=pd.DataFrame(rows); D.to_pickle('evsim.pkl')
for k in (0.33,0.5,1.0):
    d=D[D.k==k]
    t=d.pivot_table(index='entry',columns='yr',values='R').round(3); g=d.groupby('entry').R
    t['ALL']=g.mean().round(3); t['n']=g.size(); t['t']=g.apply(lambda x:x.mean()/x.std()*np.sqrt(len(x))).round(1)
    print(f'\n== ALL liquid results-event stock-days, stop {k}xATR, R after cost'); print(t.to_string())
d=D[(D.k==0.5)&(D.entry=='ORB15')]
print('\nORB15 0.5ATR by event type:'); print(d.groupby('typ').R.agg(['mean','size']).round(3))
print('in engine top-10 vs not:'); print(d.groupby('eng').R.agg(['mean','size']).round(3))
d['tob']=pd.qcut(d.to20,4); print(d.groupby('tob').R.agg(['mean','size']).round(3))
