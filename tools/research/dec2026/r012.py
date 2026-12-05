import gzip, io, pandas as pd, numpy as np, pickle, glob, warnings; warnings.filterwarnings('ignore')
N=pd.read_csv('/mnt/user-data/uploads/live-feed/data/history-news/news-compact.csv',dtype=str)
A=N[N.kind=='announcements'].copy(); A['d']=pd.to_datetime(A.date,format='%d-%b-%Y',errors='coerce').dt.strftime('%Y-%m-%d'); A=A.dropna(subset=['d'])
A=A[(A.d>='2023-01-01')&(A.time>='09:20:00')&(A.time<='14:30:00')]
t=A.text.str.lower()
CAT=[('results','financial result|outcome of board|results'),('press','press release|investor presentation'),('orders','bagging|orders/contracts|order'),
 ('acquisition','acquisition|amalgamation|merger|scheme of arrangement'),('management','change in management|resignation|appointment|change in director|cessation'),('takeover','takeover')]
EXC='share certificate|trading window|newspaper|certificate under sebi|shareholders meeting|record date|book closure|esop|esos|allotment|analyst|investor meet|con. call|credit rating|price movement|spurt in volume|clarification'
A=A[~t.str.contains(EXC)]; t=A.text.str.lower()
A['cat']=None
for c,p in CAT[::-1]: A.loc[t.str.contains(p),'cat']=c
A=A.dropna(subset=['cat'])
S=pd.read_pickle('S.pkl')[['day','sym','to20','atr','yr']]; A=A.rename(columns={'d':'day','symbol':'sym'}).merge(S,on=['day','sym'])
A=A[A.to20>=25].sort_values('time').drop_duplicates(['day','sym'])
sc=pd.read_pickle('allscores.pkl')[['day','sym','srk']]; A=A.merge(sc,on=['day','sym'],how='left')
A['m0']=A.time.str[:2].astype(int)*60+A.time.str[3:5].astype(int)+1
A.to_pickle('r012_events.pkl'); print('events',len(A),A.cat.value_counts().to_dict(),A.yr.value_counts().sort_index().to_dict())
need={}
for r in A.itertuples(): need.setdefault(r.sym,set()).add(r.day)
# controls: same stocks, 5 random other days each event for the reaction-speed baseline
alld=sorted(S.day[S.yr>='2023'].unique()); rng=np.random.default_rng(1); ctrl=[]
for r in A.itertuples():
    for d in rng.choice(alld,3): ctrl.append((d,r.sym,r.m0)); need.setdefault(r.sym,set()).add(d)
B={}
for fn in sorted(glob.glob('/mnt/user-data/uploads/live-feed/data/kite/bundle-202[3-6]-*.bin')):
    f=open(fn,'rb')
    while True:
        h=f.readline()
        if not h: break
        n,b=h.decode().rstrip('\n').split('\t'); raw=f.read(int(b))
        if n not in need: continue
        d=pd.read_csv(io.BytesIO(gzip.decompress(raw))); d['day']=d.time.str[:10]; d=d[d.day.isin(need[n])]
        d['m']=d.time.str[11:13].astype(int)*60+d.time.str[14:16].astype(int)
        for day,g in d.groupby('day'): B[(day,n)]=g[['m','open','high','low','close','volume']].to_numpy(float)
pickle.dump(B,open('r012bars.pkl','wb')); pickle.dump(ctrl,open('r012ctrl.pkl','wb')); print('bars',len(B))
