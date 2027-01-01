# AMIT 1 Jan 2027 10:12: "chk all the stocks each day and see how many buyers n sellers are there on average, highest n lowest ... for time when we shd trade"
# Recorded ticks. ATM call + ATM put of every F&O stock (strike nearest the stock price at 09:15:30, fixed for the day).
# Second by second averages, in LOTS at the best price, buying time 09:15:30-09:16:00 and selling time 09:16-09:30. good = 1 lot both sides and gap <= 5%.
import csv,gzip,sys,json,collections,os
U,OUT,*days=sys.argv[1:]
T0,T1,T2=33330,33360,34200
def f(x):
    try:return float(x)
    except:return 0.
rows=[]
for d in days:
    cf=f'{U}/{d}/contracts-{d}.csv';cf=cf if os.path.exists(cf) else f'{U}/2026-12-30/contracts-2026-12-30.csv' # 29 Dec: same January contracts
    C=list(csv.DictReader(open(cf)));opt={r['symbol']:r for r in C};names={r['name'] for r in C};by=collections.defaultdict(list)
    for r in C:by[r['name']].append(r)
    seen=set();px={};st={};pick=None;agg={};n=0
    def quote(p):
        b1q,b1p,a1q,a1p=f(p[18]),f(p[19]),f(p[33]),f(p[34]);return b1q,b1p,a1q,a1p
    def add(o,a,b):
        q=st.get(o)
        for w,(x,y) in enumerate(((T0,T1),(T1,T2))):
            s=min(b,y)-max(a,x)
            if s<=0:continue
            g=agg.setdefault((o,w),[0,0,0,0,0,0]);g[0]+=s
            if q:
                L=f(opt[o]['lot']);bq,bp,aq,ap=q;B=bq/L if bp>0 else 0;A=aq/L if ap>0 else 0
                g[1]+=s*B;g[2]+=s*A
                if bp>0 and ap>0:
                    gp=(ap-bp)/ap*100;g[3]+=s*gp;g[5]+=s
                    if B>=1 and A>=1 and gp<=5:g[4]+=s
    last={}
    with gzip.open(f'{U}/{d}/ticks-{d}.csv.gz','rt') as h:
        next(h)
        for line in h:
            p=line.rstrip('\n').split(',')
            if len(p)<48 or not p[17]:continue
            if p[2] in opt:seen.add(p[2])
            s=(int(p[17])+19800)%86400
            if s<33300-400 or s>T2+5:continue
            o=p[2]
            if pick is None and s>T0 :
                n+=1
                if n>200:
                    pick={}
                    for nm in names:
                        if nm not in px:continue
                        for ty in('CE','PE'):
                            l=[r for r in by[nm] if r['type']==ty and r['symbol'] in seen]
                            if l:
                                k=min(l,key=lambda r:abs(f(r['strike'])-px[nm]))['symbol'];pick[k]=nm;last[k]=T0
            if o in names:
                if s<=T0:px[o]=f(p[3])
            elif o in opt:
                if pick is None:
                    if s>=33300:st[o]=quote(p)
                elif o in pick:
                    if s>last[o]:add(o,last[o],s);last[o]=s
                    st[o]=quote(p)
    for o in pick:
        if last[o]<T2:add(o,last[o],T2)
    for nm in names:
        for w in(0,1):
            G=[agg[(o,w)] for o in pick if pick[o]==nm and (o,w) in agg]
            if not G:continue
            t=sum(g[0] for g in G);qt=sum(g[5] for g in G)
            rows.append(dict(day=d,stock=nm,time='buy' if w==0 else 'sell',buyers=sum(g[1] for g in G)/t,sellers=sum(g[2] for g in G)/t,gap=sum(g[3] for g in G)/qt if qt else None,good=100*sum(g[4] for g in G)/t))
    print(d,'stocks',len(names),'priced',len(px),'picked',len(pick),flush=True)
json.dump(rows,open(OUT,'w'))
