# walk-forward 09:15 size score + 09:30 direction score per stock-day (test years 2023-26)
import pandas as pd, numpy as np, warnings; warnings.filterwarnings('ignore')
from sklearn.ensemble import HistGradientBoostingRegressor as HR
S=pd.read_pickle('S.pkl').reset_index(drop=True)
S['f15']=(S.c1515/S.o-1)*100
PRE=['gap','gap_atr','rsgap','mktgap','p1','p5','p20','atr','prng1','hi20d','lo20d','to20','rvday1','gap_NIFTY','p1_NIFTY','p5_NIFTY','gap_INDIAVIX','dow']
T30=PRE+['r5','rv5','r15','rng15','loc15','vwd','to15','rv15','rk_rv15','br15','mkt15','rs15','r15_atr','rng15_atr','r15_NIFTY','r15_NIFTYMIDCAP150']
out=[]
for yr in ['2023','2024','2025','2026']:
    tr=S[S.yr<yr]; te=S[S.yr==yr].copy()
    te['size']=HR(max_iter=250,learning_rate=0.05,max_leaf_nodes=31,min_samples_leaf=300,random_state=0).fit(tr[PRE],tr.f15.abs().clip(0,10)).predict(te[PRE])
    te['dirp']=HR(max_iter=300,learning_rate=0.05,max_leaf_nodes=31,min_samples_leaf=500,random_state=0).fit(tr[T30],tr.fwd.clip(-8,8)).predict(te[T30])
    te['srk']=te.groupby('day')['size'].rank(ascending=False)
    out.append(te[te.srk<=10][['day','sym','yr','srk','size','dirp','atr','o','c930','r15','gap','to20']])
P=pd.concat(out); P.to_pickle('picks.pkl'); print(P.shape, P.groupby('yr').size().to_dict())
