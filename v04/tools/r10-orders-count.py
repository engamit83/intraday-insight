# AMIT 2 Jan 13:54: real NUMBERS of buyers and sellers, not lots. For the 103 no-gap-limit trades: orders waiting (each order = about one buyer/seller) at 09:15:30, best price and all 5 prices.
import json,gzip,sys,statistics as S
U='/mnt/user-data/uploads/intraday-insight/v04/data/live';R=[]
for f in sys.argv[1:]:
    J=json.load(open(f));d=J['day'];W={x['opt']:x for x in (J.get('noLimit') or dict((g,y) for g,y in J['byGap'])[100])['all'] if x['status']=='trade'};Q={}
    with gzip.open(f'{U}/{d}/ticks-{d}.csv.gz','rt') as h:
        H=next(h).strip().split(',');I={c:i for i,c in enumerate(H)}
        for l in h:
            p=l.rstrip('\n').split(',')
            if p[2] in W and p[17] and (int(p[17])+19800)%86400<33330:Q[p[2]]=p
    for o,x in W.items():
        v=lambda c:float(Q[o][I[c]] or 0)
        R.append(dict(d=d,n=x['name'],o=o,lot=x['lot'],net=x['net'],bq=v('b1q'),aq=v('a1q'),b1=v('b1n'),s1=v('a1n'),b5=sum(v(f'b{i}n') for i in range(1,6)),s5=sum(v(f'a{i}n') for i in range(1,6)),qb=sum(v(f'b{i}q') for i in range(1,6)),qs=sum(v(f'a{i}q') for i in range(1,6)),tb=v('tot_buy'),ts=v('tot_sell')))
def t(k,c):
    print(k)
    for a,b in zip(c,c[1:]):
        l=[r for r in R if a<=r[k]<b]
        if l:print(f'  {a}-{b-1}: {len(l)} trades {sum(r["net"]>0 for r in l)} won {100*sum(r["net"]>0 for r in l)/len(l):.0f}% net {sum(r["net"] for r in l)}')
print(len(R));t('b1',[0,1,2,3,5,99]);t('s1',[0,1,2,3,5,99]);t('b5',[0,5,6,8,11,999]);t('s5',[0,5,6,8,11,999])
for w in(1,0):
    l=[r for r in R if (r['net']>0)==bool(w)];print('won' if w else 'lost',len(l),{k:(round(S.mean(r[k] for r in l),1),S.median(r[k] for r in l)) for k in('b1','s1','b5','s5','bq','aq','qb','qs','tb','ts')})
for n in('POLYCAB','TATASTEEL','CUPID','KEI','BSE','RELIANCE','ITC','DIVISLAB'):
    for r in R:
        if r['n']==n:print(r)
