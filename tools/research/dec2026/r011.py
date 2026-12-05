import pandas as pd, numpy as np, warnings; warnings.filterwarnings('ignore')
from sklearn.ensemble import HistGradientBoostingRegressor as HR
S=pd.read_pickle('S2.pkl').reset_index(drop=True)
S['f15']=(S.c1515/S.o-1)*100; S['ev']=((S.bm_today+S.bm_yday+S.ann_res)>0)
S['g20']=S.groupby('day').r5.transform('mean'); S['rs5']=S.r5-S.g20; S['rk_rv5']=S.groupby('day').rv5.rank(pct=True)
PRE=['gap','gap_atr','rsgap','mktgap','p1','p5','p20','atr','prng1','hi20d','lo20d','to20','rvday1','gap_NIFTY','p1_NIFTY','p5_NIFTY','gap_INDIAVIX','dow']
T30=PRE+['r5','rv5','rk_rv5','rs5','g20','r15','rng15','loc15','vwd','to15','rv15','rk_rv15','br15','mkt15','rs15','r15_atr','rng15_atr','r15_NIFTY','r15_NIFTYMIDCAP150']
S['ay']=S.fwd.abs()
rows=[]
for yr in ['2023','2024','2025','2026']:
    tr=S[S.yr<yr]; te=S[S.yr==yr].copy()
    te['s915']=HR(max_iter=250,learning_rate=0.05,max_leaf_nodes=31,min_samples_leaf=300,random_state=0).fit(tr[PRE],tr.f15.abs().clip(0,10)).predict(te[PRE])
    te['s930']=HR(max_iter=250,learning_rate=0.05,max_leaf_nodes=31,min_samples_leaf=300,random_state=0).fit(tr[T30],tr.ay.clip(0,10)).predict(te[T30])
    te['r915']=te.groupby('day').s915.rank(ascending=False); te['r930']=te.groupby('day').s930.rank(ascending=False)
    te['A915']=te.r915<=20; te['NEW']=(te.r930<=20)&~te.A915; te['ALPHA1']=te.A915&te.ev
    te['true']=te.groupby('day').ay.rank(ascending=False); T=te[te.true<=5]
    N=te.groupby('day').size().mean(); nnew=te.groupby('day').NEW.sum().mean()
    rnd=nnew/N*100
    r=dict(yr=yr,N=round(N),new_names_per_day=round(nnew,1),cap_A915=T.A915.mean()*100,cap_NEW=T.NEW.mean()*100,random_NEW=rnd,ratio_NEW=T.NEW.mean()*100/rnd,
           cap_combined=(T.A915|T.NEW).mean()*100,gain_pp=(T.A915|T.NEW).mean()*100-T.A915.mean()*100,cap_ALPHA1=T.ALPHA1.mean()*100,
           overlap_ALPHA1_NEW=(T.ALPHA1&T.NEW).mean()*100,cap_ALPHA1_or_NEW=(T.ALPHA1|T.NEW).mean()*100,move_NEW=te[te.NEW].ay.mean(),move_all=te.ay.mean())
    rows.append(r); te[['day','sym','yr','r915','r930','NEW','ALPHA1','ay','fwd','atr','r15']].to_pickle(f'r011_{yr}.pkl')
R=pd.DataFrame(rows).set_index('yr'); print(R.round(2).T.to_string())
print('\nP1 (NEW >= 3x random every year):',bool((R.ratio_NEW>=3).all()),' P2 (combined >= +5pp every year):',bool((R.gain_pp>=5).all()))
