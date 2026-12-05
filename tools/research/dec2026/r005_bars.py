import gzip, io, pandas as pd, numpy as np, glob, pickle
P=pd.read_pickle('picks.pkl'); need={}
for r in P.itertuples(): need.setdefault(r.sym,set()).add(r.day)
B={}
for fn in sorted(glob.glob('/mnt/user-data/uploads/live-feed/data/kite/bundle-202[3-6]-*.bin')):
    f=open(fn,'rb')
    while True:
        h=f.readline()
        if not h: break
        n,b=h.decode().rstrip('\n').split('\t'); raw=f.read(int(b))
        if n not in need: continue
        d=pd.read_csv(io.BytesIO(gzip.decompress(raw))); d['day']=d.time.str[:10]
        d=d[d.day.isin(need[n])]
        d['m']=d.time.str[11:13].astype(int)*60+d.time.str[14:16].astype(int)
        for day,g in d.groupby('day'): B[(day,n)]=g[['m','open','high','low','close','volume']].to_numpy(float)
pickle.dump(B,open('bars.pkl','wb')); print(len(B))
