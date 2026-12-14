import pandas as pd,numpy as np,subprocess,io
D=pd.read_pickle('lat2.pkl'); O=pd.read_pickle('lat2-react.pkl')
B=O[(O.move30.abs()>=0.01)&O.day.isin(['2026-11-30','2026-12-04','2026-12-08'])]
M=D[D.mkt].dropna(subset=['sym'])
res=[]
for _,b in B.iterrows():
    r=M[(M.day==b.day)&(M.sym==b.sym)].sort_values('pub').iloc[0]
    out=subprocess.run(f"zcat /mnt/user-data/uploads/data/ticks-{b.day}.csv.gz | grep ',{b.sym},'",shell=True,capture_output=True,text=True).stdout
    t=pd.read_csv(io.StringIO(out),header=None,usecols=[0,1,2],names=['time','sym','price']); t=t[t.sym==b.sym]
    t['ts']=pd.to_datetime(b.day+' '+t.time)
    def px(ts):
        x=t[t.ts<=ts]; return x.price.iloc[-1] if len(x) else np.nan
    p0=px(r.pub-pd.Timedelta(seconds=60)); pe=px(r.pub+pd.Timedelta(minutes=30)); mv=pe/p0-1
    row=dict(day=b.day,sym=b.sym,pub=r.pub.strftime('%H:%M:%S'),seen=r.seen.strftime('%H:%M:%S'),move30=round(mv*100,2))
    for s in [10,30,60,120,300]: row[f'+{s}s']=round((px(r.pub+pd.Timedelta(seconds=s))/p0-1)/mv,2)
    row['at_seen']=round((px(r.seen)/p0-1)/mv,2); res.append(row)
R=pd.DataFrame(res); print(R.to_string()); print(R[[c for c in R.columns if c.startswith('+') or c=='at_seen']].median())
