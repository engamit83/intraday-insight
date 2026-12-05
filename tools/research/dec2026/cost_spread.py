# per day: spread & depth stats per stock (09:20-10:15 and rest of day) + quote path around each live trade entry/exit
import pandas as pd, numpy as np, sys, os, json
f=sys.argv[1]; day=os.path.basename(f)[6:16]
df=pd.read_csv(f,usecols=['time','symbol','price','day_volume','bid','bid_qty','offer','offer_qty'],dtype={'symbol':'category','price':'f8','day_volume':'f8','bid':'f8','bid_qty':'f8','offer':'f8','offer_qty':'f8'})
df['s']=df.time.str[0:2].astype(np.int32)*3600+df.time.str[3:5].astype(np.int32)*60+df.time.str[6:8].astype(np.int32)
df=df[(df.s>=33300)&(df.s<=54900)]
df=df[~df.symbol.astype(str).str.startswith(('NIFTY','INDIA'))]
q=df[(df.bid>0)&(df.offer>0)&(df.offer>=df.bid)].copy()
q['mid']=(q.bid+q.offer)/2; q['spr']=(q.offer-q.bid)/q.mid*100
q['win']=np.where((q.s>=33600)&(q.s<36900),'AM','PM')
g=q.groupby(['symbol','win'],observed=True)
st=g.agg(spr_med=('spr','median'),spr_mean=('spr','mean'),spr_p90=('spr',lambda x:x.quantile(.9)),px=('mid','median'),bq=('bid_qty','median'),oq=('offer_qty','median'),n=('spr','size')).reset_index()
last=df.groupby('symbol',observed=True).agg(vol=('day_volume','max'),px=('price','median'))
st=st.merge((last.vol*last.px/1e7).rename('to_cr').reset_index(),on='symbol'); st['day']=day
st.to_csv(f'spr-{day}.csv',index=False)
# trades
tf=f'/mnt/user-data/uploads/live-feed/data/sip-trades-{day}.csv'; rows=[]
if os.path.exists(tf):
    T=pd.read_csv(tf)
    for t in T.itertuples():
        s=q[q.symbol==t.symbol].sort_values('s',kind='stable')
        for kind,tm,px in (('in',t.entry_time,t.entry),('out',t.exit_time,t.exit)):
            sec=int(tm[:2])*3600+int(tm[3:5])*60+int(tm[6:8]); buy=(t.dir=='BUY')==(kind=='in')
            a=s[s.s<=sec].tail(1); 
            if a.empty: continue
            a=a.iloc[0]; r=dict(day=day,sym=t.symbol,dir=t.dir,kind=kind,reason=t.reason,qty=t.qty,px=px,mid=a.mid,spr=a.spr,
               topqty=a.offer_qty if buy else a.bid_qty, quote=a.offer if buy else a.bid)
            for lag in (1,2,5):
                b=s[s.s<=sec+lag].tail(1)
                if not b.empty: b=b.iloc[0]; qq=b.offer if buy else b.bid; r[f'adv{lag}']=((qq-r['quote'])/r['quote']*100)*(1 if buy else -1)
            rows.append(r)
pd.DataFrame(rows).to_csv(f'trq-{day}.csv',index=False); print(day,len(q),len(st),len(rows))
