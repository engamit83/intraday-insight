import pandas as pd, numpy as np, json, warnings; warnings.filterwarnings('ignore')
S=pd.read_pickle('S2.pkl').reset_index(drop=True); S=S[S.yr>='2023']
A=pd.read_pickle('allscores.pkl')[['day','sym','srk']]; S=S.merge(A,on=['day','sym'])
SEC=json.load(open('sectors.json')); S['sector']=S.sym.map(SEC).fillna('other')
S['f15']=(S.c1515/S.o-1)*100; S['ay']=S.f15.abs(); S['event']=((S.bm_today+S.bm_yday+S.ann_res)>0)
S['alpha1']=S.event&(S.srk<=20)
S['truerk']=S.groupby('day').ay.rank(ascending=False); T=S[S.truerk<=5].copy()
print('A: Alpha #1 signals/yr:',(S[S.alpha1].groupby('yr').size()).to_dict(),' (signal = candidate stock; ORB15 triggers on ~79%)')
print('   days with >=1 Alpha #1 signal: %.0f%% of days'%(S[S.alpha1].day.nunique()/S.day.nunique()*100))
print('\nB: day top-5 movers covered by Alpha #1 list: %.1f%%; by engine top-20 (any): %.1f%%; by event (any rank): %.1f%%'%(T.alpha1.mean()*100,(T.srk<=20).mean()*100,T.event.mean()*100))
T['cv']=np.where(T.alpha1,'Alpha#1',np.where(T.srk<=20,'engine only',np.where(T.event,'event only','NOT covered')))
print(T['cv'].value_counts(normalize=True).round(3).to_dict())
# uncovered top movers profile vs all stocks
U=T[T['cv']=='NOT covered']
F=['gap','r15','rng15','rv15','rvday1','p1','p5','atr','prng1','to20','lo20d','hi20d','br15','rs15']
print('\nC: profile of UNCOVERED top movers (median) vs all stock-days (median) [pctile of the median]:')
for f in F: print(f'   {f:7} uncovered {U[f].median():8.2f}  all {S[f].median():8.2f}  pctile {(S[f]<U[f].median()).mean()*100:3.0f}')
# day-level: profitable situations where alpha absent -- sector co-movement and gap/day-after-big-move share
g=S.groupby(['day','sector']).r15.transform('mean'); S['sec15']=g; U=U.merge(S[['day','sym','sec15']],on=['day','sym'])
print('   uncovered movers whose SECTOR moved the same way >=0.5%% by 09:30: %.0f%%  (all stocks %.0f%%)'%((np.sign(U.sec15)==np.sign(U.f15))[U.sec15.abs()>=0.5].size/len(U)*100,(S.sec15.abs()>=0.5).mean()*100))
print('   uncovered movers with |gap| >= 2%%: %.0f%% (all %.0f%%); after a >=5%% move yesterday: %.0f%% (all %.0f%%)'%((U.gap.abs()>=2).mean()*100,(S.gap.abs()>=2).mean()*100,(U.p1.abs()>=5).mean()*100,(S.p1.abs()>=5).mean()*100))
print('   uncovered by sector share vs universe share:'); a=U.sector.value_counts(normalize=True); b=S.sector.value_counts(normalize=True); print((a/b).sort_values(ascending=False).head(8).round(2).to_dict())
print('   uncovered top movers per year:',U.groupby('yr').size().to_dict(),' direction up %.0f%%'%((U.f15>0).mean()*100))
# regimes: share of top-mover days by Nifty day type where Alpha has no signal
F2=pd.concat(pd.read_pickle(f'feat-{y}.pkl') for y in range(2023,2027)); N=F2[F2.sym=='NIFTY'].set_index('day').dmove
d=S.groupby('day').alpha1.sum(); nod=d[d==0].index
print('\n   days with NO Alpha #1 signal: %d of %d; their Nifty |move| %.2f%% vs days with signal %.2f%%'%(len(nod),len(d),N.reindex(nod).abs().mean(),N.reindex(d[d>0].index).abs().mean()))
