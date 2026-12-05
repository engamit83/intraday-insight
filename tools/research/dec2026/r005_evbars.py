# all liquid results-event stock-days 2022-26 -> minute bars
import gzip, io, pandas as pd, pickle, glob
S=pd.read_pickle('S2.pkl'); S['event']=((S.bm_today+S.bm_yday+S.ann_res)>0)
X=S[S.event][['day','sym','yr','atr','r15','gap','bm_today','bm_yday','ann_res','to20','rv15','rk_rv15']]; X.to_pickle('evpicks.pkl')
need={}
for r in X.itertuples(): need.setdefault(r.sym,set()).add(r.day)
B={}
for fn in sorted(glob.glob('/mnt/user-data/uploads/live-feed/data/kite/bundle-202*.bin')):
    f=open(fn,'rb')
    while True:
        h=f.readline()
        if not h: break
        n,b=h.decode().rstrip('\n').split('\t'); raw=f.read(int(b))
        if n not in need: continue
        d=pd.read_csv(io.BytesIO(gzip.decompress(raw))); d['day']=d.time.str[:10]; d=d[d.day.isin(need[n])]
        d['m']=d.time.str[11:13].astype(int)*60+d.time.str[14:16].astype(int)
        for day,g in d.groupby('day'): B[(day,n)]=g[['m','open','high','low','close','volume']].to_numpy(float)
pickle.dump(B,open('evbars.pkl','wb')); print(len(X),len(B))
