import pandas as pd, numpy as np, json
X=pd.read_pickle('alpha1_trades.pkl'); X['mon']=X.day.str[:7]
SEC=json.load(open('sectors.json')); X['sector']=X.sym.map(SEC).fillna('other')
S=pd.read_pickle('S.pkl'); feat=S.set_index(['day','sym'])
def st(g): return pd.Series(dict(n=len(g),R=round(g.R.mean(),3),Rs=round(g.R.sum()*1000)))
# 1 structural: season dependency
season=X.mon.str[5:].isin(['01','02','04','05','07','08','10','11'])
print('SEASON months (Jan Feb Apr May Jul Aug Oct Nov):',st(X[season]).to_dict(),' off-season:',st(X[~season]).to_dict())
# fat tails: remove best trades
x=X.R.sort_values(ascending=False).values
for k in (0.01,0.05):
    m=int(len(x)*k); print(f'without best {k*100:.0f}% trades ({m}): mean {x[m:].mean():+.3f}R')
print('profit share of top 20 trades: %.0f%%'%(x[:20].sum()/x.sum()*100))
print('median trade R %.2f; trades hitting the trail (>=+1.5R best) share?'%np.median(x))
# exit type proxy: R<=-0.9 stop
print('stop-outs (R<=-0.9): %.0f%%, big wins (R>=1.5): %.0f%%, mean of big wins %.2f'%((X.R<=-0.9).mean()*100,(X.R>=1.5).mean()*100,X[X.R>=1.5].R.mean()))
# sectors
print('\nBY SECTOR (n>=30):'); g=X.groupby('sector').apply(st); print(g[g.n>=30].sort_values('R').to_string())
# volatility regime: INDIAVIX level
F=pd.concat(pd.read_pickle(f'feat-{y}.pkl') for y in range(2022,2027)); V=F[F.sym=='INDIAVIX'].set_index('day').o
X['vix']=X.day.map(V); X['vixb']=pd.qcut(X.vix,4)
print('\nBY INDIA VIX (open) quartile:'); print(X.groupby('vixb').apply(st).to_string())
# same-day concentration
d=X.groupby('day').R.agg(['size','sum']); print('\ndays with >=5 trades: %d days, mean day %.2fR, worst %.2fR'%((d['size']>=5).sum(),d[d['size']>=5]['sum'].mean(),d[d['size']>=5]['sum'].min()))
# side
X.to_pickle('alpha1_x.pkl')
