# every losing 10-rule trade in its group + what one fix at a time would do to ALL trades (winners too). Same entries, exits re-run tick by tick.
import json,gzip,csv,collections,sys
U='/mnt/user-data/uploads/intraday-insight/v04/data/live/';P=sys.argv[1]
def cost(b,s):
    e=(b+s)*.0003513;return 40+s*.0015+(40+e)*.18+e+b*.00003
F=collections.OrderedDict([('rule',{}),('G3 stop max 5%',dict(cap=.05)),('G3 stop max 7%',dict(cap=.07)),('G3 stop max 8%',dict(cap=.08)),('G3 stop max 10%',dict(cap=.10)),('G3 stop max 15%',dict(cap=.15)),('G3 skip if stop >10%',dict(skip=10)),('G3 skip if stop >20%',dict(skip=20)),('G2 at +5% stop to buy price',dict(be=1.05)),('G5 sell by 9:20',dict(t=33600)),('G5 sell by 9:25',dict(t=33900)),('G1 gap max 3%',dict(gap=3)),('G1 gap max 2%',dict(gap=2)),('G2 at +7% stop to buy price',dict(be=1.07)),('G4 with the market (most first candles)',dict(mkt=.5)),('G4 with the market 60%',dict(mkt=.6)),('only calls',dict(ce=1))])
tot={k:collections.defaultdict(float) for k in F};ch={k:[0,0] for k in F};G=collections.defaultdict(list);n=0
for d in sys.argv[2:]:
    R=json.load(open(f'{P}/r10-trades-{d}.json'))['res'];five={x['name'] for k in('losers','gainers') for x in R[k]['top']};W={x['opt']:x for x in R['all'] if x['status']=='trade'};K={o:[] for o in W}
    for r in csv.reader(gzip.open(U+f'{d}/ticks-{d}.csv.gz','rt')):
        if r[2] in K and r[17]:
            s=(int(r[17])+19800)%86400
            if 33330<=s<=34260:K[r[2]].append((s,float(r[3]),float(r[19] or 0)))
    red=sum(y['close30']<y['open'] for y in R['all'] if y.get('close30'));gr=sum(y['close30']>y['open'] for y in R['all'] if y.get('close30'));print(d,'first candles red',red,'green',gr)
    for o,x in W.items():
        n+=1;q=x['lot'];b=x['buy'];tk=K[o];i=next(i for i,t in enumerate(tk) if t[1]>x['hi'])
        if x.get('group'):G[x['group']].append((d[8:],x['name'],x['net'],x['stopPct'],x['best'],x['stockMove'],x['gap'],x['name'] in five))
        for k,f in F.items():
            if f.get('skip') and x['stopPct']>f['skip'] or f.get('gap') and x['gap']>f['gap'] or f.get('ce') and x['side']=='PE' or f.get('mkt') and (gr if x['side']=='CE' else red)/(gr+red)<f['mkt']:v=0
            else:
                st=max(x['lo'],b*(1-f['cap'])) if 'cap' in f else x['lo'];y=None
                for t in tk[i+1:]:
                    if t[1]<=st or t[1]>=round(b*1.1,2) or t[0]>=f.get('t',34200):y=t;break
                    if 'be' in f and t[1]>=b*f['be']:st=max(st,b)
                y=y or tk[-1];z=y[2] or y[1];v=(z-b)*q-cost(b*q,z*q)
            if k=='rule':assert abs(v-x['net'])<2,(o,v,x['net'])
            tot[k]['all']+=v;tot[k][d]+=v;tot[k]['trades']+=v!=0;tot[k]['losing']+=v<0
            if x['name'] in five:tot[k]['5+5']+=v
            if v<x['net']-1:ch[k][1]+=1
            if v>x['net']+1:ch[k][0]+=1
for g in sorted(G):
    print(g,len(G[g]),sum(t[2] for t in G[g]))
    for t in sorted(G[g],key=lambda t:t[2]):print('   ',*t[:3],f'stop {t[3]}% best +{t[4]}% stock {t[5]}% gap {t[6]}%','5+5' if t[7] else '')
print(n,'trades')
for k,v in tot.items():print(f'{k:30}',{a:round(b) for a,b in v.items()},'better/worse',ch[k])
