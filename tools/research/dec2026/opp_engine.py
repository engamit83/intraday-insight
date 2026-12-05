# R-004 Opportunity Engine Audit: walk-forward per year, capture rate at 09:15 / 09:20 / 09:30
import pandas as pd, numpy as np, warnings; warnings.filterwarnings('ignore')
from sklearn.ensemble import HistGradientBoostingRegressor as HR
S=pd.read_pickle('S.pkl').reset_index(drop=True)
S['f15']=(S.c1515/S.o-1)*100; S['f20']=(S.c1515/S.c920-1)*100   # move still capturable after 09:15 / 09:20 / 09:30(fwd)
S['g20']=S.groupby('day').r5.transform('mean'); S['rs5']=S.r5-S.g20; S['rk_rv5']=S.groupby('day').rv5.rank(pct=True)
PRE=['gap','gap_atr','rsgap','mktgap','p1','p5','p20','atr','prng1','hi20d','lo20d','to20','rvday1','gap_NIFTY','p1_NIFTY','p5_NIFTY','gap_INDIAVIX','dow']
T20=PRE+['r5','rv5','rk_rv5','rs5','g20']
T30=T20+['r15','rng15','loc15','vwd','to15','rv15','rk_rv15','br15','mkt15','rs15','r15_atr','rng15_atr','r15_NIFTY','r15_NIFTYMIDCAP150']
SETS={'09:15':(PRE,'f15'),'09:20':(T20,'f20'),'09:30':(T30,'fwd')}
rows=[]; imps={}
for t,(F,y) in SETS.items():
    S['ay']=S[y].abs()
    for yr in ['2023','2024','2025','2026']:
        tr=S[S.yr<yr]; te=S[S.yr==yr].copy()
        m=HR(max_iter=250,learning_rate=0.05,max_leaf_nodes=31,min_samples_leaf=300,random_state=0).fit(tr[F],tr.ay.clip(0,10))
        te['sc']=m.predict(te[F])
        # day's top-5 movers (absolute, from time t to 15:15)
        te['truerk']=te.groupby('day').ay.rank(ascending=False); te['predrk']=te.groupby('day').sc.rank(ascending=False)
        te['atrk']=te.groupby('day').atr.rank(ascending=False)
        te['live']=te[(te.rv5>=3)&(te.to20>=25)].groupby('day').rv5.rank(ascending=False); te['live']=te.live.fillna(99)
        top=te[te.truerk<=5]; N=te.groupby('day').size().mean()
        for k in (10,20,50):
            rows.append(dict(t=t,yr=yr,k=k,capture=(top.predrk<=k).mean()*100,random=k/N*100,avgmove_pick=te[te.predrk<=k].ay.mean(),avgmove_all=te.ay.mean()))
        # simple ATR-only baseline
        rows.append(dict(t=t,yr=yr,k='10 ATR-only',capture=(top.atrk<=10).mean()*100,random=10/N*100,avgmove_pick=te[te.atrk<=10].ay.mean(),avgmove_all=te.ay.mean()))
        if t=='09:20':
            rows.append(dict(t=t,yr=yr,k='LIVE picks (rvol>=3 top10)',capture=(top.live<=10).mean()*100,random=10/N*100,avgmove_pick=te[te.live<=10].ay.mean(),avgmove_all=te.ay.mean()))
        # stability: spearman of each feature with |move| this year
        for f in F: imps.setdefault((t,f),{})[yr]=te[f].corr(te.ay,method='spearman')
R=pd.DataFrame(rows); R.to_csv('engine_capture.csv',index=False)
print(R.pivot_table(index=['t','k'],columns='yr',values='capture',aggfunc='first').round(1).to_string())
print('\nrandom capture for k=10: %.1f%%'%R[R.k==10].random.mean())
print(R.groupby(['t','k'])[['avgmove_pick','avgmove_all']].mean().round(2).to_string())
I=pd.DataFrame(imps).T; I['min']=I.min(axis=1); I['mean']=I[['2023','2024','2025','2026']].mean(axis=1)
print('\nfeature vs |move| rank-corr by year (stability):'); print(I.sort_values('mean',ascending=False).round(3).head(22).to_string())
