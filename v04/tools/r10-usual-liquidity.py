# AMIT 1 Jan 2027 10:11: average buyers/sellers waiting per stock per day, highest and lowest.
# Option = strike nearest to the stock price at 09:15:30, call AND put. Every 10 s from 09:15:30 to 09:30:00 = last quote known then (no future). No quote = 0.
# lots = quantity at the 5 best prices / lot size. best = only the best price. good = share of time with gap<=5% and >=1 lot both sides at the best price (our rule 6).
import pandas as pd,numpy as np,glob,sys
U=sys.argv[1];OUT=sys.argv[2];days=sys.argv[3:]
C=pd.concat([pd.read_csv(f) for f in sorted(glob.glob(U+'/*/contracts-*.csv'))]).query("expiry=='2027-01-25'").drop_duplicates('symbol',keep='last').set_index('symbol')
T=list(range(33330,34201,10));cols=['symbol','ltp','ex_ts']+[f'{s}{i}{k}' for s in'ab' for i in range(1,6) for k in'qpn']
out=[]
for d in days:
    day0=int(pd.Timestamp(d+' 00:00',tz='Asia/Kolkata').timestamp())
    df=pd.concat([c[(c.ex_ts-day0).between(33300,34200)] for c in pd.read_csv(f'{U}/{d}/ticks-{d}.csv.gz',usecols=cols,chunksize=400000)])
    df['s']=df.ex_ts-day0
    names=set(C.name);st=df[df.symbol.isin(names)&(df.s<=33330)].groupby('symbol').ltp.last()
    G={k:v for k,v in df[~df.symbol.isin(names)].groupby('symbol')}
    for n,px in st.items():
        c=C[C.name==n];k=c.strike.iloc[(c.strike-px).abs().argmin()];r=dict(day=d,name=n,price=px,strike=k)
        for t in('CE','PE'):
            o=c[(c.strike==k)&(c.type==t)]
            if o.empty:continue
            sym,lot=o.index[0],o.lot.iloc[0];g=G.get(sym)
            if g is None:x=None;r[t+'_norec']=1;continue
            g=g.reset_index(drop=True);i=np.searchsorted(g.s.cummax().values,T,side='right')-1
            z=g.reindex(i).fillna(0).reset_index(drop=True)
            B=sum(z[f'b{j}q']*(z[f'b{j}p']>0) for j in range(1,6))/lot;A=sum(z[f'a{j}q']*(z[f'a{j}p']>0) for j in range(1,6))/lot
            bn=sum(z[f'b{j}n'] for j in range(1,6));an=sum(z[f'a{j}n'] for j in range(1,6))
            b1,a1=z.b1q/lot,z.a1q/lot;ok=(z.b1p>0)&(z.a1p>0);gap=((z.a1p-z.b1p)/z.a1p.where(z.a1p>0)).where(ok)*100
            r.update({t+'_buy':B.mean(),t+'_sell':A.mean(),t+'_buyers':bn.mean(),t+'_sellers':an.mean(),t+'_b1':b1.mean(),t+'_a1':a1.mean(),t+'_gap':gap.median(),t+'_good':100*(ok&(gap<=5)&(b1>=1)&(a1>=1)).mean()})
        out.append(r)
    print(d,len(df),len(st),flush=True);del df,G
R=pd.DataFrame(out)
for m in('buy','sell','buyers','sellers','b1','a1','gap','good'):R[m]=R[[f'CE_{m}',f'PE_{m}']].mean(axis=1)
R.round(2).to_csv(OUT,index=False)
A=R.groupby('name')[['buy','sell','buyers','sellers','b1','a1','gap','good']].mean();A['days']=R.groupby('name').size()
A['lots']=(A.buy+A.sell)/2;A['weak']=A[['buy','sell']].min(axis=1)
pd.set_option('display.width',200,'display.max_rows',400)
print(R.groupby('day')[['buy','sell','buyers','sellers','gap','good']].mean().round(1))
print(R.filter(like='norec').sum())
S=A.sort_values('good',ascending=False).round(1);print(S.head(25));print(S.tail(25))
print('by lots');S=A.sort_values('weak',ascending=False).round(1);print(S.head(12));print(S.tail(12))
for a in(0,10,25,50,75,90):print('good >',a,(A.good>a).sum())
p=R.pivot(index='name',columns='day',values='good');print(p.corr(method='spearman').round(2));p=R.assign(w=R[['buy','sell']].min(axis=1)).pivot(index='name',columns='day',values='w');print(p.corr(method='spearman').round(2))
