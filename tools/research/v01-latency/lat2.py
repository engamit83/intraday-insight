import json,glob,re,pandas as pd,numpy as np
rows=[]
for f in sorted(glob.glob('/mnt/user-data/uploads/data/news-live-*.jsonl')):
    day=f[-16:-6]
    for l in open(f):
        try: r=json.loads(l)
        except: continue
        it=r.get('item',{}); link=it.get('link','') or ''
        m=re.search(r'corporate/([A-Z0-9&\-]+)_(\d{2})(\d{2})(\d{4})(\d{2})(\d{2})(\d{2})',link)
        try: pub=pd.to_datetime(it.get('date'),format='%d-%b-%Y %H:%M:%S')
        except: pub=pd.NaT
        rows.append(dict(day=day,kind=r.get('kind'),src=it.get('src'),sym=m[1] if m else None,
            filed=pd.Timestamp(f'{m[4]}-{m[3]}-{m[2]} {m[5]}:{m[6]}:{m[7]}') if m else pd.NaT,
            pub=pub,seen=pd.to_datetime(r.get('seen')),desc=(it.get('desc') or '').lower(),link=link))
D=pd.DataFrame(rows).drop_duplicates('link')
D['f2p']=(D.pub-D.filed).dt.total_seconds(); D['p2s']=(D.seen-D.pub).dt.total_seconds(); D['f2s']=(D.seen-D.filed).dt.total_seconds()
D['mkt']=D.pub.dt.strftime('%H:%M').between('09:15','15:15')&(D.pub.dt.strftime('%Y-%m-%d')==D.day)
D['res']=D.desc.str.contains('financial result')
print('items',len(D),'days',D.day.nunique(),'kinds',D.kind.value_counts().to_dict(),'src',D.src.value_counts().to_dict())
def q(s): s=s.dropna(); return f"n={len(s)} med={s.median():.0f}s p75={s.quantile(.75):.0f} p90={s.quantile(.9):.0f} max={s.max():.0f}"
M=D[D.mkt]
print('MARKET-HOURS items',len(M))
print(' filed->RSS pub :',q(M.f2p)); print(' RSS pub->recorder seen:',q(M.p2s)); print(' filed->seen total:',q(M.f2s))
R=M[M.res]; print('RESULTS in market hours',len(R)); print(' f2p',q(R.f2p)); print(' p2s',q(R.p2s))
# price reaction around pub for market-hour items with candles
C={}
for f in glob.glob('/mnt/user-data/uploads/data/candles-*.csv'):
    c=pd.read_csv(f); C[f[-14:-4]]=c
out=[]
for _,r in M.dropna(subset=['sym','pub','seen']).iterrows():
    c=C.get(r.day)
    if c is None: continue
    x=c[c.symbol==r.sym]
    if len(x)<30: continue
    x=x.set_index('time')
    t0=(r.pub.floor('min')-pd.Timedelta(minutes=1)).strftime('%H:%M')
    if t0 not in x.index: continue
    p0=x.loc[t0,'close']
    def px(t):
        k=t.strftime('%H:%M'); ks=[i for i in x.index if i<=k]; return x.loc[ks[-1],'close'] if ks else np.nan
    pT=px(r.pub+pd.Timedelta(minutes=30)); pS=px(r.seen); p1=px(r.pub+pd.Timedelta(minutes=1)); p5=px(r.pub+pd.Timedelta(minutes=5))
    mv=pT/p0-1
    out.append(dict(sym=r.sym,day=r.day,res=r.res,move30=mv,done_at_seen=(pS/p0-1)/mv if abs(mv)>0 else np.nan,done1=(p1/p0-1)/mv if abs(mv)>0 else np.nan,done5=(p5/p0-1)/mv if abs(mv)>0 else np.nan,p2s=r.p2s))
O=pd.DataFrame(out); O.to_pickle('lat2-react.pkl'); D.to_pickle('lat2.pkl')
print('reaction sample (market-hour items in our candle universe):',len(O))
for nm,X in [('all',O),('big moves |30m|>=1%',O[O.move30.abs()>=0.01]),('results',O[O.res])]:
    if len(X)==0: continue
    print(nm,len(X),'| share of the 30-min move already done at +1 min: med',round(X.done1.median(),2),' +5 min:',round(X.done5.median(),2),' at recorder-seen:',round(X.done_at_seen.median(),2))
