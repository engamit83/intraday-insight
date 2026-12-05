# per day -> per stock per minute features from raw ticks (one file per day). Tick-only data.
import pandas as pd, numpy as np, sys, os
f=sys.argv[1]; day=os.path.basename(f)[6:16]
use=['time','symbol','price','day_volume','bid','bid_qty','offer','offer_qty','total_buy_qty','total_sell_qty']
df=pd.read_csv(f, usecols=lambda c:c in use, dtype={'symbol':'category'})
for c in use:
    if c not in df: df[c]=np.nan
df=df[df.symbol.astype(str).str.match(r'^(?!NIFTY|INDIAVIX)')|df.symbol.isin(['NIFTY','NIFTYMIDCAP150'])]
t=df.time.str; df['m']=t[0:2].astype(int)*60+t[3:5].astype(int)
df=df[(df.m>=555)&(df.m<=915)].sort_values(['symbol','time'],kind='stable')
g=df.groupby('symbol',observed=True)
df['pb']=g.bid.shift(); df['po']=g.offer.shift()
df['dv']=g.day_volume.diff().clip(lower=0).fillna(0)
buy=(df.price>=df.po)&df.po.notna(); sell=(df.price<=df.pb)&df.pb.notna()
df['bv']=np.where(buy,df.dv,0.0); df['sv']=np.where(sell,df.dv,0.0)
agg=df.groupby(['symbol','m'],observed=True).agg(px=('price','last'),vol=('dv','sum'),bv=('bv','sum'),sv=('sv','sum'),
     bid=('bid','last'),off=('offer','last'),bq=('bid_qty','last'),oq=('offer_qty','last'),tb=('total_buy_qty','last'),ts=('total_sell_qty','last'),n=('price','size')).reset_index()
agg['day']=day; agg.to_pickle(f'm-{day}.pkl'); print(day,len(df),len(agg))
