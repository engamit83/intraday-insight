# S2 delivery-shock Stage 1 mapping - implements v01/discovery/S2-STAGE1-SPEC.md (pre-registered 12 Dec, commit 3684e18). Mapping only.
import pandas as pd, numpy as np, json, warnings; warnings.filterwarnings('ignore')
from sklearn.ensemble import HistGradientBoostingRegressor as HR
BH='/mnt/user-data/uploads/data/history-news/bhav-compact.csv'; NW='/mnt/user-data/uploads/data/history-news/news-compact.csv'
# ---- universe (opp_prep.py) ----
A=pd.concat(pd.read_pickle(f'feat-{y}.pkl') for y in range(2022,2027))
idx=A[A.sym.isin(['NIFTY','NIFTY500','NIFTYMIDCAP150','INDIAVIX','NIFTYBANK'])]
mk=idx.pivot_table(index='day',columns='sym',values=['gap','r15','p1','p5']); mk.columns=[f'{a}_{b}' for a,b in mk.columns]
S=A[~A.sym.str.startswith('NIFTY')&(A.sym!='INDIAVIX')]
S=S[(S.to20>=25)&S.rv15.notna()&S.atr.notna()].copy()
g=S.groupby('day'); S['mktgap']=g.gap.transform('mean'); S['rsgap']=S.gap-S.mktgap
S=S.join(mk,on='day'); S['dow']=pd.to_datetime(S.day).dt.dayofweek; S['gap_atr']=S.gap/S.atr; S['yr']=S.day.str[:4]
S['f15']=(S.c1515/S.o-1)*100
# ---- walk-forward 09:15 size engine (r005_scores_all.py, size model only) ----
PRE=['gap','gap_atr','rsgap','mktgap','p1','p5','p20','atr','prng1','hi20d','lo20d','to20','rvday1','gap_NIFTY','p1_NIFTY','p5_NIFTY','gap_INDIAVIX','dow']
for c in PRE:
    if c not in S: S[c]=np.nan
out=[]
for yr in ['2023','2024','2025','2026']:
    tr=S[S.yr<yr]; te=S[S.yr==yr].copy()
    te['size']=HR(max_iter=250,learning_rate=0.05,max_leaf_nodes=31,min_samples_leaf=300,random_state=0).fit(tr[PRE],tr.f15.abs().clip(0,10)).predict(te[PRE])
    te['srk']=te.groupby('day')['size'].rank(ascending=False); out.append(te)
T=pd.concat(out); days=pd.Series(sorted(S.day.unique())); dd=pd.to_datetime(days)
# ---- research Tier 1 results (catalyst.py) ----
N=pd.read_csv(NW,dtype=str)
An=N[N.kind=='announcements'].copy(); An['d']=pd.to_datetime(An.date,format='%d-%b-%Y',errors='coerce'); An=An.dropna(subset=['d'])
after=An.time.fillna('00:00').str[:5]>='09:15'
i=np.where(after,np.searchsorted(dd.values,An.d.values,side='right'),np.searchsorted(dd.values,An.d.values,side='left')); An['day']=days.values[np.clip(i,0,len(days)-1)]
An['res']=An.text.str.lower().str.contains('financial result|outcome of board|results')
C=An[An.res].groupby(['day','symbol']).size().rename('ann').reset_index().rename(columns={'symbol':'sym'})
B0=N[N.kind=='board'].copy(); B0['d']=pd.to_datetime(B0.date,format='%d-%b-%Y',errors='coerce'); B0=B0[B0.text.str.contains('Result',case=False,na=False)].dropna(subset=['d'])
R=[C[['day','sym']]]
for side in ('left','right'):
    j=np.clip(np.searchsorted(dd.values,B0.d.values,side=side),0,len(days)-1); R.append(pd.DataFrame({'day':days.values[j],'sym':B0.symbol.values}))
