import pandas as pd, numpy as np, glob
S=pd.concat(pd.read_csv(f) for f in glob.glob('spr-*.csv')); T=pd.concat(pd.read_csv(f) for f in glob.glob('trq-*.csv') if open(f).read().strip())
def stat(notional):
    b=np.minimum(20,notional*0.0003); exch=notional*0.0000297; sebi=notional*0.000001
    one=b+exch+sebi; gst=0.18*one*2
    return 2*one+gst+notional*0.00025+notional*0.00003
print('== statutory round trip (Zerodha, 2026 schedule) by order size')
for n in [25000,50000,66667,100000,150000,200000,300000]: c=stat(n); print(f'  Rs {n:>7,}: Rs {c:6.1f} = {c/n*100:.3f}%')
# our live trade sizes
tr=T[T.kind=='in'].copy(); tr['notional']=tr.qty*tr.px
print('\n== our live trade size (53 trades): notional median Rs %.0f, p10 %.0f, p90 %.0f'%(tr.notional.median(),tr.notional.quantile(.1),tr.notional.quantile(.9)))
tr['stat']=stat(tr.notional); print('   statutory: median %.3f%%  mean Rs %.1f/trade (engine assumes 0.106%%)'%((tr.stat/tr.notional*100).median(),tr.stat.mean()))
print('\n== at our live fills: full spread %% (median/mean/p90) by side')
for k in ['in','out']:
    x=T[T.kind==k]; print(f'  {k:3}: spread med {x.spr.median():.3f} mean {x.spr.mean():.3f} p90 {x.spr.quantile(.9):.3f} | top qty >= our qty in {100*(x.topqty>=x.qty).mean():.0f}% | adverse quote move after 1s {x.adv1.mean():+.3f} 2s {x.adv2.mean():+.3f} 5s {x.adv5.mean():+.3f}  (n={len(x)})')
x=T[(T.kind=='out')]
for r,g in x.groupby('reason'): print(f'     exit {r:10} n={len(g):3} spread {g.spr.mean():.3f}  adv1 {g.adv1.mean():+.3f} adv2 {g.adv2.mean():+.3f} adv5 {g.adv5.mean():+.3f}')
# universe: liquid stocks in the morning
A=S[(S.win=='AM')&(S.to_cr>=25)].copy()
A['tob']=pd.cut(A.to_cr,[25,50,100,250,500,1e6],labels=['25-50cr','50-100','100-250','250-500','500+'])
A['pxb']=pd.cut(A.px,[0,100,250,500,1000,2500,1e6],labels=['<100','100-250','250-500','500-1k','1k-2.5k','2.5k+'])
print('\n== liquid stocks 09:20-10:15, full spread % (median of stock-day medians), by day turnover')
print(A.groupby('tob',observed=True).agg(n=('spr_med','size'),med=('spr_med','median'),mean=('spr_mean','mean'),p90=('spr_p90','median')).round(3).to_string())
print('\n== by price')
print(A.groupby('pxb',observed=True).agg(n=('spr_med','size'),med=('spr_med','median'),mean=('spr_mean','mean')).round(3).to_string())
P=S[(S.win=='PM')&(S.to_cr>=25)]; print('\n   AM vs rest of day: AM mean spread %.3f, later %.3f'%(A.spr_mean.mean(),P.spr_mean.mean()))
