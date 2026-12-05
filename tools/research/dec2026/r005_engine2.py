import pandas as pd, numpy as np, warnings; warnings.filterwarnings('ignore')
from sklearn.ensemble import HistGradientBoostingRegressor as HR
S=pd.read_pickle('S2.pkl').reset_index(drop=True)
S['f15']=(S.c1515/S.o-1)*100; S['ay']=S.f15.abs(); S['event']=((S.bm_today+S.bm_yday+S.ann_res)>0).astype(int)
PRE=['gap','gap_atr','rsgap','mktgap','p1','p5','p20','atr','prng1','hi20d','lo20d','to20','rvday1','gap_NIFTY','p1_NIFTY','p5_NIFTY','gap_INDIAVIX','dow']
EV=['bm_today','bm_yday','ann_res','ann_ord','ann_acq','ann_rat','fo_ban','exdate','n_ann']
S['truerk']=S.groupby('day').ay.rank(ascending=False); top=S[S.truerk<=5]
print('share of the day top-5 movers with a results event (board today/yesterday or results announcement overnight): %.1f%% (all stock-days %.1f%%)'%(top.event.mean()*100,S.event.mean()*100))
print(top.groupby('yr').event.mean().round(3).to_dict())
rows=[]
for yr in ['2023','2024','2025','2026']:
    tr=S[S.yr<yr]; te=S[S.yr==yr].copy()
    for nm,F in [('09:15 engine',PRE),('09:15 engine + events',PRE+EV)]:
        te['sc']=HR(max_iter=250,learning_rate=0.05,max_leaf_nodes=31,min_samples_leaf=300,random_state=0).fit(tr[F],tr.ay.clip(0,10)).predict(te[F])
        te['pr']=te.groupby('day').sc.rank(ascending=False); t5=te[te.truerk<=5]
        for k in (10,20): rows.append(dict(model=nm,yr=yr,k=k,capture=(t5.pr<=k).mean()*100,move=te[te.pr<=k].ay.mean(),evshare=te[te.pr<=k].event.mean()*100))
R=pd.DataFrame(rows); R.to_csv('engine2_capture.csv',index=False)
print(R.pivot_table(index=['model','k'],columns='yr',values='capture').round(1).to_string())
print(R.groupby(['model','k'])[['capture','move','evshare']].mean().round(2).to_string())
