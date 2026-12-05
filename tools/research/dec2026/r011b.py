import gzip, io, pandas as pd, numpy as np, pickle, glob, warnings; warnings.filterwarnings('ignore')
P=pd.concat(pd.read_pickle(f'r011_{y}.pkl') for y in ['2023','2024','2025','2026']); P=P[P.NEW]
need={}
for r in P.itertuples(): need.setdefault(r.sym,set()).add(r.day)
B={}
for fn in sorted(glob.glob('/mnt/user-data/uploads/live-feed/data/kite/bundle-202[3-6]-*.bin')):
    f=open(fn,'rb')
    while True:
        h=f.readline()
        if not h: break
        n,b=h.decode().rstrip('\n').split('\t'); raw=f.read(int(b))
        if n not in need: continue
        d=pd.read_csv(io.BytesIO(gzip.decompress(raw))); d['day']=d.time.str[:10]; d=d[d.day.isin(need[n])]
        d['m']=d.time.str[11:13].astype(int)*60+d.time.str[14:16].astype(int)
        for day,g in d.groupby('day'): B[(day,n)]=g[['m','open','high','low','close','volume']].to_numpy(float)
pickle.dump(B,open('r011bars.pkl','wb'))
exec(open('sim.py').read().split('rows=[]')[0].replace("B=pickle.load(open('bars.pkl','rb'))","B=pickle.load(open('r011bars.pkl','rb'))").replace("P=pd.read_pickle('picks.pkl')","_P=None").replace("KS=[float(x) for x in sys.argv[1:]] or [0.5]","KS=[0.5]"))
rows=[]
for r in P.itertuples():
    a=B.get((r.day,r.sym))
    if a is None or len(a)<200: continue
    a=a[(a[:,0]>=555)&(a[:,0]<=929)]; stp=0.5*r.atr; cR=COST/stp
    for nm,(rs,re,last) in {'E1 ORB15':(555,570,780),'E2 ORB60':(555,615,780),'E3 new-range 09:30-09:45':(570,585,780)}.items():
        v=orb(a,rs,re,last,stp)
        if v is not None: rows.append(dict(yr=r.yr,day=r.day,sym=r.sym,entry=nm,R=v-cR))
D=pd.DataFrame(rows); D.to_pickle('r011b.pkl')
t=D.pivot_table(index='entry',columns='yr',values='R').round(3); g=D.groupby('entry').R
t['ALL']=g.mean().round(3); t['n']=g.size(); t['t']=g.apply(lambda x:x.mean()/x.std()*np.sqrt(len(x))).round(2); t['win%']=g.apply(lambda x:(x>0).mean()*100).round(0); t['>=1.5R %']=g.apply(lambda x:(x>=1.5).mean()*100).round(0)
print(t.to_string())
for e in t.index: print(e,'PASS' if (t.loc[e,['2023','2024','2025','2026']]>0).all() and t.loc[e,'t']>=3.5 else 'FAIL')
