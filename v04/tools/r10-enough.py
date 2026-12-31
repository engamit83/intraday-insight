# find a better "enough buyers and sellers" (Amit 31 Dec 10:42): at 09:15:30 lots waiting on BOTH sides within 5% of each other, all 5 prices. Filter on the same trades = first hint.
import json,gzip,csv,sys
sys.argv=[sys.argv[0]]+sys.argv[1:];src=open(__file__.replace('r10-enough','r10-queue-risk')).read().split("T={a:")[0];exec(src)
rows=[]
for d in sys.argv[2:]:
    R=json.load(open(f'{P}/r10-trades-{d}.json'))['res'];top={x['name'] for k in('losers','gainers') for x in R[k]['top']};W={x['opt']:x for x in R['all'] if x['status']=='trade'};K={o:[] for o in W};Q={}
    for r in csv.DictReader(gzip.open(U+f'{d}/ticks-{d}.csv.gz','rt')):
        if r['symbol'] in K and r['ex_ts']:
            s=(int(r['ex_ts'])+19800)%86400
            if s<33330:Q[r['symbol']]=r
            elif s<=34260:K[r['symbol']].append((s,r))
    for o,x in W.items():
        q=x['lot'];r=Q[o];n=lambda c:[(int(r[f'{c}{i}q'] or 0)/q,float(r[f'{c}{i}p'] or 0)) for i in range(1,6)];A,B=n('a'),n('b');a1,b1=A[0][1],B[0][1]
        g=max(m for m in range(0,21) if m==0 or (fa:=fill(r,'a',q,(m-1)*q)) and (fb:=fill(r,'b',q,(m-1)*q)) and (fa-fb)/fa<=.05) # m-th lot can still be bought and sold within 5%
        tk=K[o];i=next(i for i,(s,z) in enumerate(tk) if float(z['ltp'])>x['hi']);b=fill(tk[i][1],'a',q,q);tg=round(b*1.1,2)
        y=next((t for t in tk[i+1:] if float(t[1]['ltp'])<=x['lo'] or float(t[1]['ltp'])>=tg or t[0]>=34200),tk[-1])[1];z=fill(y,'b',q,q) or float(y['b5p'] or 0) or float(y['ltp'])
        rows.append((g,x['net'],(z-b)*q-cost(b*q,z*q),x['name'] in top,d[8:],x['name']))
for t in(True,False):
    print('5+5' if t else 'all stocks')
    for m in(1,2,3,4,5):
        l=[r for r in rows if r[0]>=m and (r[3] or not t)];print(f'  {m} lots within 5%:',len(l),'trades',sum(r[1]>0 for r in l),'wins normal',sum(r[1] for r in l),'| someone ahead',round(sum(r[2] for r in l)),'| lost by it per trade',round(sum(r[1]-r[2] for r in l)/len(l)) if l else '')
print([(r[5],r[4],r[0]) for r in rows if r[3]])
