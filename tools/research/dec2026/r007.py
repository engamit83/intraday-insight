import pandas as pd, numpy as np, pickle
V=pd.read_pickle('evsim.pkl'); A=pd.read_pickle('allscores.pkl')[['day','sym','srk']]; V=V.merge(A,on=['day','sym'])
X=V[(V.k==0.5)&(V.entry=='ORB15')&(V.srk<=20)].copy()   # Alpha #1 (Tier 1, rank<=20)
X['mon']=X.day.str[:7]
S=pd.read_pickle('S.pkl'); nif=S.drop_duplicates('day').set_index('day')[['p20']]  # placeholder
F=pd.concat(pd.read_pickle(f'feat-{y}.pkl') for y in range(2022,2027)); N=F[F.sym=='NIFTY'].set_index('day').sort_index()
N['ret20']=(N.close/N.close.shift(20)-1)*100
reg=N.ret20.reindex(sorted(X.day.unique()))
X['regime']=X.day.map(lambda d: 'bull (Nifty 20d > +3%)' if reg[d]>3 else ('bear (Nifty 20d < -3%)' if reg[d]<-3 else 'sideways'))
X['niftyday']=X.day.map(N.dmove)
X['daytype']=pd.cut(X.niftyday,[-99,-0.75,-0.25,0.25,0.75,99],labels=['Nifty down >0.75%','down 0.25-0.75','flat','up 0.25-0.75','up >0.75%'])
def st(g): d=g.groupby('day').R.sum(); return pd.Series(dict(n=len(g),R=g.R.mean(),win=(g.R>0).mean()*100,Rs=g.R.sum()*1000,days=d.size,daysplus=(d>0).mean()*100))
print('BY YEAR'); print(X.groupby('yr').apply(st).round(2).to_string())
M=X.groupby('mon').apply(st); print('\nBY MONTH'); print(M.round(2).to_string())
print('\nmonths positive %d of %d; best %s %.0f; worst %s %.0f'%((M.Rs>0).sum(),len(M),M.Rs.idxmax(),M.Rs.max(),M.Rs.idxmin(),M.Rs.min()))
print('\nBY REGIME'); print(X.groupby('regime').apply(st).round(2).to_string())
print('\nBY NIFTY DAY TYPE'); print(X.groupby('daytype').apply(st).round(2).to_string())
D=X.groupby('day').R.sum().sort_index()
def streak(s,pos):
    b=c=0
    for v in s: c=c+1 if (v>0)==pos else 0; b=max(b,c)
    return b
T=X.sort_values(['day']).R
print('\nstreaks: trades losing %d, winning %d | trade-days losing %d, winning %d'%(streak(T,False),streak(T,True),streak(D,False),streak(D,True)))
eq=D.cumsum()*1000; dd=(eq-eq.cummax()).min(); print('max drawdown Rs %.0f (at Rs1,000/R); total Rs %.0f'%(dd,eq.iloc[-1]))
# capacity: turnover of the stocks, minute volume around entry
X.to_pickle('alpha1_trades.pkl')
S2=S.set_index(['day','sym'])
cap=S2.loc[list(zip(X.day,X.sym)),['to20','to15','c930']].reset_index()
print('\nCAPACITY: 20-day avg daily turnover median Rs %.0f cr (p10 %.0f, p90 %.0f); first-15-min turnover median Rs %.1f cr (p10 %.1f)'%(cap.to20.median(),cap.to20.quantile(.1),cap.to20.quantile(.9),cap.to15.median(),cap.to15.quantile(.1)))
cap.to_pickle('alpha1_cap.pkl')
