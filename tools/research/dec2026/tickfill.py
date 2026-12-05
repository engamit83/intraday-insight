# ORB15 on every liquid stock: minute-bar simulation vs tick simulation (fills at ask/bid), same rules, stop 1.2% fixed, trail 1R from 1.5R, out 15:15
import pandas as pd, numpy as np, sys, os
STP=1.2
def sim_seq(ts,px,fill_in,fill_out_b,fill_out_s,H,L):
    # ts sec, px trade price; fill arrays same length
    i0=np.searchsorted(ts,34200)  # 09:30
    for i in range(i0,len(ts)):
        if ts[i]>46800: return None
        if px[i]>H: sg=1; e=fill_in[0][i]; break
        if px[i]<L: sg=-1; e=fill_in[1][i]; break
    else: return None
    R=e*STP/100; stop=e-sg*R; best=0
    for j in range(i+1,len(ts)):
        p=px[j]
        if ts[j]>=54900: x=(fill_out_s[j] if sg>0 else fill_out_b[j]); return (x-e)*sg/R
        if (sg>0 and p<=stop) or (sg<0 and p>=stop):
            x=(min(fill_out_s[j],p) if sg>0 else max(fill_out_b[j],p)); return (x-e)*sg/R
        best=max(best,(p-e)*sg/R)
        if best>=1.5:
            ns=e+sg*(best-1)*R
            if (ns-stop)*sg>0: stop=ns
    return (px[-1]-e)*sg/R
out=[]
for f in sys.argv[1:]:
    day=os.path.basename(f)[6:16]
    d=pd.read_csv(f,usecols=['time','symbol','price','day_volume','bid','offer'])
    d=d[~d.symbol.str.startswith(('NIFTY','INDIA'))]
    d['s']=d.time.str[0:2].astype(int)*3600+d.time.str[3:5].astype(int)*60+d.time.str[6:8].astype(int)+d.time.str[9:12].astype(float)/1000
    d=d[(d.s>=33300)&(d.s<=54960)]
    for sym,g in d.groupby('symbol'):
        g=g.sort_values('s'); 
        if g.day_volume.max()*g.price.median()/1e7<25: continue
        ts=g.s.values; px=g.price.values; b=np.where(g.bid>0,g.bid,px); o=np.where(g.offer>0,g.offer,px)
        rg=(ts<34200); 
        if rg.sum()<20: continue
        H=px[rg].max(); L=px[rg].min()
        t=sim_seq(ts,px,(o,b),o,b,H,L)
        # minute version: bars from ticks, fill at the level, stop at stop level
        m=(ts//60).astype(int); bars=pd.DataFrame({'m':m,'p':px}).groupby('m').p.agg(['first','max','min','last']).reset_index()
        bars=bars[(bars.m>=570)&(bars.m<=915)]; mv=None
        for r in bars.itertuples():
            if r.m>780: break
            if r.max>H and r.min<L: break
            if r.max>H or r.min<L:
                sg=1 if r.max>H else -1; e=max(r.first,H) if sg>0 else min(r.first,L); R=e*STP/100; stop=e-sg*R; best=0
                for q in bars[bars.m>r.m].itertuples():
                    if q.m>=915: mv=(q.last-e)*sg/R; break
                    if (sg>0 and q.min<=stop) or (sg<0 and q.max>=stop): mv=(stop-e)*sg/R; break
                    best=max(best,((q.max-e) if sg>0 else (e-q.min))/R)
                    if best>=1.5:
                        ns=e+sg*(best-1)*R
                        if (ns-stop)*sg>0: stop=ns
                else: mv=(bars['last'].iloc[-1]-e)*sg/R
                break
        if t is not None and mv is not None: out.append(dict(day=day,sym=sym,tick=t,minute=mv))
    print(day,len(out),flush=True)
D=pd.DataFrame(out); D.to_csv('tickfill.csv',index=False)
D['diff']=D.tick-D.minute
print('ORB15 trades',len(D),'| minute-bar R %.3f | tick (ask/bid fills) R %.3f | difference %.3fR per trade (median %.3f)'%(D.minute.mean(),D.tick.mean(),D['diff'].mean(),D['diff'].median()))
