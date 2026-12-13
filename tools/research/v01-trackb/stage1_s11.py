# S11 FII participant positioning - MARKET LEVEL Stage 1 - implements v01/discovery/S6-S11-STAGE1-SPEC.md (pre-registered 13 Dec ~14:00, commit f2d0416). Mapping only.
import pandas as pd, numpy as np, json
from scipy import stats
A=pd.concat(pd.read_pickle(f'feat-{y}.pkl') for y in range(2022,2027))
N=A[A.sym=='NIFTY'].set_index('day').sort_index()
N['t1']=N.c1515/N.o-1; N['prevret']=N.close.shift(1)/N.close.shift(2)-1; N['ngap']=N.o/N.close.shift(1)-1
S=A[~A.sym.str.startswith('NIFTY')&(A.sym!='INDIAVIX')]; S=S[(S.to20>=25)].copy(); S['f']=S.c1515/S.o-1
G=S.groupby('day').agg(t2=('f',lambda x:(x>0).mean()*100),t3=('f',lambda x:x.abs().mean()*100))
days=pd.Series(sorted(A.day.unique())); nxt=dict(zip(days.iloc[:-1],days.iloc[1:]))
P=pd.read_csv('poi-all.csv',dtype={'date':str}); P=P.sort_values('date')
F=P[P.type=='FII'].set_index('date'); TT=P[P.type=='TOTAL'].set_index('date')
net=(F.fut_idx_long-F.fut_idx_short).astype(float)
Sg=(net-net.shift(1))/TT.fut_idx_long.reindex(net.index).astype(float)   # D-1 vs previous file (D-2)
D=pd.DataFrame({'S':Sg}); D['day']=D.index.map(nxt); D=D.dropna(subset=['day','S']).set_index('day')
D=D.join(N[['t1','prevret','ngap']]).join(G).dropna(subset=['t1'])
D=D[(D.index>='2023-01-01')&(D.index<='2026-11-30')]; D['yr']=D.index.str[:4]
nz=D[(D.S!=0)&(D.t1!=0)]
agree=lambda X: float((np.sign(X.S)==np.sign(X.t1)).mean()*100)
res={'n_days':len(D),'period':[D.index.min(),D.index.max()],'agreement_overall':agree(nz),'agreement_years':{y:agree(nz[nz.yr==y]) for y in ['2023','2024','2025','2026']}}
D['q']=pd.qcut(D.S.rank(method='first'),5,labels=False)+1
top,bot=D[D.q==5],D[D.q==1]; t=stats.ttest_ind(top.t1,bot.t1,equal_var=False)
res['quintile_t1_mean_pct']={int(k):float(v*100) for k,v in D.groupby('q').t1.mean().items()}
res['top_minus_bottom_t1_pct']=float((top.t1.mean()-bot.t1.mean())*100); res['welch_t']=float(t.statistic)
res['cells']={'after_up_day':agree(nz[nz.prevret>0]),'after_down_day':agree(nz[nz.prevret<0]),
 'gap_agrees_with_S':agree(nz[np.sign(nz.ngap)==np.sign(nz.S)]),'gap_disagrees':agree(nz[np.sign(nz.ngap)!=np.sign(nz.S)])}
res['cell_n']={'after_up_day':int((nz.prevret>0).sum()),'after_down_day':int((nz.prevret<0).sum()),'gap_agrees':int((np.sign(nz.ngap)==np.sign(nz.S)).sum()),'gap_disagrees':int((np.sign(nz.ngap)!=np.sign(nz.S)).sum())}
res['t2_top_minus_bottom_pp']=float(top.t2.mean()-bot.t2.mean())
res['t3_quintile_mean_abs_move_pct']={int(k):float(v) for k,v in D.groupby('q').t3.mean().items()}
res['coverage']={'universe_days_2023_2026':int(((days>='2023-01-01')&(days<='2026-11-30')).sum()),'days_with_signal':len(D),'poi_files':int(P.date.nunique()),'first':P.date.min(),'last':P.date.max()}
c1=res['agreement_overall']>=55 and all(v>=53 for v in res['agreement_years'].values())
c2=res['welch_t']>=3.0
c3=all(v>=53 for v in res['cells'].values())
c4=res['t2_top_minus_bottom_pp']>=5 and np.sign(res['t2_top_minus_bottom_pp'])==np.sign(res['top_minus_bottom_t1_pct'])
res['pass']={'1_agreement':bool(c1),'2_quintile_t>=3':bool(c2),'3_confound_cells>=53':bool(c3),'4_breadth>=5pp':bool(c4),'STAGE1':'PASS' if c1 and c2 and c3 and c4 else 'FAIL'}
json.dump(res,open('stage1-results-s11.json','w'),indent=1,default=float); print(json.dumps(res,indent=1,default=float))
