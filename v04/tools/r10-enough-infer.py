# AMIT 2 Jan 13:50 "always try to get this numbers and lets infer from the testing": what gap / how many lots were waiting at 09:15:30 in winners and losers.
# Uses the no-gap-limit run inside r10-trades-DAY.json (all stocks, all other rules the same, at least 1 lot both sides). Result per trade as % of money used, so dear and cheap options count the same.
import json,sys,re,statistics as S
T=[]
for f in sys.argv[1:]:
    J=json.load(open(f));A=(J.get('noLimit') or dict((g,x) for g,x in J['byGap'])[100])
    top={x['name'] for k in('losers','gainers') for x in A[k]['top']}
    for x in A['all']:
        if x['status']!='trade':continue
        m=re.search(r'buyers (\d+), sellers (\d+)',x['tried'][-1]);b,s=int(m[1])/x['lot'],int(m[2])/x['lot']
        T.append(dict(d=J['day'],n=x['name'],gap=x['gap'],b=b,s=s,m=min(b,s),net=x['net'],p=100*x['net']/(x['buy']*x['lot']),top=x['name'] in top,stop=x['stopPct']))
def show(t,key,cuts):
    print(t)
    for lo,hi in zip(cuts,cuts[1:]):
        l=[x for x in T if lo<=x[key]<hi]
        if l:
            h=[sum(x['p'] for x in l if x['d']==d)/max(1,sum(x['d']==d for x in l)) for d in sorted({x['d'] for x in T})]
            p=[x['p'] for x in l];se=S.stdev(p)/len(p)**.5 if len(p)>1 else 0
            print(f'  {lo:>4}-{hi:<5} {len(l):3} trades {100*sum(x["net"]>0 for x in l)/len(l):3.0f}% won | avg {S.mean(p):+5.1f}% +-{se:.1f} | net {sum(x["net"] for x in l):+7} | per day',' '.join(f'{v:+.1f}' for v in h))
print(len(T),'trades',sum(x['net'] for x in T))
show('GAP %','gap',[0,1,2,3,4,5,8,12,200]);show('LOTS (smaller side)','m',[1,1.01,2,3,5,999]);show('BUYERS','b',[1,1.01,2,3,5,999]);show('SELLERS','s',[1,1.01,2,3,5,999])
K=T
for g in((0,2),(2,5),(5,200)):
    T=[x for x in K if g[0]<=x['gap']<g[1]];show(f'LOTS when gap {g}','m',[1,2,3,999])
