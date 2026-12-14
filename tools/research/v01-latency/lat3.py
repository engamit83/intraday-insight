import pandas as pd,numpy as np,glob
rng=np.random.default_rng(0); out=[]
for f in sorted(glob.glob('/mnt/user-data/uploads/data/candles-*.csv')):
    c=pd.read_csv(f); day=f[-14:-4]
    for sym,x in c.groupby('symbol'):
        if len(x)<300: continue
        x=x.reset_index(drop=True)
        for _ in range(3):
            i=rng.integers(1,len(x)-32)
            p0=x.close[i-1]; mv=x.close[i+30]/p0-1
            if abs(mv)<1e-9: continue
            out.append(dict(move30=mv,done1=(x.close[i+1]/p0-1)/mv,done5=(x.close[i+5]/p0-1)/mv))
B=pd.DataFrame(out)
for nm,X in [('random all',B),('random |30m|>=1%',B[B.move30.abs()>=0.01])]:
    print(nm,len(X),'done +1',round(X.done1.median(),2),'+5',round(X.done5.median(),2))
