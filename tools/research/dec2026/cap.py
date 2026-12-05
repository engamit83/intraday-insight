import pandas as pd,numpy as np
X=pd.read_pickle('alpha1_trades.pkl').drop(columns=['to20']); C=pd.read_pickle('alpha1_cap.pkl'); S=pd.read_pickle('S.pkl').set_index(['day','sym'])
X=X.merge(C,on=['day','sym']); X['atr']=S.loc[list(zip(X.day,X.sym)),'atr'].values
X['stp']=0.5*X.atr
hs=np.select([X.to20<50,X.to20<100,X.to20<250,X.to20<500],[0.026,0.022,0.018,0.015],0.0125)
print('Alpha #1 trades:',len(X),' median stop %.2f%%'%X.stp.median())
for Q in [5e4,2e5,1e6,5e6]:
    part_min=Q/(X.to15*1e7/15)*100; part_day=Q/(X.to20*1e7)*100
    imp=0.7*(0.6*X.atr)*np.sqrt(Q/(X.to20*1e7)); side=hs+imp; rt=2*side
    stat=0.106 if Q*0.0003<20 else (2*20*1.18+Q*(0.00025+0.00003+2*0.0000307*1.18))/Q*100
    tot=rt+stat+0.04; addR=(tot-0.195)/X.stp
    print(f'Rs {Q:>9,.0f}: {part_min.median():5.2f}% of an opening minute (p90 {part_min.quantile(.9):5.2f}%), {part_day.median():.4f}% of daily turnover | spread+impact per side {side.median():.3f}% | all-in round trip {np.median(tot):.3f}% | edge {X.R.mean()-addR.mean():+.3f}R')