R=pd.concat(R).drop_duplicates(); R['tier1']=True
T=T.merge(R,on=['day','sym'],how='left'); T['tier1']=T.tier1.fillna(False).astype(bool); T['a1']=T.tier1&(T.srk<=20)
# ---- S2 flag from the NSE daily file ----
B=pd.read_csv(BH,usecols=['date','symbol','close','prev_close','turnover_cr','deliv_pct'])
for c in ['close','prev_close','turnover_cr','deliv_pct']: B[c]=pd.to_numeric(B[c],errors='coerce')
B=B.sort_values(['symbol','date']).reset_index(drop=True)
B['dv']=B.turnover_cr*B.deliv_pct/100
gb=B.groupby('symbol')
ref=lambda s: s.shift(1).rolling(20,min_periods=15).median()   # rows D-21..D-2 relative to the flag row D-1
B['dv_med']=gb.dv.transform(ref); B['dp_med']=gb.deliv_pct.transform(ref)
B['flag']=(B.dv/B.dv_med>=3)&(B.deliv_pct>=B.dp_med)
B['big']=(B.close/B.prev_close-1).abs()>=0.05
cal=pd.Series(sorted(B.date.unique())); nxt=dict(zip(cal.iloc[:-1],cal.iloc[1:]))
B['day']=B.date.map(nxt)   # flag row is D-1 -> applies to the next trading day D
F=B.dropna(subset=['day'])[['day','symbol','flag','big']].rename(columns={'symbol':'sym'})
T=T.merge(F,on=['day','sym'],how='left'); T['flag']=T.flag.fillna(False).astype(bool); T['big']=T.big.fillna(False).astype(bool)
T=T.rename(columns={'flag':'flag_s2'})
# S3: results event on D-1 -> flag on D
prevday=dict(zip(days.iloc[1:],days.iloc[:-1]))
R1=R[['day','sym']].copy(); nd=dict(zip(days.iloc[:-1],days.iloc[1:])); R1['day']=R1.day.map(nd); R1=R1.dropna().drop_duplicates(); R1['flag_s3']=True
T=T.merge(R1,on=['day','sym'],how='left'); T['flag_s3']=T.flag_s3.fillna(False).astype(bool)
# S5: corporate action ex-date D (dividend/split/bonus/rights)
Ac=N[N.kind=='actions'].copy(); Ac=Ac[Ac.text.str.contains('dividend|split|sub-division|bonus|rights',case=False,na=False)]
Ac['d']=pd.to_datetime(Ac.date,format='%d-%b-%Y',errors='coerce'); Ac=Ac.dropna(subset=['d'])
j=np.clip(np.searchsorted(dd.values,Ac.d.values,side='left'),0,len(days)-1)
X5=pd.DataFrame({'day':days.values[j],'sym':Ac.symbol.values}).drop_duplicates(); X5['flag_s5']=True
T=T.merge(X5,on=['day','sym'],how='left'); T['flag_s5']=T.flag_s5.fillna(False).astype(bool)
import json as _j
SEC=_j.load(open('sectors.json')); T['sector']=T.sym.map(SEC)
gs=T[T.sector.notna()].groupby(['day','sector']).r15
T.loc[T.sector.notna(),'secmv']=gs.transform('mean'); T.loc[T.sector.notna(),'secn']=gs.transform('count')
T['flag_s10']=(T.secn>=3)&(T.secmv.abs()>=0.5)&(np.sign(T.r15)==np.sign(T.secmv))&(T.r15.abs()>=T.secmv.abs())
T['flag_s10']=T.flag_s10.fillna(False).astype(bool)
Bq=B[['day','symbol','close','prev_close']].rename(columns={'symbol':'sym'}).dropna(subset=['day'])
Bq['quiet']=(Bq.close/Bq.prev_close-1).abs()<0.05
T=T.merge(Bq[['day','sym','quiet']],on=['day','sym'],how='left')
T['flag_s3b']=T.flag_s3&(T.quiet==True)
# ---- target ----
T['absm']=T.f15.abs(); T['top5_915']=T.groupby('day').absm.rank(ascending=False,method='first')<=5
T['absf']=T.fwd.abs(); T['top5_930']=T.groupby('day').absf.rank(ascending=False,method='first')<=5
T['atrq']=T.groupby('day').atr.transform(lambda x: pd.qcut(x.rank(method='first'),5,labels=False)+1)
T['band']=np.where(T.srk<=20,'srk<=20',np.where(T.srk<=50,'srk21-50','srk>50'))

