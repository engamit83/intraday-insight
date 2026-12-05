import gzip, io, pandas as pd, numpy as np, pickle, glob, re, warnings; warnings.filterwarnings('ignore')
N=pd.read_csv('/mnt/user-data/uploads/live-feed/data/history-news/news-compact.csv',dtype=str)
A0=pd.read_pickle('allscores.pkl'); days=pd.Series(sorted(A0.day.unique())); dd=pd.to_datetime(days)
A=N[N.kind=='announcements'].copy(); A['d']=pd.to_datetime(A.date,format='%d-%b-%Y',errors='coerce'); A=A.dropna(subset=['d'])
after=A.time.fillna('00:00').str[:5]>='09:15'
i=np.where(after,np.searchsorted(dd.values,A.d.values,side='right'),np.searchsorted(dd.values,A.d.values,side='left')); A['day']=days.values[np.clip(i,0,len(days)-1)]
t=A.text.str.lower()
CAT={'results':'financial result|outcome of board|results','analyst_meet':'analyst|investor meet|con. call','press_release':'press release|investor presentation',
 'management':'change in management|resignation|appointment|change in director|cessation','orders':'bagging|orders/contracts','acquisition':'acquisition|amalgamation|merger|scheme of arrangement',
 'takeover_sast':'takeover','vol_clarif':'spurt in volume|price movement','rating':'credit rating','dividend_record':'dividend|record date'}
for c,p in CAT.items(): A[c]=t.str.contains(p)
C=A.groupby(['day','symbol'])[list(CAT)].max().reset_index().rename(columns={'symbol':'sym'})
B0=N[N.kind=='board'].copy(); B0['d']=pd.to_datetime(B0.date,format='%d-%b-%Y',errors='coerce'); B0=B0[B0.text.str.contains('Result',case=False,na=False)].dropna(subset=['d'])
for nm,side in (('bm_on','left'),('bm_after','right')):
    j=np.clip(np.searchsorted(dd.values,B0.d.values,side=side),0,len(days)-1); x=pd.DataFrame({'day':days.values[j],'sym':B0.symbol.values,nm:True}).drop_duplicates(['day','sym']); C=C.merge(x,on=['day','sym'],how='outer')
C=C.fillna(False); C['results']=C.results|C.bm_on|C.bm_after
T=A0[A0.srk<=20].merge(C,on=['day','sym'],how='left').fillna(False); T.to_pickle('top20cat.pkl')
need={}
for r in T.itertuples(): need.setdefault(r.sym,set()).add(r.day)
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
pickle.dump(B,open('top20bars.pkl','wb')); print(len(T),len(B))
