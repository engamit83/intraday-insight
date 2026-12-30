import gzip,csv,glob,collections
U='/mnt/user-data/uploads/'
for s in ['BAJFINANCE','POWERINDIA']:
    f=glob.glob(U+'**/2026/'+s+'.csv.gz',recursive=True)
    if not f: print('none',s);continue
    L=gzip.open(f[0],'rt').read().split('\n'); print(s,L[0],L[1])
    D=collections.OrderedDict()
    for l in L[1:]:
        p=l.split(',')
        if len(p)<5: continue
        t=p[0].replace('T',' '); d,h=t[:10],t[11:16]
        D.setdefault(d,[]).append((h,*map(float,p[1:5])))
    ds=list(D)
    for i,d in enumerate(ds):
        if i and '2026-01-20'<=d<='2026-02-28':
            o=D[d][0][1]; b15=[x for x in D[d] if '09:15'<=x[0]<'09:30']
            out=[]
            for n,st in((1,'15:29'),(5,'15:25'),(15,'15:15'),(75,'14:15')):
                c=[x for x in D[ds[i-1]] if x[0]>=st and x[0]<'15:30']
                if c:
                    lo,hi=min(x[3] for x in c),max(x[2] for x in c); out.append(f'{n}m[{lo}-{hi}]'+('IN' if lo<=o<=hi else 'out'))
            print(d,D[d][0][0],'O',o,'15mH',max(x[2] for x in b15) if b15 else None,'L',min(x[3] for x in b15) if b15 else None,'C',b15[-1][4] if b15 else None,out)
# our trades
import csv
def load(day):
    C=collections.defaultdict(list)
    for r in csv.DictReader(open(U+f'live-feed/data/candles-{day}.csv')): C[r['symbol']].append((r['time'],float(r['high']),float(r['low']),float(r['open'])))
    return C
for day,prev in(('2026-12-29','2026-12-28'),('2026-12-30','2026-12-29')):
    P=load(prev); op={}
    import subprocess
    for l in gzip.open(U+f'intraday-insight/v04/data/live/{day}/ticks-{day}.csv.gz','rt'):
        p=l.split(',')
        if len(p)>17 and p[2] not in op and p[9-1+0]:
            try:
                ex=(int(p[17])+19800)%86400
                if ex>=33300 and float(p[9])>0: op[p[2]]=float(p[9])
            except: pass
    T=list(csv.DictReader(open(f'/home/claude/intraday-insight/v04/results/live/s1-tests-{day}.csv')))
    for part in('MAIN','BACKGROUND'):
        agg=collections.Counter();net=collections.Counter()
        for r in T:
            if r['part']!=part: continue
            s=r['name'];o=op.get(s);res=[]
            for n,st in((1,'15:29'),(15,'15:15')):
                c=[x for x in P.get(s,[]) if st<=x[0]<'15:30']
                if not c or o is None: v='?'
                else:
                    lo,hi=min(x[2] for x in c),max(x[1] for x in c); v='IN' if lo<=o<=hi else 'out'
                res.append(v); agg[(n,v)]+=1; net[(n,v)]+=float(r['LIVE'])
                if part=='MAIN': print(day,s,n,'m',o,(lo,hi) if v!='?' else '',v,r['LIVE'])
        print(day,part,dict(agg),{k:round(v) for k,v in net.items()})
