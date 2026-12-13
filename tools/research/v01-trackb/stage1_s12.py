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

# ---- S12: stock options positioning (S12-STAGE1-SPEC.md, cb18f97) ----
OP=pd.read_csv('opt-compact.csv',dtype={'date':str,'symbol':str})
for c in ['contracts','oi','chg_oi']: OP[c]=pd.to_numeric(OP[c],errors='coerce')
OP=OP.sort_values(['symbol','date']).reset_index(drop=True)
OP['vmed']=OP.groupby('symbol').contracts.transform(lambda s: s.shift(1).rolling(20,min_periods=15).median())  # D-21..D-2 for flag row D-1
base_oi=OP.oi-OP.chg_oi
OP['oichg']=np.where(base_oi>0,OP.chg_oi/base_oi,np.nan)
OP['flag_s12']=(OP.contracts>=3*OP.vmed)&(OP.vmed>0)&(OP.oichg>=0.10)
OP['day']=OP.date.map(dict(zip(days.iloc[:-1],days.iloc[1:])))
X=OP.dropna(subset=['day'])[['day','symbol','flag_s12']].rename(columns={'symbol':'sym'})
T=T.merge(X,on=['day','sym'],how='left'); T['flag_s12']=T.flag_s12.fillna(False).astype(bool)
FO=pd.read_csv('fo-compact.csv',dtype={'date':str,'symbol':str,'near_expiry':str})
for c in ['oi','chg_oi','near_close','near_prev']: FO[c]=pd.to_numeric(FO[c],errors='coerce')
FO=FO.sort_values(['symbol','date']).reset_index(drop=True); pv=FO.groupby('symbol')[['near_close','near_expiry']].shift(1)
m=FO.near_prev.isna()&(pv.near_expiry==FO.near_expiry); FO.loc[m,'near_prev']=pv.near_close[m]
bo=FO.oi-FO.chg_oi; FO['flag_s7']=(np.where(bo>0,FO.chg_oi/bo,np.nan)>=0.10)&((FO.near_close/FO.near_prev-1).abs()>=0.01)
FO['day']=FO.date.map(dict(zip(days.iloc[:-1],days.iloc[1:])))
T=T.merge(FO.dropna(subset=['day'])[['day','symbol','flag_s7']].rename(columns={'symbol':'sym'}),on=['day','sym'],how='left'); T['flag_s7']=T.flag_s7.fillna(False).astype(bool)
tdays=sorted(T.day.unique()); prev=dict(zip(tdays[1:],tdays[:-1])); have=set(OP.date)
cov_days=sum(1 for d in tdays if prev.get(d) in have)
COV={'trading_days':len(tdays),'days_with_D-1_file':cov_days,'pct':cov_days/len(tdays)*100,'opt_rows':len(OP),'opt_flagged_rows':int(OP.flag_s12.sum()),
     'opt_files':int(OP.date.nunique()),'first':OP.date.min(),'last':OP.date.max(),
     'overlap_s12_flags_also_s7_pct':float(T[T.flag_s12].flag_s7.mean()*100) if T.flag_s12.any() else None}
print('COVERAGE',COV)
# ---- target ----
T['absm']=T.f15.abs(); T['top5_915']=T.groupby('day').absm.rank(ascending=False,method='first')<=5
T['absf']=T.fwd.abs(); T['top5_930']=T.groupby('day').absf.rank(ascending=False,method='first')<=5
T['atrq']=T.groupby('day').atr.transform(lambda x: pd.qcut(x.rank(method='first'),5,labels=False)+1)
T['band']=np.where(T.srk<=20,'srk<=20',np.where(T.srk<=50,'srk21-50','srk>50'))
ALL={}
for FL in ['flag_s12']:
    T['flag']=T[FL]; T['top5']=T['top5_930'] if FL=='flag_s10' else T['top5_915']
    def lift(X):
        cov=X.flag.mean(); base=X.top5.mean(); p=X[X.flag].top5.mean() if X.flag.any() else np.nan
        return dict(n=len(X),flagged=int(X.flag.sum()),coverage=cov*100,capture=X[X.top5].flag.mean()*100,lift=p/base if base>0 else np.nan)
    res={'overall':lift(T)}; slots=T[T.top5]
    res['incremental_capture_pp']=(slots.flag&~slots.a1).mean()*100
    res['alpha1_capture']=slots.a1.mean()*100; res['combined_capture']=(slots.flag|slots.a1).mean()*100
    res['overlap_share_of_flagged_on_alpha1']=T[T.flag].a1.mean()*100
    res['years']={y:lift(T[T.yr==y]) for y in ['2023','2024','2025','2026']}
    st={}
    for nm,col in (('bigmove',T.big.map({True:'after>=5%',False:'no big move'})),('atrq',T.atrq.map(lambda q:f'ATR Q{int(q)}')),('band',T.band)):
        for k,X in T.groupby(col.values): st[f'{nm}:{k}']=lift(X)
    res['strata']=st
    c1=res['overall']['lift']>=3; c2=res['incremental_capture_pp']>=2
    c3=all((v['flagged']>=100) and (v['lift']>=1.5) for k,v in st.items() if not (FL=='flag_s3b' and k=='bigmove:after>=5%')); c4=all(v['lift']>=2 for v in res['years'].values())
    res['pass']={'1_lift>=3':bool(c1),'2_incremental>=2pp':bool(c2),'3_strata>=1.5(n>=100)':bool(c3),'4_each_year>=2':bool(c4),'STAGE1':'PASS' if c1 and c2 and c3 and c4 else 'FAIL'}
    res['sample']={'stock_days':len(T),'days':int(T.day.nunique()),'period':[T.day.min(),T.day.max()],'bhav_rows_matched':int(T.flag.notna().sum())}
    ALL[FL]=res
ALL['coverage']=COV; json.dump(ALL,open('stage1-results-s12.json','w'),indent=1,default=float)
for k,r in [(k,v) for k,v in ALL.items() if k!='coverage']: print(k, {kk:round(v,2) for kk,v in r['overall'].items()}, 'incr',round(r['incremental_capture_pp'],2),'overlap',round(r['overlap_share_of_flagged_on_alpha1'],1), {y:round(v['lift'],2) for y,v in r['years'].items()}, 'strata', {kk:(round(v['lift'],2),v['flagged']) for kk,v in r['strata'].items()}, r['pass'])
