import pandas as pd, numpy as np
D=pd.read_pickle('feat_all.pkl'); days=sorted(D.day.unique()); A=days[:len(days)//2]
def show(feat,tgt='f30',q=10):
    x=D.dropna(subset=[feat,tgt]).copy()
    x['b']=x.groupby('day')[feat].transform(lambda s: pd.qcut(s.rank(method='first'),q,labels=False))
    x['h']=np.where(x.day.isin(A),'A','B')
    t=x.groupby(['b','h'])[tgt].mean().unstack().round(3)
    t['daysUp%']=x.groupby(['b','day'])[tgt].mean().groupby('b').apply(lambda s:round(100*(s>0).mean()))
    print(f'\n== {feat} -> {tgt} (mean %, cost 0.15)'); print(t.to_string())
for f in ['ret5','ret15','retopen','of5','of15','topimb','bookimb','rvol5']: show(f)
