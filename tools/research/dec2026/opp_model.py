import pandas as pd, numpy as np
from sklearn.ensemble import HistGradientBoostingClassifier as H, HistGradientBoostingRegressor as HR
from sklearn.metrics import roc_auc_score
S=pd.read_pickle('S.pkl').reset_index(drop=True)
F=['gap','r5','r15','rng15','loc15','vwd','to15','rv5','rv15','rvday1','p1','p5','p20','atr','prng1','hi20d','lo20d','to20','br15','mkt15','rs15','rsgap','r15_atr','rng15_atr','gap_atr','gap_NIFTY','r15_NIFTY','p5_NIFTY','p1_NIFTY','gap_INDIAVIX','r15_NIFTYMIDCAP150','dow','rk_rv15','rk_absr15']
tr=S[S.yr<='2024']; te=S[S.yr>='2025'].copy()
BIG=(S.W|S.L)
for name,y in [('BIG move (top1% up or down)',BIG),('WINNER top1% up',S.W),('LOSER top1% down',S.L)]:
    m=H(max_iter=300,learning_rate=0.05,max_leaf_nodes=31,min_samples_leaf=200,random_state=0).fit(tr[F],y[tr.index])
    p=m.predict_proba(te[F])[:,1]; yt=y[te.index]; te['p_'+name[:3]]=p
    q=pd.qcut(pd.Series(p).rank(method='first'),100,labels=False).values
    print(f'{name:28} AUC test {roc_auc_score(yt,p):.3f} | base rate {yt.mean()*100:.2f}% | top1% of scores hit {yt[q==99].mean()*100:.1f}% | top10% hit {yt[q>=90].mean()*100:.1f}%')
# direction regression: predict fwd
r=HR(max_iter=300,learning_rate=0.05,max_leaf_nodes=31,min_samples_leaf=500,random_state=0).fit(tr[F],tr.fwd.clip(-8,8))
te['pf']=r.predict(te[F]); print('fwd regression: test corr %.3f, rank-IC per day %.3f'%(np.corrcoef(te.pf,te.fwd)[0,1], te.groupby('day').apply(lambda d:d.pf.corr(d.fwd,method='spearman')).mean()))
te['dirscore']=te['p_WIN']-te['p_LOS']
COST=0.195
for sc in ['dirscore','pf']:
    res=[]
    for d,g in te.groupby('day'):
        L=g.nlargest(3,sc); Sh=g.nsmallest(3,sc)
        res.append(dict(day=d,yr=d[:4],long=L.fwd.mean()-COST,short=-Sh.fwd.mean()-COST))
    R=pd.DataFrame(res); R['both']=(R.long+R.short)/2
    print(f'\nTop-3 long/short by {sc} (09:30->15:15, after 0.195% cost), % per trade:')
    print(R.groupby('yr')[['long','short','both']].agg(['mean']).round(3).to_string()); print('  days positive (both): %.0f%%, mean %.3f%%, t=%.1f'%((R.both>0).mean()*100,R.both.mean(),R.both.mean()/R.both.std()*np.sqrt(len(R))))
te.to_pickle('te_scored.pkl')
imp=pd.Series(dict(zip(F,np.zeros(len(F)))))
