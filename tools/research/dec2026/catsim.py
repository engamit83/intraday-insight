import pandas as pd, numpy as np, pickle, warnings; warnings.filterwarnings('ignore')
exec(open('sim.py').read().split('rows=[]')[0].replace("P=pd.read_pickle('picks.pkl'); B=pickle.load(open('bars.pkl','rb'));","B=pickle.load(open('top20bars.pkl','rb'));").replace("KS=[float(x) for x in sys.argv[1:]] or [0.5]","KS=[0.5]"))
T=pd.read_pickle('top20cat.pkl'); rows=[]
for r in T.itertuples():
    a=B.get((r.day,r.sym))
    if a is None or len(a)<200: continue
    a=a[(a[:,0]>=555)&(a[:,0]<=929)]; stp=0.5*r.atr; v=orb(a,555,570,780,stp)
    if v is not None: rows.append(dict(day=r.day,sym=r.sym,R=v-COST/stp))
R=pd.DataFrame(rows).merge(T,on=['day','sym']); R.to_pickle('catsim.pkl')
cats=['results','analyst_meet','press_release','management','orders','acquisition','takeover_sast','vol_clarif','rating','dividend_record']
R['none']=~R[cats].any(axis=1); R['other_only']=R[cats[1:]].any(axis=1)&~R.results
print('ORB15, stop 0.5 ATR, engine top-20 stock-days 2023-26 (R after cost):')
for c in cats+['other_only','none']:
    x=R[R[c]==True]; 
    if len(x)<30: print(f'  {c:16} n {len(x)}'); continue
    print(f'  {c:16} n {len(x):5} R {x.R.mean():+.3f} t {x.R.mean()/x.R.std()*np.sqrt(len(x)):+.1f} | by yr '+str(x.groupby("yr").R.mean().round(3).to_dict()))
x=R[R.results&~R[cats[1:]].any(axis=1)]; print(f'  results ONLY      n {len(x)} R {x.R.mean():+.3f}')
