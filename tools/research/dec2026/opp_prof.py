import pandas as pd, numpy as np
S=pd.read_pickle('S.pkl')
F=['gap','r5','r15','rng15','loc15','vwd','to15','rv5','rv15','rvday1','p1','p5','p20','atr','prng1','hi20d','lo20d','to20','br15','mkt15','rs15','rsgap','r15_atr','rng15_atr','gap_atr','gap_NIFTY','r15_NIFTY','p5_NIFTY','gap_INDIAVIX']
rows=[]
for f in F:
    a=S[f].median(); w=S.loc[S.W,f].median(); l=S.loc[S.L,f].median()
    # percentile of the winner/loser median within all (how unusual)
    pw=(S[f]<w).mean()*100; pl=(S[f]<l).mean()*100
    rows.append((f,round(a,3),round(w,3),round(l,3),round(pw),round(pl)))
print(pd.DataFrame(rows,columns=['feature','all_med','WIN_med','LOSE_med','WIN_pctile','LOSE_pctile']).to_string(index=False))
print('\nWinners: share by year', S[S.W].groupby('yr').size().to_dict(), ' losers', S[S.L].groupby('yr').size().to_dict())
print('Winners per day: days with >=1 winner %.0f%%; top-10 days hold %.0f%% of winners'%(100*S[S.W].day.nunique()/S.day.nunique(), 100*S[S.W].groupby('day').size().nlargest(10).sum()/S.W.sum()))