# ================= R-022 ENGINE BOUNDARY ANALYSIS (descriptive; Copilot R-021) =================
# event type per (day,sym): announcement mapped to D (with the announcement time), board meeting ON D, board meeting on D-1 (reaction day)
An['hm']=An.time.fillna('00:00').str[:5]
ar=An[An.res].copy(); ar['when']=np.where(ar.hm>='15:30','after close (prev day)',np.where(ar.hm>='09:15','during session (prev day)','pre-open same day'))
ev_ann=ar.sort_values('hm').groupby(['day','symbol']).when.first().reset_index().rename(columns={'symbol':'sym'})
jo=np.clip(np.searchsorted(dd.values,B0.d.values,side='left'),0,len(days)-1); on=pd.DataFrame({'day':days.values[jo],'sym':B0.symbol.values,'bm_on':True}).drop_duplicates(['day','sym'])
ja=np.clip(np.searchsorted(dd.values,B0.d.values,side='right'),0,len(days)-1); af=pd.DataFrame({'day':days.values[ja],'sym':B0.symbol.values,'bm_after':True}).drop_duplicates(['day','sym'])
X=T[T.tier1].merge(ev_ann,on=['day','sym'],how='left').merge(on,on=['day','sym'],how='left').merge(af,on=['day','sym'],how='left')
X['bm_on']=X.bm_on.fillna(False).astype(bool); X['bm_after']=X.bm_after.fillna(False).astype(bool)
X['event']=np.select([X.when.notna(),X.bm_on,X.bm_after],['results filed: '+X.when.fillna(''),'board meeting TODAY (results not yet out)','board meeting yesterday, no filing seen'],'other')
X['band']=pd.cut(X.srk,[0,20,50,1000],labels=['rank 1-20','rank 21-50','rank >50'])
X['absm']=X.f15.abs(); T['top5']=T.groupby('day').f15.transform(lambda s: s.abs().rank(ascending=False,method='first'))<=5
X=X.merge(T[['day','sym','top5']],on=['day','sym'],how='left')
pctcols=['atr','to20','gap','prng1','rvday1','p1','p5','p20','rng15','rv15']
P=T[pctcols].rank(pct=True).mul(100).add_suffix('_pct'); P[['day','sym']]=T[['day','sym']]; X=X.merge(P,on=['day','sym'],how='left')
X['absgap_pct']=T.gap.abs().rank(pct=True).mul(100).reindex(X.index) if False else np.nan
ag=T[['day','sym']].copy(); ag['absgap_pct']=T.gap.abs().rank(pct=True).mul(100); X=X.drop(columns='absgap_pct').merge(ag,on=['day','sym'],how='left')
print('results-day stock-days:',len(X)); print(X.band.value_counts().sort_index().to_dict())
g=X.groupby('band',observed=True)
summ=pd.DataFrame({'n':g.size(),'top5_hit%':g.top5.mean()*100,'median |move 09:15-15:15| %':g.absm.median(),'mean |move| %':g.absm.mean()})
print('\n== outcome by band'); print(summ.round(2).to_string())
med=g[[c+'_pct' for c in pctcols]+['absgap_pct']].median().T.round(0); print('\n== pre-open/09:30 feature percentiles (median, within all stock-days)'); print(med.to_string())
print('\n== event type by band (row %)'); print((pd.crosstab(X.event,X.band,normalize='columns')*100).round(1).to_string())
print('\n== band by event type (row %, n)'); ct=pd.crosstab(X.event,X.band); print(pd.concat([(ct.div(ct.sum(1),axis=0)*100).round(1),ct.sum(1).rename('n')],axis=1).to_string())
X['sector']=X.sym.map(_j.load(open('sectors.json')) if '_j' in globals() else json.load(open('sectors.json'))).fillna('(not in map)')
sc=pd.crosstab(X.sector,X.band); sc['n']=sc.sum(1); sc=sc[sc.n>=60]; print('\n== sector (n>=60): share in each band %'); print((sc.iloc[:,:3].div(sc.n,axis=0)*100).round(1).assign(n=sc.n).sort_values('n',ascending=False).to_string())
# top movers only: what separates the results-day TOP-5 movers the engine missed from those it caught
Y=X[X.top5]; print('\n== results-day TOP-5 movers by band:',Y.band.value_counts().sort_index().to_dict())
print(Y.groupby('band',observed=True)[[c+'_pct' for c in ['atr','to20','prng1','rvday1','p5']]+['absgap_pct']].median().T.round(0).to_string())
print('\n== direction of results-day top movers by band (UP %):',Y.groupby('band',observed=True).f15.apply(lambda s:(s>0).mean()*100).round(1).to_dict())
