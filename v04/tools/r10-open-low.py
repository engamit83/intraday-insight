# Rajesh P47:55-48:15 and P51:54: the good option has OPEN = LOW (almost the same) in its first candle. Does it separate winners from losers? Known at 09:15:30.
import json,gzip,csv,sys
U='/mnt/user-data/uploads/intraday-insight/v04/data/live/';P=sys.argv[1];rows=[]
for d in sys.argv[2:]:
    R=json.load(open(f'{P}/r10-trades-{d}.json'))['res'];top={x['name'] for k in('losers','gainers') for x in R[k]['top']};W={x['opt']:x for x in R['all'] if x['status']=='trade'};O={}
    for r in csv.reader(gzip.open(U+f'{d}/ticks-{d}.csv.gz','rt')):
        if r[2] in W and r[17] and (int(r[17])+19800)%86400<33330 and float(r[9])>0:O[r[2]]=float(r[9])
    for o,x in W.items():rows.append((100*(O[o]-x['lo'])/O[o],x['net'],x['name'] in top,d[8:],x['name'],x.get('group'),x['stopPct']))
for t in(1,0):
    print('5+5' if t else 'all')
    for lo,hi in((-1,.2),(-1,1),(-1,2),(-1,5),(5,1e9),(-1,1e9)):
        l=[r for r in rows if lo<r[0]<=hi and (r[2] or not t)];print(f'  low is {max(lo,0)}-{hi if hi<1e9 else "any"}% under the open: {len(l)} trades, {sum(r[1]>0 for r in l)} wins, {sum(r[1] for r in l)}')
print([(r[4],r[3],round(r[0],1),r[1]) for r in rows if r[2]])
