import pandas as pd, numpy as np
A=pd.concat(pd.read_pickle(f'feat-{y}.pkl') for y in range(2022,2027))
idx=A[A.sym.isin(['NIFTY','NIFTY500','NIFTYMIDCAP150','INDIAVIX','NIFTYBANK'])]
mk=idx.pivot_table(index='day',columns='sym',values=['gap','r15','p1','p5'])
mk.columns=[f'{a}_{b}' for a,b in mk.columns]
S=A[~A.sym.str.startswith('NIFTY')&(A.sym!='INDIAVIX')]
S=S[(S.to20>=25)&S.rv15.notna()&S.atr.notna()].copy()
g=S.groupby('day')
S['br15']=g.r15.transform(lambda x:(x>0).mean()*100); S['mkt15']=g.r15.transform('mean'); S['mktgap']=g.gap.transform('mean')
S['rs15']=S.r15-S.mkt15; S['rsgap']=S.gap-S.mktgap
S['rk_rv15']=g.rv15.rank(pct=True); S['rk_absr15']=g.r15.transform(lambda x:x.abs().rank(pct=True))
S=S.join(mk,on='day')
S['dow']=pd.to_datetime(S.day).dt.dayofweek
S['r15_atr']=S.r15/S.atr; S['rng15_atr']=S.rng15/S.atr; S['gap_atr']=S.gap/S.atr
S['yr']=S.day.str[:4]
# targets: global top/bottom 1% of 09:30->15:15
hi=S.fwd.quantile(.99); lo=S.fwd.quantile(.01); S['W']=S.fwd>=hi; S['L']=S.fwd<=lo
S.to_pickle('S.pkl'); print(S.shape,S.day.nunique(),'top1% >= %.2f%%  bottom1%% <= %.2f%%'%(hi,lo)); print(S.groupby('yr').size())
