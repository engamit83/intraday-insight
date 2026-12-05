# B2: train the FROZEN 09:15 Opportunity Engine on all liquid stock-days 2022 - latest, export trees to JSON for the JS shadow.
# Same learner/settings as the walk-forward research (R-004/R-005): HistGradientBoostingRegressor(250, lr 0.05, 31 leaves, min leaf 300), target |09:15->15:15| clipped at 10.
import pandas as pd, numpy as np, json, hashlib, sys
from sklearn.ensemble import HistGradientBoostingRegressor as HR
S=pd.read_pickle(sys.argv[1] if len(sys.argv)>1 else '/home/claude/work/opp/S.pkl').reset_index(drop=True)
PRE=['gap','gap_atr','rsgap','mktgap','p1','p5','p20','atr','prng1','hi20d','lo20d','to20','rvday1','gap_NIFTY','p1_NIFTY','p5_NIFTY','gap_INDIAVIX','dow']
y=((S.c1515/S.o-1)*100).abs().clip(0,10)
m=HR(max_iter=250,learning_rate=0.05,max_leaf_nodes=31,min_samples_leaf=300,random_state=0).fit(S[PRE],y)
trees=[]
for pr in m._predictors:
    n=pr[0].nodes
    trees.append([[int(r['feature_idx']),min(float(r['num_threshold']),1e308),int(r['left']),int(r['right']),int(r['is_leaf']),float(r['value']),int(r['missing_go_to_left'])] for r in n])
out={'name':'opportunity-engine-0915','trained_on':f"{S.day.min()}..{S.day.max()}",'rows':int(len(S)),'features':PRE,'baseline':float(np.ravel(m._baseline_prediction)[0]),'trees':trees,
     'definition':'score = expected |move 09:15->15:15| in %; rank within the day, higher = bigger expected move'}
js=json.dumps(out,separators=(',',':')); open('engine-0915.json','w').write(js)
md5=hashlib.md5(js.encode()).hexdigest(); print('trees',len(trees),'rows',len(S),S.day.min(),S.day.max(),'md5',md5)
# V1 fixture: 1,000 random rows incl. NaNs
rng=np.random.default_rng(7); idx=rng.choice(len(S),1000,replace=False); X=S.loc[idx,PRE].copy()
X.iloc[::50,3]=np.nan  # force some missing values
pd.DataFrame({'pred':m.predict(X)}).join(X.reset_index(drop=True)).to_csv('v1_fixture.csv',index=False)
open('engine-0915.md5','w').write(md5+'\n')
