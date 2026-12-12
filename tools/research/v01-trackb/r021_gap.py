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

# ================= R-021 OPPORTUNITY ENGINE GAP ANALYSIS (descriptive mapping, no pass mark, no entries) =================
CAT={'results':'financial result|outcome of board|results','analyst_meet':'analyst|investor meet|con. call','press_release':'press release|investor presentation',
 'management':'change in management|resignation|appointment|change in director|cessation','orders':'bagging|orders/contracts','acquisition':'acquisition|amalgamation|merger|scheme of arrangement',
 'takeover_sast':'takeover','vol_clarif':'spurt in volume|price movement','rating':'credit rating','dividend_record':'dividend|record date'}
t=An.text.str.lower()
for c,p in CAT.items(): An[c]=t.str.contains(p)
Cc=An.groupby(['day','symbol'])[list(CAT)].max().reset_index().rename(columns={'symbol':'sym'})
T=T.merge(Cc,on=['day','sym'],how='left')
for c in CAT: T[c]=T[c].fillna(False).astype(bool)
T['results']=T.results|T.tier1
T['catalyst']=np.select([T.results,T[[c for c in CAT if c!='results']].any(axis=1)],['results','other announcement'],'none')
T['absm']=T.f15.abs(); T['top5']=T.groupby('day').absm.rank(ascending=False,method='first')<=5
T['dir']=np.where(T.f15>0,'UP','DOWN')
T['liq']=pd.qcut(T.to20.rank(method='first'),5,labels=['L1 low','L2','L3','L4','L5 high'])
nf=A[A.sym=='NIFTY'][['day','o','c1515','gap']].rename(columns={'o':'nO','c1515':'nC','gap':'ngap'}); nf['nmove']=(nf.nC/nf.nO-1)*100
vx=A[A.sym=='INDIAVIX'][['day','o']].rename(columns={'o':'vix'})
T=T.merge(nf[['day','nmove','ngap']],on='day',how='left').merge(vx,on='day',how='left')
T['regime']=np.select([T.nmove>=0.5,T.nmove<=-0.5],['Nifty up >=0.5%','Nifty down <=-0.5%'],'Nifty flat')
T['vixb']=pd.qcut(T.vix.rank(method='first'),3,labels=['VIX low','VIX mid','VIX high'])
T['gapb']=pd.cut(T.gap.abs(),[-1,0.5,1,2,100],labels=['|gap|<0.5','0.5-1','1-2','>2'])
T['sector']=T.sector.fillna('(not in map)')
T['srkb']=pd.cut(T.srk,[0,20,50,100,1000],labels=['top20','21-50','51-100','>100'])
M=T[T.top5].copy(); M['missed']=M.srk>20
out={'n_top5_slots':int(len(M)),'missed_share_overall':float(M.missed.mean()*100),'missed_by_rank_band':M.srkb.value_counts(normalize=True).sort_index().mul(100).round(1).to_dict()}
def tab(col):
    g=M.groupby(col,observed=True); u=T.groupby(col,observed=True).size()/len(T)*100
    r=pd.DataFrame({'slots':g.size(),'miss_rate%':g.missed.mean()*100,'share_of_missed%':M[M.missed].groupby(col,observed=True).size()/M.missed.sum()*100,'share_of_universe%':u})
    r['overrep_in_missed']=r['share_of_missed%']/r['share_of_universe%']
    return r.round(2).sort_values('slots',ascending=False)
R={}
for col in ['dir','catalyst','liq','regime','vixb','gapb','sector','yr']:
    R[col]=tab(col); print('\n== by',col); print(R[col].head(25).to_string())
# what the missed movers look like vs captured (medians)
feats=['gap','p1','p5','p20','atr','prng1','rvday1','to20','r15','rng15','rv15']
cmp=M.groupby('missed')[feats].median().T.round(3); cmp.columns=['captured(top20)','missed(>20)']
pct=T[feats].rank(pct=True); T2=pd.concat([T[['day','sym']],pct.add_suffix('_pct')],axis=1)
Mp=M.merge(T2,on=['day','sym']); cmpp=Mp.groupby('missed')[[f+'_pct' for f in feats]].median().T.mul(100).round(0); cmpp.columns=['captured pct','missed pct']
print('\n== medians (raw)'); print(cmp.to_string()); print('\n== medians (percentile within all stock-days)'); print(cmpp.to_string())
# move timing: share of the 09:15->15:15 move already done by 09:30
M['early']=np.where(M.f15!=0,((M.c930/M.o-1)*100)/M.f15,np.nan)
print('\n== share of the day move done by 09:30 (median):',M.groupby('missed').early.median().round(2).to_dict())
print(json.dumps(out,indent=1))
import pickle; pickle.dump({'out':out,'tabs':{k:v.reset_index().to_dict('records') for k,v in R.items()},'cmp':cmp.reset_index().to_dict('records'),'cmpp':cmpp.reset_index().to_dict('records')},open('r021.pkl','wb'))
